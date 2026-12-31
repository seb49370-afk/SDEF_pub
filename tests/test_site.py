from html.parser import HTMLParser
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.references = []
        self.images = []
        self.labels = set()
        self.controls = []
        self.forms = []
        self.h1_count = 0

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.append(attributes["id"])
        for attribute in ("href", "src"):
            if attributes.get(attribute):
                self.references.append(attributes[attribute])
        if tag == "img":
            self.images.append(attributes)
        if tag == "label" and attributes.get("for"):
            self.labels.add(attributes["for"])
        if tag in ("input", "select", "textarea"):
            self.controls.append((tag, attributes))
        if tag == "form":
            self.forms.append(attributes)
        if tag == "h1":
            self.h1_count += 1


class SiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.css = (ROOT / "styles.css").read_text(encoding="utf-8")
        cls.parser = SiteParser()
        cls.parser.feed(cls.html)

    def test_ids_are_unique(self):
        self.assertEqual(len(self.parser.ids), len(set(self.parser.ids)))

    def test_page_has_one_main_heading(self):
        self.assertEqual(self.parser.h1_count, 1)

    def test_local_references_exist(self):
        for reference in self.parser.references:
            if reference.startswith(("#", "mailto:", "tel:", "data:")):
                continue
            self.assertFalse(reference.startswith(("http://", "https://", "//")), reference)
            relative_path = reference.split("#", 1)[0].split("?", 1)[0]
            self.assertTrue((ROOT / relative_path).is_file(), reference)

    def test_fragment_links_resolve(self):
        for reference in self.parser.references:
            if reference.startswith("#") and len(reference) > 1:
                self.assertIn(reference[1:], self.parser.ids, reference)

    def test_images_have_alternative_text(self):
        for image in self.parser.images:
            self.assertIn("alt", image)

    def test_form_controls_have_labels(self):
        for tag, attributes in self.parser.controls:
            if attributes.get("type") == "hidden":
                continue
            control_id = attributes.get("id")
            self.assertTrue(control_id, f"{tag} sans identifiant")
            self.assertTrue(
                control_id in self.parser.labels or attributes.get("aria-label"),
                f"{tag}#{control_id} sans label",
            )

    def test_contact_form_has_configuration_hook(self):
        form = next(form for form in self.parser.forms if form.get("id") == "contact-form")
        self.assertIn("data-email", form)

    def test_supplied_logo_is_used(self):
        logo = "assets/logo-sb-evenementiel.jpg"
        logo_images = [image for image in self.parser.images if image.get("src") == logo]
        self.assertGreaterEqual(len(logo_images), 4)
        self.assertIn(f'href="{logo}"', self.html)
        self.assertTrue((ROOT / logo).read_bytes().startswith(b"\xff\xd8"))

    def test_responsive_breakpoints_are_present(self):
        self.assertIn("@media (max-width: 900px)", self.css)
        self.assertIn("@media (max-width: 640px)", self.css)
        self.assertIn("@media (prefers-reduced-motion: reduce)", self.css)


if __name__ == "__main__":
    unittest.main()
