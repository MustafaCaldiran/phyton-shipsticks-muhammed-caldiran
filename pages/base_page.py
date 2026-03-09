from __future__ import annotations

import re

from playwright.sync_api import Locator, Page, TimeoutError, expect


class BasePage:
    def __init__(self, page: Page) -> None:
        self.page = page

    def navigate(self, url: str) -> None:
        self.page.goto(url, wait_until="load")

    def raise_if_bot_protection(self) -> None:
        current_url = self.page.url
        if re.search(r"validate\.perfdrive\.com|shieldsquare", current_url, re.I):
            raise RuntimeError(
                f"Navigation was blocked by Ship Sticks bot protection at {current_url}. "
                "The test runner is reaching a CAPTCHA page instead of the expected application page."
            )

    def type_carefully(self, locator: Locator, text: str, delay: int = 50, clear_first: bool = True) -> None:
        locator.click()
        if clear_first:
            locator.fill("")
        for char in text:
            self.page.keyboard.type(char, delay=delay)

    def wait_for_element(self, locator: Locator, timeout: int = 10000) -> None:
        locator.wait_for(state="visible", timeout=timeout)

    def wait_for_autocomplete(self, timeout: int = 15000) -> None:
        # Wait for any common autocomplete container patterns
        try:
            self.page.wait_for_selector(
                '[role="listbox"], .pac-container, [data-testid*="autocomplete"], ul:has([role="option"])',
                timeout=timeout,
                state="visible"
            )
        except TimeoutError:
            # Fallback: just wait for any option elements to appear
            self.page.wait_for_selector('[role="option"]', timeout=timeout, state="visible")

    def wait_for_autocomplete_option(self, text_or_regex, timeout: int = 15000) -> None:
        # First wait for autocomplete container
        self.wait_for_autocomplete(timeout)
        # Then wait for specific option
        option_locator = self.page.get_by_role("option").filter(has_text=text_or_regex).first
        expect(option_locator).to_be_visible(timeout=timeout)

    def dismiss_country_note_if_present(self, timeout: int = 8000) -> None:
        try:
            button = self.page.get_by_role("button", name="I understand")
            button.wait_for(state="visible", timeout=timeout)
            button.click()
            button.wait_for(state="hidden", timeout=5000)
            try:
                expect(self.page.locator("#headlessui-portal-root")).to_be_empty(timeout=3000)
            except AssertionError:
                pass
        except TimeoutError:
            return

    def accept_cookies_if_present(self, timeout: int = 5000) -> None:
        try:
            button = self.page.get_by_role("button", name=re.compile(r"accept all cookies", re.I))
            button.wait_for(state="visible", timeout=timeout)
            button.click()
            button.wait_for(state="hidden", timeout=3000)
        except TimeoutError:
            return
