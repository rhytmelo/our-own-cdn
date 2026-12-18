/*! Rhytmelo site signature v1.0.0 | https://rhytmelo.com | sets no cookies, sends no data */
(function (w, d) {
  if (w.Rhytmelo && w.Rhytmelo.version) return;
  w.Rhytmelo = { version: "1.0.0", website: "https://rhytmelo.com" };
  try {
    if (!d.querySelector('meta[name="designer"]')) {
      var m = d.createElement("meta");
      m.name = "designer";
      m.content = "Rhytmelo";
      (d.head || d.documentElement).appendChild(m);
    }
  } catch (e) {}
})(window, document);
