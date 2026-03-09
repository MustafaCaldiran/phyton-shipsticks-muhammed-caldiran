from __future__ import annotations


SCENARIOS = {
    "challenge": {
        "shipmentType": "One-way",
        "origin": "1234 Main Street, Los Angeles, CA, USA",
        "destination": "4321 Main St, Miami Lakes, FL, USA",
        "itemType": "Golf Bag (Standard)",
        "itemCategory": "Golf Bags",
        "itemSize": "Standard",
        "items": [
            {
                "category": "Golf Bags",
                "quantity": 1,
                "sizes": ["Standard"],
            }
        ],
        "serviceLevel": "Ground",
        "deliveryDate": "Wednesday, April 8, 2026",
    },
    "two_golf_bags_ground": {
        "shipmentType": "One-way",
        "origin": "1234 Main Street, Los Angeles, CA, USA",
        "destination": "4321 Main St, Miami Lakes, FL, USA",
        "items": [
            {
                "category": "Golf Bags",
                "quantity": 2,
                "sizes": ["Standard", "Staff/XL"],
            }
        ],
        "serviceLevel": "Ground",
        "deliveryDate": "Wednesday, April 8, 2026",
    },
}

TEST_DATA = {
    "challenge": SCENARIOS["challenge"],
    "scenarios": SCENARIOS,
    "variations": {
        "origins": [
            "1234 Main Street, Los Angeles, CA, USA",
            "100 Universal City Plaza, Universal City, CA, USA",
            "1600 Amphitheatre Parkway, Mountain View, CA, USA",
        ],
        "destinations": [
            "4321 Main St, Miami Lakes, FL, USA",
            "1 Ocean Drive, Miami Beach, FL, USA",
            "2450 Biscayne Bay Blvd, Miami, FL, USA",
        ],
        "itemTypes": {
            "golfBags": ["Standard", "Staff/XL"],
            "luggage": ["Carry On", "Checked", "Oversized"],
        },
        "serviceLevels": [
            "Ground",
            "Three Day Express",
            "Next Day Express",
            "Second Day Express",
        ],
    },
    "invalidData": {
        "addresses": [
            "Invalid Address XYZ123",
            "!@#$%^&*()",
            "",
        ],
    },
    "timing": {
        "autocompleteTimeout": 10000,
        "pageLoadTimeout": 30000,
        "typingDelay": 50,
    },
}


def get_scenario_entries(selected_names: list[str] | None = None) -> list[tuple[str, dict]]:
    requested_names = [name for name in (selected_names or []) if name]
    if not requested_names:
        return list(SCENARIOS.items())

    entries = []
    for name in requested_names:
        scenario = SCENARIOS.get(name)
        if scenario is None:
            raise ValueError(f"Unknown scenario: {name}")
        entries.append((name, scenario))
    return entries
