"""Lightweight static + reservation & order API server for Man- Made Cafe.

Stores reservations in reservations.json and pickup orders in orders.json,
loads optional SMTP credentials from .env, and sends confirmation emails
to both guests and the cafe owner via Gmail SMTP when SMTP_APP_PASSWORD is set.
"""

from __future__ import annotations

import gzip
import json
import mimetypes
import os
from pathlib import Path
import posixpath
import re
import smtplib
from email.message import EmailMessage
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urlparse
from urllib.request import Request, urlopen

mimetypes.add_type("image/webp", ".webp")

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = Path(os.environ.get("DATA_DIR", str(BASE_DIR)))
RESERVATIONS_FILE = DATA_DIR / "reservations.json"
ORDERS_FILE = DATA_DIR / "orders.json"
NEWSLETTER_FILE = DATA_DIR / "newsletter.json"
ENV_FILE = BASE_DIR / ".env"
OWNER_EMAIL = "mduzairkhan07860@gmail.com"
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
FAVICON_SVG = (
    b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">'
    b'<circle cx="12" cy="12" r="10" fill="#13281b" stroke="#c5e3a8" stroke-width="1.5"/>'
    b'<path d="M8.5 13.5C8.5 10.5 10.5 8 15 7.5C14.5 12 12 14.5 8.5 13.5Z" stroke="#faf7f2" stroke-width="1.5" stroke-linejoin="round"/>'
    b'<path d="M8.5 13.5L7 16.5" stroke="#faf7f2" stroke-width="1.5" stroke-linecap="round"/></svg>'
)


def load_dotenv(path: Path = ENV_FILE) -> None:
    """Load simple KEY=VALUE pairs from .env without overriding process env vars."""
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


load_dotenv()
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8090"))
PUBLIC_STATIC_PATHS = {
    "/",
    "/index.html",
    "/styles.css",
    "/script.js",
    "/v1",
    "/v1/",
    "/v1/index.html",
    "/v1/styles.css",
    "/v1/script.js",
}


def is_valid_phone(phone: str) -> bool:
    digits = re.sub(r"\D", "", phone)
    if digits.startswith("91") and len(digits) == 12:
        digits = digits[2:]
    return len(digits) == 10 and len(set(digits)) > 2


def is_allowed_static_path(url_path: str) -> bool:
    raw = unquote(url_path)
    if "\\" in raw:
        return False
    normalized = posixpath.normpath(raw) if raw != "/" else "/"
    if normalized in PUBLIC_STATIC_PATHS:
        return True
    if not normalized.startswith("/assets/"):
        return False
    parts = [p for p in normalized.split("/") if p]
    if any(part.startswith(".") or part == ".." for part in parts):
        return False
    return normalized.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".svg", ".ico"))


def load_json_list(path: Path) -> list[dict]:
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_json_list(path: Path, items: list[dict]) -> None:
    path.write_text(json.dumps(items, indent=2), encoding="utf-8")


def _send_via_resend(
    *,
    api_key: str,
    sender: str,
    to_email: str,
    reply_to: str,
    subject: str,
    text_body: str,
) -> tuple[bool, str]:
    payload = json.dumps(
        {
            "from": sender,
            "to": [to_email],
            "reply_to": reply_to,
            "subject": subject,
            "text": text_body,
        }
    ).encode("utf-8")
    req = Request(
        "https://api.resend.com/emails",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "Man-Made-Cafe/1.0",
        },
        method="POST",
    )
    try:
        with urlopen(req, timeout=12) as resp:
            return 200 <= resp.status < 300, "sent_via_resend"
    except HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="ignore")[:180]
        return False, f"resend_http_{exc.code}: {detail}"
    except (URLError, Exception) as exc:
        return False, f"resend_error: {exc}"


def get_email_config_status() -> dict[str, bool]:
    load_dotenv()
    smtp_password = os.environ.get("SMTP_APP_PASSWORD", "").strip()
    resend_key = os.environ.get("RESEND_API_KEY", "").strip()
    return {
        "smtpConfigured": bool(smtp_password and smtp_password != "your-16-char-app-password"),
        "resendConfigured": bool(resend_key),
    }


