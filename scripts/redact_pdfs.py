"""Removes the association's email address from the PDFs in public/docs.

Real redaction: the text is deleted from the file, not just covered, so it
can't be copied or found by search engines. Run automatically by
`npm run assets` after the documents are copied from the original site.

Needs PyMuPDF:  python -m pip install pymupdf
"""
import glob
import os
import re
import sys

try:
    import fitz  # PyMuPDF
except ImportError:
    sys.exit('PyMuPDF is missing: run "python -m pip install pymupdf" and try again.')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EMAIL = re.compile(r'[\w.\-]+@sapo\.pt', re.I)

changed = 0
for path in sorted(glob.glob(os.path.join(ROOT, 'public', 'docs', '**', '*.pdf'), recursive=True)):
    doc = fitz.open(path)
    hits = 0
    for page in doc:
        for address in set(EMAIL.findall(page.get_text())):
            for rect in page.search_for(address):
                page.add_redact_annot(rect, fill=(1, 1, 1))
                hits += 1
        page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
    # Hidden copies: mailto: links and other objects that still hold the address.
    for xref in range(1, doc.xref_length()):
        try:
            obj = doc.xref_object(xref)
        except Exception:
            continue
        if EMAIL.search(obj):
            doc.update_object(xref, EMAIL.sub('', obj))
            hits += 1
    if hits:
        tmp = path + '.tmp'
        doc.save(tmp, garbage=4, deflate=True)
        doc.close()
        os.replace(tmp, path)
        changed += 1
        print(f"redacted {hits} x email in {os.path.relpath(path, ROOT)}")
    else:
        doc.close()

# Check that nothing is left.
def still_has_email(path):
    doc = fitz.open(path)
    if any(EMAIL.search(pg.get_text()) for pg in doc):
        return True
    return any(EMAIL.search(doc.xref_object(x)) for x in range(1, doc.xref_length()))


left = [p for p in glob.glob(os.path.join(ROOT, 'public', 'docs', '**', '*.pdf'), recursive=True) if still_has_email(p)]
if left:
    sys.exit('email still found in: ' + ', '.join(left))
print(f'PDFs redacted: {changed}; no email address left in any PDF text.')
