"""Rebuild index.html from src/ (template + app.css + app.bundle.js). Run: python3 build.py"""
import pathlib
d = pathlib.Path(__file__).parent
t = (d / "src/template.html").read_text()
css = (d / "src/app.css").read_text()
js = (d / "src/app.bundle.js").read_text().replace("</script", "<\\/script")
(d / "index.html").write_text(t.replace("{{CSS}}", css).replace("{{JS}}", js))
print("built index.html")