def send_email_pair(
    *,
    owner_subject: str,
    owner_body: str,
    guest_email: str,
    guest_subject: str,
    guest_body: str,
) -> tuple[bool, str]:
    """Send owner notification and guest confirmation via Resend HTTPS API or Gmail SMTP."""
    load_dotenv()
    resend_key = os.environ.get("RESEND_API_KEY", "").strip()
    if resend_key:
        sender = os.environ.get("EMAIL_FROM", "").strip() or "Man-Made Cafe <onboarding@resend.dev>"
        ok1, status1 = _send_via_resend(
            api_key=resend_key,
            sender=sender,
            to_email=OWNER_EMAIL,
            reply_to=guest_email,
            subject=owner_subject,
            text_body=owner_body,
        )
        ok2, status2 = _send_via_resend(
            api_key=resend_key,
            sender=sender,
            to_email=guest_email,
            reply_to=OWNER_EMAIL,
            subject=guest_subject,
            text_body=guest_body,
        )
        if ok1 and ok2:
            return True, "sent_via_resend"
        if ok1 or ok2:
            return True, f"partial_resend ({status1}; {status2})"
        return False, f"{status1}; {status2}"

    smtp_user = os.environ.get("SMTP_USER", OWNER_EMAIL).strip() or OWNER_EMAIL
    smtp_password = os.environ.get("SMTP_APP_PASSWORD", "").strip()
    if not smtp_password or smtp_password == "your-16-char-app-password":
        return False, "smtp_not_configured"

    owner_msg = EmailMessage()
    owner_msg["Subject"] = owner_subject
    owner_msg["From"] = smtp_user
    owner_msg["To"] = OWNER_EMAIL
    owner_msg["Reply-To"] = guest_email
    owner_msg.set_content(owner_body)

    guest_msg = EmailMessage()
    guest_msg["Subject"] = guest_subject
    guest_msg["From"] = smtp_user
    guest_msg["To"] = guest_email
    guest_msg["Reply-To"] = OWNER_EMAIL
    guest_msg.set_content(guest_body)

    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=12) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(owner_msg)
            server.send_message(guest_msg)
        return True, "sent_via_smtp"
    except Exception as starttls_exc:
        try:
            with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=12) as server:
                server.login(smtp_user, smtp_password)
                server.send_message(owner_msg)
                server.send_message(guest_msg)
            return True, "sent_via_smtp_ssl"
        except Exception as ssl_exc:
            return False, f"smtp_error: {starttls_exc} | ssl: {ssl_exc}"


def send_reservation_emails(booking: dict) -> tuple[bool, str]:
    ref = booking["id"]
    details_block = (
        f"Reservation Reference: {ref}\n"
        f"Guest Name: {booking['name']}\n"
        f"Guest Email: {booking['email']}\n"
        f"Phone Number: {booking['phone']}\n"
        f"Table: {booking['tableLabel']} ({booking['tableId']})\n"
        f"Date: {booking['date']}\n"
        f"Time Slot: {booking['time']}\n"
        f"Guests: {booking['guests']}\n"
        f"Quiet Mode: {'Yes' if booking.get('quietMode') else 'No'}\n"
        f"Notes: {booking.get('notes') or 'None'}\n"
    )
    return send_email_pair(
        owner_subject=f"New Table Reservation: {booking['tableLabel']} — {booking['name']}",
        owner_body=(
            f"A new reservation has been made at Man- Made Cafe.\n\n{details_block}\n"
            "Location: Near UPES, Bidholi, via Premnagar\n"
        ),
        guest_email=booking["email"],
        guest_subject=f"Reservation Confirmed ({ref}) — Man- Made Cafe",
        guest_body=(
            f"Hi {booking['name']},\n\n"
            "Your table reservation at Man- Made Cafe is confirmed!\n\n"
            f"{details_block}\n"
            "Address: Near UPES, Bidholi, via Premnagar\n"
            "We look forward to hosting you.\n\n"
            "— Man- Made Cafe\n"
        ),
    )


