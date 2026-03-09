# Ship Sticks Booking Flow Automation (Python)

Python Playwright implementation of the Ship Sticks booking flow. The project mirrors the same page-object structure, scenario-driven test data, and coverage as the JavaScript version, translated to Python with `pytest`.

## Scope

- Covers the homepage quote widget and `/book/ship` booking flow
- Verifies item configuration, delivery date selection, shipping speed selection, and order summary details
- Includes a guardrail test for bot protection or anti-automation redirects

## Stack

- Python 3.11+
- Playwright for Python
- Pytest

## Project Structure

```text
config/
  settings.py
pages/
  base_page.py
  home_page.py
  booking_step1_page.py
  booking_login_page.py
tests/
  conftest.py
  test_booking.py
  test_booking_blocking.py
  test_seed.py
utils/
  test_data.py
```

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m playwright install chromium
```

## Run Tests

```bash
pytest -q
```

Run headed:

```bash
HEADED=true pytest -q
```

Run specific scenarios:

```bash
SCENARIOS=challenge pytest -q
SCENARIOS=challenge,two_golf_bags_ground pytest -q
```

Run across browsers:

```bash
BROWSERS=chromium pytest -q
BROWSERS=firefox pytest -q
BROWSERS=webkit pytest -q
BROWSERS=chromium,firefox,webkit pytest -q
```

## Configuration

Copy `.env.example` to `.env` and adjust values as needed.

Available environment variables:

- `BASE_URL`
- `HEADED`
- `SLOW_MO`
- `TIMEOUT`
- `BROWSERS`
- `SCENARIOS`

## Notes

- The default timeout matches the JavaScript project: `60000`
- Browser selection is driven by the `BROWSERS` env var
- The guardrail test explicitly fails with a bot-protection message when Ship Sticks redirects to CAPTCHA infrastructure