def send_order_emails(order: dict) -> tuple[bool, str]:
    ref = order["id"]
    items_text = "\n".join(f"  - {line}" for line in order["items"])
    details_block = (
        f"Order Reference: {ref}\n"
        f"Customer Name: {order['name']}\n"
        f"Confirmation Email: {order['email']}\n"
        f"Phone Number: {order['phone']}\n"
        f"Payment Option: {order.get('paymentMethod', 'Pay at Café')}\n"
        f"Items:\n{items_text}\n"
        f"Total: ₹{order['total']}\n"
        f"Notes: {order.get('notes') or 'None'}\n"
    )
    return send_email_pair(
        owner_subject=f"New Cafe Order ({ref}): ₹{order['total']} — {order['name']}",
        owner_body=(
            f"A new pickup order has been placed at Man- Made Cafe.\n\n{details_block}\n"
            "Location: Near UPES, Bidholi, via Premnagar\n"
        ),
        guest_email=order["email"],
        guest_subject=f"Order Confirmed ({ref}) — Man- Made Cafe",
        guest_body=(
            f"Hi {order['name']},\n\n"
            "Thank you for ordering from Man- Made Cafe! Here are your order details:\n\n"
            f"{details_block}\n"
            "Pickup Location: Near UPES, Bidholi, via Premnagar\n\n"
            "— Man- Made Cafe\n"
        ),
    )


class CafeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self) -> None:
        parsed_path = urlparse(self.path).path
        if parsed_path.startswith("/assets/"):
            self.send_header("Cache-Control", "public, max-age=604800, immutable")
        elif parsed_path in ("/styles.css", "/script.js"):
            self.send_header("Cache-Control", "public, max-age=86400")
        else:
            self.send_header("Cache-Control", "no-cache, must-revalidate")
        super().end_headers()

    def _send_bytes(self, status: int, content_type: str, raw: bytes, cache_control: str = "no-cache, must-revalidate") -> None:
        accept_enc = self.headers.get("Accept-Encoding", "")
        use_gzip = "gzip" in accept_enc.lower() and len(raw) >= 256
        payload = gzip.compress(raw, compresslevel=6) if use_gzip else raw
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", cache_control)
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Length", str(len(payload)))
        HTTPStatus(status)
        super().end_headers()
        self.wfile.write(payload)

    def _send_json(self, status: int, payload: dict | list) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self._send_bytes(status, "application/json; charset=utf-8", raw)

    def _read_json(self) -> dict | None:
        length = int(self.headers.get("Content-Length", "0"))
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
            return data if isinstance(data, dict) else None
        except Exception:
            return None

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/healthz":
            cfg = get_email_config_status()
            self._send_json(HTTPStatus.OK, {"status": "ok", **cfg})
            return
        if parsed.path == "/favicon.ico":
            self._send_bytes(HTTPStatus.OK, "image/svg+xml", FAVICON_SVG, "public, max-age=604800")
            return
        if parsed.path == "/api/reservations":
            self._send_json(HTTPStatus.OK, load_json_list(RESERVATIONS_FILE))
            return
        if parsed.path == "/api/orders":
            self._send_json(HTTPStatus.OK, load_json_list(ORDERS_FILE))
            return
        if not is_allowed_static_path(parsed.path):
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})
            return

        gzip_map = {
            "/": ("index.html", "text/html; charset=utf-8", "no-cache, must-revalidate"),
            "/index.html": ("index.html", "text/html; charset=utf-8", "no-cache, must-revalidate"),
            "/styles.css": ("styles.css", "text/css; charset=utf-8", "public, max-age=86400"),
            "/script.js": ("script.js", "application/javascript; charset=utf-8", "public, max-age=86400"),
            "/v1": ("v1/index.html", "text/html; charset=utf-8", "no-cache, must-revalidate"),
            "/v1/": ("v1/index.html", "text/html; charset=utf-8", "no-cache, must-revalidate"),
            "/v1/index.html": ("v1/index.html", "text/html; charset=utf-8", "no-cache, must-revalidate"),
            "/v1/styles.css": ("v1/styles.css", "text/css; charset=utf-8", "public, max-age=86400"),
            "/v1/script.js": ("v1/script.js", "application/javascript; charset=utf-8", "public, max-age=86400"),
        }
        if parsed.path in gzip_map:
            fname, ctype, cache_ctl = gzip_map[parsed.path]
            fpath = BASE_DIR / fname
            if fpath.is_file():
                self._send_bytes(HTTPStatus.OK, ctype, fpath.read_bytes(), cache_ctl)
                return

        super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        body = self._read_json()
        if body is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON body"})
            return

        if parsed.path == "/api/reservations":
            self._handle_create_reservation(body)
            return
        if parsed.path == "/api/orders":
            self._handle_create_order(body)
            return
        if parsed.path == "/api/newsletter":
            self._handle_newsletter(body)
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})

    def _handle_newsletter(self, body: dict) -> None:
        email = str(body.get("email", "")).strip().lower()
        if not EMAIL_RE.match(email):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Please enter a valid email address (e.g. name@example.com)."})
            return
        subscribers = load_json_list(NEWSLETTER_FILE)
        if any(s.get("email") == email for s in subscribers):
            self._send_json(HTTPStatus.OK, {"subscribed": True, "alreadySubscribed": True})
            return
        subscribers.append({"email": email})
        save_json_list(NEWSLETTER_FILE, subscribers)
        self._send_json(HTTPStatus.CREATED, {"subscribed": True, "alreadySubscribed": False})

    def _handle_create_reservation(self, body: dict) -> None:
        required = ("name", "email", "phone", "date", "time", "guests", "tableId", "tableLabel")
        if any(not str(body.get(field, "")).strip() for field in required):
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Name, confirmation email, phone number, date, time, and table are all required."},
            )
            return
        if not EMAIL_RE.match(str(body["email"]).strip()) or not is_valid_phone(str(body["phone"])):
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Please enter a valid confirmation email and 10-digit mobile number."},
            )
            return

        reservations = load_json_list(RESERVATIONS_FILE)
        if any(
            r.get("date") == body["date"]
            and r.get("time") == body["time"]
            and r.get("tableId") == body["tableId"]
            for r in reservations
        ):
            self._send_json(
                HTTPStatus.CONFLICT,
                {"error": "This table is already reserved for the chosen date and time."},
            )
            return

        booking = {
            "id": str(body.get("id") or ""),
            "name": str(body["name"]).strip(),
            "email": str(body["email"]).strip(),
            "phone": str(body["phone"]).strip(),
            "date": str(body["date"]).strip(),
            "time": str(body["time"]).strip(),
            "guests": str(body["guests"]).strip(),
            "tableId": str(body["tableId"]).strip(),
            "tableLabel": str(body["tableLabel"]).strip(),
            "quietMode": bool(body.get("quietMode", False)),
            "notes": str(body.get("notes", "")).strip(),
        }
        reservations.append(booking)
        save_json_list(RESERVATIONS_FILE, reservations)

        email_sent, email_status = send_reservation_emails(booking)
        self._send_json(
            HTTPStatus.CREATED,
            {
                "booking": booking,
                "emailSent": email_sent,
                "emailStatus": email_status,
            },
        )

    def _handle_create_order(self, body: dict) -> None:
        required = ("name", "email", "phone")
        items = body.get("items")
        if any(not str(body.get(field, "")).strip() for field in required) or not isinstance(items, list) or not items:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Name, phone number, confirmation email, and at least one item are required."},
            )
            return
        if not EMAIL_RE.match(str(body["email"]).strip()) or not is_valid_phone(str(body["phone"])):
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Please enter a valid confirmation email and 10-digit phone number."},
            )
            return
        try:
            total = int(body.get("total", 0))
        except (TypeError, ValueError):
            total = 0
        if total <= 0:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Order total must be positive."})
            return

        order = {
            "id": str(body.get("id") or ""),
            "name": str(body["name"]).strip(),
            "email": str(body["email"]).strip(),
            "phone": str(body["phone"]).strip(),
            "paymentMethod": str(body.get("paymentMethod") or "Pay at Café").strip(),
            "items": [str(line) for line in items],
            "total": total,
            "notes": str(body.get("notes", "")).strip(),
        }
        orders = load_json_list(ORDERS_FILE)
        orders.append(order)
        save_json_list(ORDERS_FILE, orders)

        email_sent, email_status = send_order_emails(order)
        self._send_json(
            HTTPStatus.CREATED,
            {
                "order": order,
                "emailSent": email_sent,
                "emailStatus": email_status,
            },
        )

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/api/reservations/"):
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})
            return

        target_id = parsed.path.removeprefix("/api/reservations/").strip()
        reservations = load_json_list(RESERVATIONS_FILE)
        filtered = [r for r in reservations if r.get("id") != target_id]
        save_json_list(RESERVATIONS_FILE, filtered)
        self._send_json(HTTPStatus.OK, {"deleted": target_id, "remaining": len(filtered)})


if __name__ == "__main__":
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    httpd = ThreadingHTTPServer((HOST, PORT), CafeHandler)
    print(f"Man- Made Cafe server running on http://{HOST}:{PORT}/")
    httpd.serve_forever()
