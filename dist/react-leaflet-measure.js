/*! react-leaflet-measure v3.2.0 | MIT */
(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('react'), require('react-leaflet'), require('leaflet')) :
    typeof define === 'function' && define.amd ? define(['react', 'react-leaflet', 'leaflet'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.ReactLeafletMeasure = factory(global.React, global.ReactLeaflet, global.L));
})(this, (function (react, reactLeaflet, L$1) { 'use strict';

    !(function(e) {
      function t(n) {
        if (r[n]) return r[n].exports;
        var o = r[n] = { i: n, l: false, exports: {} };
        return e[n].call(o.exports, o, o.exports, t), o.l = true, o.exports;
      }
      var r = {};
      t.m = e, t.c = r, t.d = function(e2, r2, n) {
        t.o(e2, r2) || Object.defineProperty(e2, r2, { configurable: false, enumerable: true, get: n });
      }, t.n = function(e2) {
        var r2 = e2 && e2.__esModule ? function() {
          return e2.default;
        } : function() {
          return e2;
        };
        return t.d(r2, "a", r2), r2;
      }, t.o = function(e2, t2) {
        return Object.prototype.hasOwnProperty.call(e2, t2);
      }, t.p = "/dist/", t(t.s = 28);
    })([function(e, t, r) {
      var n = r(4), o = r(38), i = r(39), s = "[object Null]", a = "[object Undefined]", u = n ? n.toStringTag : void 0;
      e.exports = function(e2) {
        return null == e2 ? void 0 === e2 ? a : s : u && u in Object(e2) ? o(e2) : i(e2);
      };
    }, function(e, t) {
      e.exports = function(e2) {
        return null != e2 && "object" == typeof e2;
      };
    }, function(e, t) {
      e.exports = function(e2) {
        var t2 = typeof e2;
        return null != e2 && ("object" == t2 || "function" == t2);
      };
    }, function(e, t, r) {
      function n(e2, t2, r2) {
        if (!l(r2 = r2 || {})) throw new Error("options is invalid");
        var n2 = r2.bbox, o2 = r2.id;
        if (void 0 === e2) throw new Error("geometry is required");
        if (t2 && t2.constructor !== Object) throw new Error("properties must be an Object");
        n2 && (function(e3) {
          if (!e3) throw new Error("bbox is required");
          if (!Array.isArray(e3)) throw new Error("bbox must be an Array");
          if (4 !== e3.length && 6 !== e3.length) throw new Error("bbox must be an Array of 4 or 6 numbers");
          e3.forEach((function(e4) {
            if (!u(e4)) throw new Error("bbox must only contain numbers");
          }));
        })(n2), o2 && (function(e3) {
          if (!e3) throw new Error("id is required");
          if (-1 === ["string", "number"].indexOf(typeof e3)) throw new Error("id must be a number or a string");
        })(o2);
        var i2 = { type: "Feature" };
        return o2 && (i2.id = o2), n2 && (i2.bbox = n2), i2.properties = t2 || {}, i2.geometry = e2, i2;
      }
      function o(e2, t2, r2) {
        if (!e2) throw new Error("coordinates is required");
        if (!Array.isArray(e2)) throw new Error("coordinates must be an Array");
        if (e2.length < 2) throw new Error("coordinates must be at least 2 numbers long");
        if (!u(e2[0]) || !u(e2[1])) throw new Error("coordinates must contain numbers");
        return n({ type: "Point", coordinates: e2 }, t2, r2);
      }
      function i(e2, t2, r2) {
        if (!e2) throw new Error("coordinates is required");
        if (e2.length < 2) throw new Error("coordinates must be an array of two or more positions");
        if (!u(e2[0][1]) || !u(e2[0][1])) throw new Error("coordinates must contain numbers");
        return n({ type: "LineString", coordinates: e2 }, t2, r2);
      }
      function s(e2, t2) {
        if (null == e2) throw new Error("radians is required");
        if (t2 && "string" != typeof t2) throw new Error("units must be a string");
        var r2 = c[t2 || "kilometers"];
        if (!r2) throw new Error(t2 + " units is invalid");
        return e2 * r2;
      }
      function a(e2) {
        if (null == e2) throw new Error("degrees is required");
        return e2 % 360 * Math.PI / 180;
      }
      function u(e2) {
        return !isNaN(e2) && null !== e2 && !Array.isArray(e2);
      }
      function l(e2) {
        return !!e2 && e2.constructor === Object;
      }
      r.d(t, "b", (function() {
        return n;
      })), r.d(t, "f", (function() {
        return o;
      })), r.d(t, "e", (function() {
        return i;
      })), r.d(t, "g", (function() {
        return s;
      })), r.d(t, "a", (function() {
        return a;
      })), r.d(t, "c", (function() {
        return u;
      })), r.d(t, "d", (function() {
        return l;
      }));
      var c = { meters: 63710088e-1, metres: 63710088e-1, millimeters: 6371008800, millimetres: 6371008800, centimeters: 637100880, centimetres: 637100880, kilometers: 6371.0088, kilometres: 6371.0088, miles: 3958.761333810546, nauticalmiles: 63710088e-1 / 1852, inches: 63710088e-1 * 39.37, yards: 63710088e-1 / 1.0936, feet: 20902260511392e-6, radians: 1, degrees: 63710088e-1 / 111325 };
    }, function(e, t, r) {
      var n = r(5).Symbol;
      e.exports = n;
    }, function(e, t, r) {
      var n = r(11), o = "object" == typeof self && self && self.Object === Object && self, i = n || o || Function("return this")();
      e.exports = i;
    }, function(e, t) {
      e.exports = function(e2, t2) {
        return e2 === t2 || e2 != e2 && t2 != t2;
      };
    }, function(e, t, r) {
      var n = r(10), o = r(16);
      e.exports = function(e2) {
        return null != e2 && o(e2.length) && !n(e2);
      };
    }, function(e, t, r) {
      var n = r(9);
      e.exports = function(e2, t2, r2) {
        "__proto__" == t2 && n ? n(e2, t2, { configurable: true, enumerable: true, value: r2, writable: true }) : e2[t2] = r2;
      };
    }, function(e, t, r) {
      var n = r(35), o = (function() {
        try {
          var e2 = n(Object, "defineProperty");
          return e2({}, "", {}), e2;
        } catch (e3) {
        }
      })();
      e.exports = o;
    }, function(e, t, r) {
      var n = r(0), o = r(2), i = "[object AsyncFunction]", s = "[object Function]", a = "[object GeneratorFunction]", u = "[object Proxy]";
      e.exports = function(e2) {
        if (!o(e2)) return false;
        var t2 = n(e2);
        return t2 == s || t2 == a || t2 == i || t2 == u;
      };
    }, function(e, t, r) {
      (function(t2) {
        var r2 = "object" == typeof t2 && t2 && t2.Object === Object && t2;
        e.exports = r2;
      }).call(t, r(37));
    }, function(e, t, r) {
      var n = r(13), o = r(45), i = r(46);
      e.exports = function(e2, t2) {
        return i(o(e2, t2, n), e2 + "");
      };
    }, function(e, t) {
      e.exports = function(e2) {
        return e2;
      };
    }, function(e, t) {
      e.exports = function(e2, t2, r) {
        switch (r.length) {
          case 0:
            return e2.call(t2);
          case 1:
            return e2.call(t2, r[0]);
          case 2:
            return e2.call(t2, r[0], r[1]);
          case 3:
            return e2.call(t2, r[0], r[1], r[2]);
        }
        return e2.apply(t2, r);
      };
    }, function(e, t, r) {
      var n = r(6), o = r(7), i = r(17), s = r(2);
      e.exports = function(e2, t2, r2) {
        if (!s(r2)) return false;
        var a = typeof t2;
        return !!("number" == a ? o(r2) && i(t2, r2.length) : "string" == a && t2 in r2) && n(r2[t2], e2);
      };
    }, function(e, t) {
      var r = 9007199254740991;
      e.exports = function(e2) {
        return "number" == typeof e2 && e2 > -1 && e2 % 1 == 0 && e2 <= r;
      };
    }, function(e, t) {
      var r = 9007199254740991, n = /^(?:0|[1-9]\d*)$/;
      e.exports = function(e2, t2) {
        var o = typeof e2;
        return !!(t2 = null == t2 ? r : t2) && ("number" == o || "symbol" != o && n.test(e2)) && e2 > -1 && e2 % 1 == 0 && e2 < t2;
      };
    }, function(e, t, r) {
      var n = r(51), o = r(52), i = r(19), s = r(54), a = r(17), u = r(56), l = Object.prototype.hasOwnProperty;
      e.exports = function(e2, t2) {
        var r2 = i(e2), c = !r2 && o(e2), p = !r2 && !c && s(e2), f = !r2 && !c && !p && u(e2), h = r2 || c || p || f, d = h ? n(e2.length, String) : [], m = d.length;
        for (var y in e2) !t2 && !l.call(e2, y) || h && ("length" == y || p && ("offset" == y || "parent" == y) || f && ("buffer" == y || "byteLength" == y || "byteOffset" == y) || a(y, m)) || d.push(y);
        return d;
      };
    }, function(e, t) {
      var r = Array.isArray;
      e.exports = r;
    }, function(e, t) {
      e.exports = function(e2) {
        return e2.webpackPolyfill || (e2.deprecate = function() {
        }, e2.paths = [], e2.children || (e2.children = []), Object.defineProperty(e2, "loaded", { enumerable: true, get: function() {
          return e2.l;
        } }), Object.defineProperty(e2, "id", { enumerable: true, get: function() {
          return e2.i;
        } }), e2.webpackPolyfill = 1), e2;
      };
    }, function(e, t) {
      var r = Object.prototype;
      e.exports = function(e2) {
        var t2 = e2 && e2.constructor;
        return e2 === ("function" == typeof t2 && t2.prototype || r);
      };
    }, function(e, t, r) {
      var n = r(0), o = r(1), i = r(63), s = "[object DOMException]", a = "[object Error]";
      e.exports = function(e2) {
        if (!o(e2)) return false;
        var t2 = n(e2);
        return t2 == a || t2 == s || "string" == typeof e2.message && "string" == typeof e2.name && !i(e2);
      };
    }, function(e, t) {
      e.exports = function(e2, t2) {
        return function(r) {
          return e2(t2(r));
        };
      };
    }, function(e, t) {
      e.exports = function(e2, t2) {
        for (var r = -1, n = null == e2 ? 0 : e2.length, o = Array(n); ++r < n; ) o[r] = t2(e2[r], r, e2);
        return o;
      };
    }, function(e, t) {
      e.exports = /<%=([\s\S]+?)%>/g;
    }, function(e, t, r) {
      var n = r(75);
      e.exports = function(e2) {
        return null == e2 ? "" : n(e2);
      };
    }, function(e, t, r) {
      function n(e2, t2, r2) {
        if (null !== e2) for (var o2, i2, s2, a2, u2, l, c, p, f = 0, h = 0, d = e2.type, m = "FeatureCollection" === d, y = "Feature" === d, v = m ? e2.features.length : 1, g = 0; g < v; g++) {
          u2 = (p = !!(c = m ? e2.features[g].geometry : y ? e2.geometry : e2) && "GeometryCollection" === c.type) ? c.geometries.length : 1;
          for (var b = 0; b < u2; b++) {
            var _ = 0, j = 0;
            if (null !== (a2 = p ? c.geometries[b] : c)) {
              l = a2.coordinates;
              var x = a2.type;
              switch (f = 0 , x) {
                case null:
                  break;
                case "Point":
                  if (false === t2(l, h, g, _, j)) return false;
                  h++, _++;
                  break;
                case "LineString":
                case "MultiPoint":
                  for (o2 = 0; o2 < l.length; o2++) {
                    if (false === t2(l[o2], h, g, _, j)) return false;
                    h++, "MultiPoint" === x && _++;
                  }
                  "LineString" === x && _++;
                  break;
                case "Polygon":
                case "MultiLineString":
                  for (o2 = 0; o2 < l.length; o2++) {
                    for (i2 = 0; i2 < l[o2].length - f; i2++) {
                      if (false === t2(l[o2][i2], h, g, _, j)) return false;
                      h++;
                    }
                    "MultiLineString" === x && _++, "Polygon" === x && j++;
                  }
                  "Polygon" === x && _++;
                  break;
                case "MultiPolygon":
                  for (o2 = 0; o2 < l.length; o2++) {
                    for ("MultiPolygon" === x && (j = 0), i2 = 0; i2 < l[o2].length; i2++) {
                      for (s2 = 0; s2 < l[o2][i2].length - f; s2++) {
                        if (false === t2(l[o2][i2][s2], h, g, _, j)) return false;
                        h++;
                      }
                      j++;
                    }
                    _++;
                  }
                  break;
                case "GeometryCollection":
                  for (o2 = 0; o2 < a2.geometries.length; o2++) if (false === n(a2.geometries[o2], t2)) return false;
                  break;
                default:
                  throw new Error("Unknown Geometry Type");
              }
            }
          }
        }
      }
      function o(e2, t2) {
        var r2, n2, o2, i2, s2, a2, u2, l, c, p, f = 0, h = "FeatureCollection" === e2.type, d = "Feature" === e2.type, m = h ? e2.features.length : 1;
        for (r2 = 0; r2 < m; r2++) {
          for (a2 = h ? e2.features[r2].geometry : d ? e2.geometry : e2, l = h ? e2.features[r2].properties : d ? e2.properties : {}, c = h ? e2.features[r2].bbox : d ? e2.bbox : void 0, p = h ? e2.features[r2].id : d ? e2.id : void 0, s2 = (u2 = !!a2 && "GeometryCollection" === a2.type) ? a2.geometries.length : 1, o2 = 0; o2 < s2; o2++) if (null !== (i2 = u2 ? a2.geometries[o2] : a2)) switch (i2.type) {
            case "Point":
            case "LineString":
            case "MultiPoint":
            case "Polygon":
            case "MultiLineString":
            case "MultiPolygon":
              if (false === t2(i2, f, l, c, p)) return false;
              break;
            case "GeometryCollection":
              for (n2 = 0; n2 < i2.geometries.length; n2++) if (false === t2(i2.geometries[n2], f, l, c, p)) return false;
              break;
            default:
              throw new Error("Unknown Geometry Type");
          }
          else if (false === t2(null, f, l, c, p)) return false;
          f++;
        }
      }
      function i(e2, t2, r2) {
        var n2 = r2;
        return o(e2, (function(e3, o2, i2, s2, a2) {
          n2 = 0 === o2 && void 0 === r2 ? e3 : t2(n2, e3, o2, i2, s2, a2);
        })), n2;
      }
      function s(e2, t2) {
        !(function(e3, t3) {
          o(e3, (function(e4, r2, n2, o2, i2) {
            var s2, a2 = null === e4 ? null : e4.type;
            switch (a2) {
              case null:
              case "Point":
              case "LineString":
              case "Polygon":
                return false !== t3(Object(u.b)(e4, n2, { bbox: o2, id: i2 }), r2, 0) && void 0;
            }
            switch (a2) {
              case "MultiPoint":
                s2 = "Point";
                break;
              case "MultiLineString":
                s2 = "LineString";
                break;
              case "MultiPolygon":
                s2 = "Polygon";
            }
            for (var l = 0; l < e4.coordinates.length; l++) {
              var c = { type: s2, coordinates: e4.coordinates[l] };
              if (false === t3(Object(u.b)(c, n2), r2, l)) return false;
            }
          }));
        })(e2, (function(e3, r2, o2) {
          var i2 = 0;
          if (e3.geometry) {
            var s2, a2 = e3.geometry.type;
            if ("Point" !== a2 && "MultiPoint" !== a2) return false !== n(e3, (function(n2, a3, l, c, p) {
              if (void 0 !== s2) {
                var f = Object(u.e)([s2, n2], e3.properties);
                if (false === t2(f, r2, o2, p, i2)) return false;
                i2++, s2 = n2;
              } else s2 = n2;
            })) && void 0;
          }
        }));
      }
      function a(e2, t2, r2) {
        var n2 = r2, o2 = false;
        return s(e2, (function(e3, i2, s2, a2, u2) {
          n2 = false === o2 && void 0 === r2 ? e3 : t2(n2, e3, i2, s2, a2, u2), o2 = true;
        })), n2;
      }
      r.d(t, "a", (function() {
        return i;
      })), r.d(t, "b", (function() {
        return a;
      }));
      var u = r(3);
    }, function(e, t, r) {
      e.exports = r(29);
    }, function(e, t, r) {
      function n(e2) {
        return e2 && e2.__esModule ? e2 : { default: e2 };
      }
      r(30);
      var o = n(r(31)), i = n(r(79)), s = n(r(80)), a = r(85), u = (function(e2) {
        if (e2 && e2.__esModule) return e2;
        var t2 = {};
        if (null != e2) for (var r2 in e2) Object.prototype.hasOwnProperty.call(e2, r2) && (t2[r2] = e2[r2]);
        return t2.default = e2, t2;
      })(a), l = n(r(86)), c = r(87), p = r(88), f = { imports: { numberFormat: c.numberFormat }, interpolate: /{{([\s\S]+?)}}/g }, h = (0, o.default)(p.controlTemplate, f), d = (0, o.default)(p.resultsTemplate, f), m = (0, o.default)(p.pointPopupTemplate, f), y = (0, o.default)(p.linePopupTemplate, f), v = (0, o.default)(p.areaPopupTemplate, f);
      L.Control.Measure = L.Control.extend({ _className: "leaflet-control-measure", options: { units: {}, position: "topright", primaryLengthUnit: "feet", secondaryLengthUnit: "miles", primaryAreaUnit: "acres", activeColor: "#ABE67E", completedColor: "#C8F2BE", captureZIndex: 1e4, popupOptions: { className: "leaflet-measure-resultpopup", autoPanPadding: [10, 10] } }, initialize: function(e2) {
        L.setOptions(this, e2);
        var t2 = this.options, r2 = t2.activeColor, n2 = t2.completedColor;
        this._symbols = new l.default({ activeColor: r2, completedColor: n2 }), this.options.units = L.extend({}, i.default, this.options.units);
      }, onAdd: function(e2) {
        return this._map = e2, this._latlngs = [], this._initLayout(), e2.on("click", this._collapse, this), this._layer = L.layerGroup().addTo(e2), this._container;
      }, onRemove: function(e2) {
        e2.off("click", this._collapse, this), this._locked && this._cancelMeasure(), e2.removeLayer(this._layer);
      }, _initLayout: function() {
        var e2 = this._className, t2 = this._container = L.DomUtil.create("div", e2 + " leaflet-bar");
        t2.innerHTML = h({ model: { className: e2 } }), t2.setAttribute("aria-haspopup", true), L.DomEvent.disableClickPropagation(t2), L.DomEvent.disableScrollPropagation(t2);
        var r2 = this.$toggle = (0, a.selectOne)(".js-toggle", t2);
        this.$interaction = (0, a.selectOne)(".js-interaction", t2);
        var n2 = (0, a.selectOne)(".js-start", t2), o2 = (0, a.selectOne)(".js-cancel", t2), i2 = (0, a.selectOne)(".js-finish", t2);
        this.$startPrompt = (0, a.selectOne)(".js-startprompt", t2), this.$measuringPrompt = (0, a.selectOne)(".js-measuringprompt", t2), this.$startHelp = (0, a.selectOne)(".js-starthelp", t2), this.$results = (0, a.selectOne)(".js-results", t2), this.$measureTasks = (0, a.selectOne)(".js-measuretasks", t2), this._collapse(), this._updateMeasureNotStarted(), L.Browser.android || (L.DomEvent.on(t2, "mouseenter", this._expand, this), L.DomEvent.on(t2, "mouseleave", this._collapse, this)), L.DomEvent.on(r2, "click", L.DomEvent.stop), L.Browser.touch ? L.DomEvent.on(r2, "click", this._expand, this) : L.DomEvent.on(r2, "focus", this._expand, this), L.DomEvent.on(n2, "click", L.DomEvent.stop), L.DomEvent.on(n2, "click", this._startMeasure, this), L.DomEvent.on(o2, "click", L.DomEvent.stop), L.DomEvent.on(o2, "click", this._finishMeasure, this), L.DomEvent.on(i2, "click", L.DomEvent.stop), L.DomEvent.on(i2, "click", this._handleMeasureDoubleClick, this);
      }, _expand: function() {
        u.hide(this.$toggle), u.show(this.$interaction);
      }, _collapse: function() {
        this._locked || (u.hide(this.$interaction), u.show(this.$toggle));
      }, _updateMeasureNotStarted: function() {
        u.hide(this.$startHelp), u.hide(this.$results), u.hide(this.$measureTasks), u.hide(this.$measuringPrompt), u.show(this.$startPrompt);
      }, _updateMeasureStartedNoPoints: function() {
        u.hide(this.$results), u.show(this.$startHelp), u.show(this.$measureTasks), u.hide(this.$startPrompt), u.show(this.$measuringPrompt);
      }, _updateMeasureStartedWithPoints: function() {
        u.hide(this.$startHelp), u.show(this.$results), u.show(this.$measureTasks), u.hide(this.$startPrompt), u.show(this.$measuringPrompt);
      }, _startMeasure: function() {
        this._locked = true, this._measureVertexes = L.featureGroup().addTo(this._layer), this._captureMarker = L.marker(this._map.getCenter(), { clickable: true, zIndexOffset: this.options.captureZIndex, opacity: 0, autoPanOnFocus: false }).addTo(this._layer), this._setCaptureMarkerIcon(), this._captureMarker.on("mouseout", this._handleMapMouseOut, this).on("dblclick", this._handleMeasureDoubleClick, this).on("click", this._handleMeasureClick, this), this._map.on("mousemove", this._handleMeasureMove, this).on("mouseout", this._handleMapMouseOut, this).on("move", this._centerCaptureMarker, this).on("resize", this._setCaptureMarkerIcon, this), L.DomEvent.on(this._container, "mouseenter", this._handleMapMouseOut, this), this._updateMeasureStartedNoPoints(), this._map.fire("measurestart", null, false);
      }, _stopMeasure: function() {
        this._locked = false, L.DomEvent.off(this._container, "mouseenter", this._handleMapMouseOut, this), this._clearMeasure(), this._captureMarker.off("mouseout", this._handleMapMouseOut, this).off("dblclick", this._handleMeasureDoubleClick, this).off("click", this._handleMeasureClick, this), this._map.off("mousemove", this._handleMeasureMove, this).off("mouseout", this._handleMapMouseOut, this).off("move", this._centerCaptureMarker, this).off("resize", this._setCaptureMarkerIcon, this), this._layer.removeLayer(this._measureVertexes).removeLayer(this._captureMarker), this._measureVertexes = null, this._captureMarker = null, this._updateMeasureNotStarted(), this._collapse();
      }, _finishMeasure: function() {
        var e2 = L.extend({}, this._resultsModel, { points: this._latlngs });
        this._stopMeasure(), this._map.fire("measurefinish", e2, false);
      }, _cancelMeasure: function() {
        this._stopMeasure();
      }, _clearMeasure: function() {
        this._latlngs = [], this._resultsModel = null, this._measureVertexes.clearLayers(), this._measureDrag && this._layer.removeLayer(this._measureDrag), this._measureArea && this._layer.removeLayer(this._measureArea), this._measureBoundary && this._layer.removeLayer(this._measureBoundary), this._measureDrag = null, this._measureArea = null, this._measureBoundary = null;
      }, _centerCaptureMarker: function() {
        this._captureMarker.setLatLng(this._map.getCenter());
      }, _setCaptureMarkerIcon: function() {
        this._captureMarker.setIcon(L.divIcon({ iconSize: this._map.getSize().multiplyBy(2) }));
      }, _getMeasurementDisplayStrings: function(e2) {
        function t2(e3, t3, o2, i2, s2) {
          if (t3 && n2[t3]) {
            var a2 = r2(e3, n2[t3], i2, s2);
            return o2 && n2[o2] && (a2 = a2 + " (" + r2(e3, n2[o2], i2, s2) + ")"), a2;
          }
          return r2(e3, null, i2, s2);
        }
        function r2(e3, t3, r3, n3) {
          var o2 = L.extend({ factor: 1, decimals: 0 }, t3);
          return [(0, c.numberFormat)(e3 * o2.factor, o2.decimals, r3 || ".", n3 || ","), { acres: "Acres", feet: "Feet", kilometers: "Kilometers", hectares: "Hectares", meters: "Meters", miles: "Miles", sqfeet: "Sq Feet", sqmeters: "Sq Meters", sqmiles: "Sq Miles" }[o2.display] || o2.display].join(" ");
        }
        var n2 = this.options.units;
        return { lengthDisplay: t2(e2.length, this.options.primaryLengthUnit, this.options.secondaryLengthUnit, this.options.decPoint, this.options.thousandsSep), areaDisplay: t2(e2.area, this.options.primaryAreaUnit, this.options.secondaryAreaUnit, this.options.decPoint, this.options.thousandsSep) };
      }, _updateResults: function() {
        var e2 = (0, s.default)(this._latlngs), t2 = this._resultsModel = L.extend({}, e2, this._getMeasurementDisplayStrings(e2), { pointCount: this._latlngs.length });
        this.$results.innerHTML = d({ model: t2 });
      }, _handleMeasureMove: function(e2) {
        this._measureDrag ? this._measureDrag.setLatLng(e2.latlng) : this._measureDrag = L.circleMarker(e2.latlng, this._symbols.getSymbol("measureDrag")).addTo(this._layer), this._measureDrag.bringToFront();
      }, _handleMeasureDoubleClick: function() {
        var e2 = this._latlngs, t2 = void 0, r2 = void 0;
        if (this._finishMeasure(), e2.length) {
          e2.length > 2 && e2.push(e2[0]);
          var n2 = (0, s.default)(e2);
          1 === e2.length ? (t2 = L.circleMarker(e2[0], this._symbols.getSymbol("resultPoint")), r2 = m({ model: n2 })) : 2 === e2.length ? (t2 = L.polyline(e2, this._symbols.getSymbol("resultLine")), r2 = y({ model: L.extend({}, n2, this._getMeasurementDisplayStrings(n2)) })) : (t2 = L.polygon(e2, this._symbols.getSymbol("resultArea")), r2 = v({ model: L.extend({}, n2, this._getMeasurementDisplayStrings(n2)) }));
          var o2 = L.DomUtil.create("div", "");
          o2.innerHTML = r2;
          var i2 = (0, a.selectOne)(".js-zoomto", o2);
          i2 && (L.DomEvent.on(i2, "click", L.DomEvent.stop), L.DomEvent.on(i2, "click", (function() {
            t2.getBounds ? this._map.fitBounds(t2.getBounds(), { padding: [20, 20], maxZoom: 17 }) : t2.getLatLng && this._map.panTo(t2.getLatLng());
          }), this));
          var u2 = (0, a.selectOne)(".js-deletemarkup", o2);
          u2 && (L.DomEvent.on(u2, "click", L.DomEvent.stop), L.DomEvent.on(u2, "click", (function() {
            this._layer.removeLayer(t2);
          }), this)), t2.addTo(this._layer), t2.bindPopup(o2, this.options.popupOptions), t2.getBounds ? t2.openPopup(t2.getBounds().getCenter()) : t2.getLatLng && t2.openPopup(t2.getLatLng());
        }
      }, _handleMeasureClick: function(e2) {
        var t2 = this._map.mouseEventToLatLng(e2.originalEvent), r2 = this._latlngs[this._latlngs.length - 1], n2 = this._symbols.getSymbol("measureVertex");
        r2 && t2.equals(r2) || (this._latlngs.push(t2), this._addMeasureArea(this._latlngs), this._addMeasureBoundary(this._latlngs), this._measureVertexes.eachLayer((function(e3) {
          e3.setStyle(n2), e3._path && e3._path.setAttribute("class", n2.className);
        })), this._addNewVertex(t2), this._measureBoundary && this._measureBoundary.bringToFront(), this._measureVertexes.bringToFront()), this._updateResults(), this._updateMeasureStartedWithPoints();
      }, _handleMapMouseOut: function() {
        this._measureDrag && (this._layer.removeLayer(this._measureDrag), this._measureDrag = null);
      }, _addNewVertex: function(e2) {
        L.circleMarker(e2, this._symbols.getSymbol("measureVertexActive")).addTo(this._measureVertexes);
      }, _addMeasureArea: function(e2) {
        e2.length < 3 ? this._measureArea && (this._layer.removeLayer(this._measureArea), this._measureArea = null) : this._measureArea ? this._measureArea.setLatLngs(e2) : this._measureArea = L.polygon(e2, this._symbols.getSymbol("measureArea")).addTo(this._layer);
      }, _addMeasureBoundary: function(e2) {
        e2.length < 2 ? this._measureBoundary && (this._layer.removeLayer(this._measureBoundary), this._measureBoundary = null) : this._measureBoundary ? this._measureBoundary.setLatLngs(e2) : this._measureBoundary = L.polyline(e2, this._symbols.getSymbol("measureBoundary")).addTo(this._layer);
      } }), L.Map.mergeOptions({ measureControl: false }), L.Map.addInitHook((function() {
        this.options.measureControl && (this.measureControl = new L.Control.Measure().addTo(this));
      })), L.control.measure = function(e2) {
        return new L.Control.Measure(e2);
      };
    }, function(e, t) {
    }, function(e, t, r) {
      var n = r(32), o = r(62), i = r(65), s = r(66), a = r(67), u = r(22), l = r(15), c = r(68), p = r(25), f = r(71), h = r(26), d = "Invalid `variable` option passed into `_.template`", m = /\b__p \+= '';/g, y = /\b(__p \+=) '' \+/g, v = /(__e\(.*?\)|\b__t\)) \+\n'';/g, g = /[()=,{}\[\]\/\s]/, b = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, _ = /($^)/, j = /['\n\r\u2028\u2029\\]/g, x = Object.prototype.hasOwnProperty;
      e.exports = function(e2, t2, r2) {
        var M = f.imports._.templateSettings || f;
        r2 && l(e2, t2, r2) && (t2 = void 0), e2 = h(e2), t2 = n({}, t2, M, s);
        var w, O, L2 = n({}, t2.imports, M.imports, s), k = c(L2), P = i(L2, k), C = 0, E = t2.interpolate || _, S = "__p += '", A = RegExp((t2.escape || _).source + "|" + E.source + "|" + (E === p ? b : _).source + "|" + (t2.evaluate || _).source + "|$", "g"), D = x.call(t2, "sourceURL") ? "//# sourceURL=" + (t2.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
        e2.replace(A, (function(t3, r3, n2, o2, i2, s2) {
          return n2 || (n2 = o2), S += e2.slice(C, s2).replace(j, a), r3 && (w = true, S += "' +\n__e(" + r3 + ") +\n'"), i2 && (O = true, S += "';\n" + i2 + ";\n__p += '"), n2 && (S += "' +\n((__t = (" + n2 + ")) == null ? '' : __t) +\n'"), C = s2 + t3.length, t3;
        })), S += "';\n";
        var T = x.call(t2, "variable") && t2.variable;
        if (T) {
          if (g.test(T)) throw new Error(d);
        } else S = "with (obj) {\n" + S + "\n}\n";
        S = (O ? S.replace(m, "") : S).replace(y, "$1").replace(v, "$1;"), S = "function(" + (T || "obj") + ") {\n" + (T ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (w ? ", __e = _.escape" : "") + (O ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + S + "return __p\n}";
        var $ = o((function() {
          return Function(k, D + "return " + S).apply(void 0, P);
        }));
        if ($.source = S, u($)) throw $;
        return $;
      };
    }, function(e, t, r) {
      var n = r(33), o = r(44), i = r(50), s = o((function(e2, t2, r2, o2) {
        n(t2, i(t2), e2, o2);
      }));
      e.exports = s;
    }, function(e, t, r) {
      var n = r(34), o = r(8);
      e.exports = function(e2, t2, r2, i) {
        var s = !r2;
        r2 || (r2 = {});
        for (var a = -1, u = t2.length; ++a < u; ) {
          var l = t2[a], c = i ? i(r2[l], e2[l], l, r2, e2) : void 0;
          void 0 === c && (c = e2[l]), s ? o(r2, l, c) : n(r2, l, c);
        }
        return r2;
      };
    }, function(e, t, r) {
      var n = r(8), o = r(6), i = Object.prototype.hasOwnProperty;
      e.exports = function(e2, t2, r2) {
        var s = e2[t2];
        i.call(e2, t2) && o(s, r2) && (void 0 !== r2 || t2 in e2) || n(e2, t2, r2);
      };
    }, function(e, t, r) {
      var n = r(36), o = r(43);
      e.exports = function(e2, t2) {
        var r2 = o(e2, t2);
        return n(r2) ? r2 : void 0;
      };
    }, function(e, t, r) {
      var n = r(10), o = r(40), i = r(2), s = r(42), a = /^\[object .+?Constructor\]$/, u = Function.prototype, l = Object.prototype, c = u.toString, p = l.hasOwnProperty, f = RegExp("^" + c.call(p).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
      e.exports = function(e2) {
        return !(!i(e2) || o(e2)) && (n(e2) ? f : a).test(s(e2));
      };
    }, function(e, t) {
      var r;
      r = /* @__PURE__ */ (function() {
        return this;
      })();
      try {
        r = r || Function("return this")() || (0, eval)("this");
      } catch (e2) {
        "object" == typeof window && (r = window);
      }
      e.exports = r;
    }, function(e, t, r) {
      var n = r(4), o = Object.prototype, i = o.hasOwnProperty, s = o.toString, a = n ? n.toStringTag : void 0;
      e.exports = function(e2) {
        var t2 = i.call(e2, a), r2 = e2[a];
        try {
          e2[a] = void 0;
          var n2 = true;
        } catch (e3) {
        }
        var o2 = s.call(e2);
        return n2 && (t2 ? e2[a] = r2 : delete e2[a]), o2;
      };
    }, function(e, t) {
      var r = Object.prototype.toString;
      e.exports = function(e2) {
        return r.call(e2);
      };
    }, function(e, t, r) {
      var n = r(41), o = (function() {
        var e2 = /[^.]+$/.exec(n && n.keys && n.keys.IE_PROTO || "");
        return e2 ? "Symbol(src)_1." + e2 : "";
      })();
      e.exports = function(e2) {
        return !!o && o in e2;
      };
    }, function(e, t, r) {
      var n = r(5)["__core-js_shared__"];
      e.exports = n;
    }, function(e, t) {
      var r = Function.prototype.toString;
      e.exports = function(e2) {
        if (null != e2) {
          try {
            return r.call(e2);
          } catch (e3) {
          }
          try {
            return e2 + "";
          } catch (e3) {
          }
        }
        return "";
      };
    }, function(e, t) {
      e.exports = function(e2, t2) {
        return null == e2 ? void 0 : e2[t2];
      };
    }, function(e, t, r) {
      var n = r(12), o = r(15);
      e.exports = function(e2) {
        return n((function(t2, r2) {
          var n2 = -1, i = r2.length, s = i > 1 ? r2[i - 1] : void 0, a = i > 2 ? r2[2] : void 0;
          for (s = e2.length > 3 && "function" == typeof s ? (i--, s) : void 0, a && o(r2[0], r2[1], a) && (s = i < 3 ? void 0 : s, i = 1), t2 = Object(t2); ++n2 < i; ) {
            var u = r2[n2];
            u && e2(t2, u, n2, s);
          }
          return t2;
        }));
      };
    }, function(e, t, r) {
      var n = r(14), o = Math.max;
      e.exports = function(e2, t2, r2) {
        return t2 = o(void 0 === t2 ? e2.length - 1 : t2, 0), function() {
          for (var i = arguments, s = -1, a = o(i.length - t2, 0), u = Array(a); ++s < a; ) u[s] = i[t2 + s];
          s = -1;
          for (var l = Array(t2 + 1); ++s < t2; ) l[s] = i[s];
          return l[t2] = r2(u), n(e2, this, l);
        };
      };
    }, function(e, t, r) {
      var n = r(47), o = r(49)(n);
      e.exports = o;
    }, function(e, t, r) {
      var n = r(48), o = r(9), i = r(13), s = o ? function(e2, t2) {
        return o(e2, "toString", { configurable: true, enumerable: false, value: n(t2), writable: true });
      } : i;
      e.exports = s;
    }, function(e, t) {
      e.exports = function(e2) {
        return function() {
          return e2;
        };
      };
    }, function(e, t) {
      var r = 800, n = 16, o = Date.now;
      e.exports = function(e2) {
        var t2 = 0, i = 0;
        return function() {
          var s = o(), a = n - (s - i);
          if (i = s, a > 0) {
            if (++t2 >= r) return arguments[0];
          } else t2 = 0;
          return e2.apply(void 0, arguments);
        };
      };
    }, function(e, t, r) {
      var n = r(18), o = r(60), i = r(7);
      e.exports = function(e2) {
        return i(e2) ? n(e2, true) : o(e2);
      };
    }, function(e, t) {
      e.exports = function(e2, t2) {
        for (var r = -1, n = Array(e2); ++r < e2; ) n[r] = t2(r);
        return n;
      };
    }, function(e, t, r) {
      var n = r(53), o = r(1), i = Object.prototype, s = i.hasOwnProperty, a = i.propertyIsEnumerable, u = n(/* @__PURE__ */ (function() {
        return arguments;
      })()) ? n : function(e2) {
        return o(e2) && s.call(e2, "callee") && !a.call(e2, "callee");
      };
      e.exports = u;
    }, function(e, t, r) {
      var n = r(0), o = r(1), i = "[object Arguments]";
      e.exports = function(e2) {
        return o(e2) && n(e2) == i;
      };
    }, function(e, t, r) {
      (function(e2) {
        var n = r(5), o = r(55), i = "object" == typeof t && t && !t.nodeType && t, s = i && "object" == typeof e2 && e2 && !e2.nodeType && e2, a = s && s.exports === i ? n.Buffer : void 0, u = (a ? a.isBuffer : void 0) || o;
        e2.exports = u;
      }).call(t, r(20)(e));
    }, function(e, t) {
      e.exports = function() {
        return false;
      };
    }, function(e, t, r) {
      var n = r(57), o = r(58), i = r(59), s = i && i.isTypedArray, a = s ? o(s) : n;
      e.exports = a;
    }, function(e, t, r) {
      var n = r(0), o = r(16), i = r(1), s = {};
      s["[object Float32Array]"] = s["[object Float64Array]"] = s["[object Int8Array]"] = s["[object Int16Array]"] = s["[object Int32Array]"] = s["[object Uint8Array]"] = s["[object Uint8ClampedArray]"] = s["[object Uint16Array]"] = s["[object Uint32Array]"] = true, s["[object Arguments]"] = s["[object Array]"] = s["[object ArrayBuffer]"] = s["[object Boolean]"] = s["[object DataView]"] = s["[object Date]"] = s["[object Error]"] = s["[object Function]"] = s["[object Map]"] = s["[object Number]"] = s["[object Object]"] = s["[object RegExp]"] = s["[object Set]"] = s["[object String]"] = s["[object WeakMap]"] = false, e.exports = function(e2) {
        return i(e2) && o(e2.length) && !!s[n(e2)];
      };
    }, function(e, t) {
      e.exports = function(e2) {
        return function(t2) {
          return e2(t2);
        };
      };
    }, function(e, t, r) {
      (function(e2) {
        var n = r(11), o = "object" == typeof t && t && !t.nodeType && t, i = o && "object" == typeof e2 && e2 && !e2.nodeType && e2, s = i && i.exports === o && n.process, a = (function() {
          try {
            return i && i.require && i.require("util").types || s && s.binding && s.binding("util");
          } catch (e3) {
          }
        })();
        e2.exports = a;
      }).call(t, r(20)(e));
    }, function(e, t, r) {
      var n = r(2), o = r(21), i = r(61), s = Object.prototype.hasOwnProperty;
      e.exports = function(e2) {
        if (!n(e2)) return i(e2);
        var t2 = o(e2), r2 = [];
        for (var a in e2) ("constructor" != a || !t2 && s.call(e2, a)) && r2.push(a);
        return r2;
      };
    }, function(e, t) {
      e.exports = function(e2) {
        var t2 = [];
        if (null != e2) for (var r in Object(e2)) t2.push(r);
        return t2;
      };
    }, function(e, t, r) {
      var n = r(14), o = r(12), i = r(22), s = o((function(e2, t2) {
        try {
          return n(e2, void 0, t2);
        } catch (e3) {
          return i(e3) ? e3 : new Error(e3);
        }
      }));
      e.exports = s;
    }, function(e, t, r) {
      var n = r(0), o = r(64), i = r(1), s = "[object Object]", a = Function.prototype, u = Object.prototype, l = a.toString, c = u.hasOwnProperty, p = l.call(Object);
      e.exports = function(e2) {
        if (!i(e2) || n(e2) != s) return false;
        var t2 = o(e2);
        if (null === t2) return true;
        var r2 = c.call(t2, "constructor") && t2.constructor;
        return "function" == typeof r2 && r2 instanceof r2 && l.call(r2) == p;
      };
    }, function(e, t, r) {
      var n = r(23)(Object.getPrototypeOf, Object);
      e.exports = n;
    }, function(e, t, r) {
      var n = r(24);
      e.exports = function(e2, t2) {
        return n(t2, (function(t3) {
          return e2[t3];
        }));
      };
    }, function(e, t, r) {
      var n = r(6), o = Object.prototype, i = o.hasOwnProperty;
      e.exports = function(e2, t2, r2, s) {
        return void 0 === e2 || n(e2, o[r2]) && !i.call(s, r2) ? t2 : e2;
      };
    }, function(e, t) {
      var r = { "\\": "\\", "'": "'", "\n": "n", "\r": "r", "\u2028": "u2028", "\u2029": "u2029" };
      e.exports = function(e2) {
        return "\\" + r[e2];
      };
    }, function(e, t, r) {
      var n = r(18), o = r(69), i = r(7);
      e.exports = function(e2) {
        return i(e2) ? n(e2) : o(e2);
      };
    }, function(e, t, r) {
      var n = r(21), o = r(70), i = Object.prototype.hasOwnProperty;
      e.exports = function(e2) {
        if (!n(e2)) return o(e2);
        var t2 = [];
        for (var r2 in Object(e2)) i.call(e2, r2) && "constructor" != r2 && t2.push(r2);
        return t2;
      };
    }, function(e, t, r) {
      var n = r(23)(Object.keys, Object);
      e.exports = n;
    }, function(e, t, r) {
      var n = r(72), o = { escape: r(77), evaluate: r(78), interpolate: r(25), variable: "", imports: { _: { escape: n } } };
      e.exports = o;
    }, function(e, t, r) {
      var n = r(73), o = r(26), i = /[&<>"']/g, s = RegExp(i.source);
      e.exports = function(e2) {
        return (e2 = o(e2)) && s.test(e2) ? e2.replace(i, n) : e2;
      };
    }, function(e, t, r) {
      var n = r(74)({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" });
      e.exports = n;
    }, function(e, t) {
      e.exports = function(e2) {
        return function(t2) {
          return null == e2 ? void 0 : e2[t2];
        };
      };
    }, function(e, t, r) {
      var n = r(4), o = r(24), i = r(19), s = r(76), u = n ? n.prototype : void 0, l = u ? u.toString : void 0;
      e.exports = function e2(t2) {
        if ("string" == typeof t2) return t2;
        if (i(t2)) return o(t2, e2) + "";
        if (s(t2)) return l ? l.call(t2) : "";
        var r2 = t2 + "";
        return "0" == r2 && 1 / t2 == -Infinity ? "-0" : r2;
      };
    }, function(e, t, r) {
      var n = r(0), o = r(1), i = "[object Symbol]";
      e.exports = function(e2) {
        return "symbol" == typeof e2 || o(e2) && n(e2) == i;
      };
    }, function(e, t) {
      e.exports = /<%-([\s\S]+?)%>/g;
    }, function(e, t) {
      e.exports = /<%([\s\S]+?)%>/g;
    }, function(e, t, r) {
      Object.defineProperty(t, "__esModule", { value: true }), t.default = { acres: { factor: 24711e-8, display: "acres", decimals: 2 }, feet: { factor: 3.2808, display: "feet", decimals: 0 }, kilometers: { factor: 1e-3, display: "kilometers", decimals: 2 }, hectares: { factor: 1e-4, display: "hectares", decimals: 2 }, meters: { factor: 1, display: "meters", decimals: 0 }, miles: { factor: 3.2808 / 5280, display: "miles", decimals: 2 }, sqfeet: { factor: 10.7639, display: "sqfeet", decimals: 0 }, sqmeters: { factor: 1, display: "sqmeters", decimals: 0 }, sqmiles: { factor: 386102e-12, display: "sqmiles", decimals: 2 } };
    }, function(e, t, r) {
      function n(e2) {
        return e2 && e2.__esModule ? e2 : { default: e2 };
      }
      function o(e2) {
        return e2 < 10 ? "0" + e2.toString() : e2.toString();
      }
      function i(e2, t2, r2) {
        var n2 = Math.abs(e2), i2 = Math.floor(n2), s2 = Math.floor(60 * (n2 - i2)), a2 = Math.round(3600 * (n2 - i2 - s2 / 60) * 100) / 100, u = n2 === e2 ? t2 : r2;
        return o(i2) + "&deg; " + o(s2) + "' " + o(a2) + '" ' + u;
      }
      Object.defineProperty(t, "__esModule", { value: true }), t.default = function(e2) {
        var t2 = e2[e2.length - 1], r2 = e2.map((function(e3) {
          return [e3.lat, e3.lng];
        })), n2 = L.polyline(r2), o2 = L.polygon(r2), u = 1e3 * (0, s.default)(n2.toGeoJSON(), { units: "kilometers" }), l = (0, a.default)(o2.toGeoJSON());
        return { lastCoord: { dd: { x: t2.lng, y: t2.lat }, dms: { x: i(t2.lng, "E", "W"), y: i(t2.lat, "N", "S") } }, length: u, area: l };
      };
      var s = n(r(81)), a = n(r(84));
    }, function(e, t, r) {
      Object.defineProperty(t, "__esModule", { value: true });
      var n = r(82), o = r(27), i = r(3);
      t.default = function(e2, t2) {
        if (t2 = t2 || {}, !Object(i.d)(t2)) throw new Error("options is invalid");
        if (!e2) throw new Error("geojson is required");
        return Object(o.b)(e2, (function(e3, r2) {
          var o2 = r2.geometry.coordinates;
          return e3 + Object(n.a)(o2[0], o2[1], t2);
        }), 0);
      };
    }, function(e, t, r) {
      var n = r(83), o = r(3);
      t.a = function(e2, t2, r2) {
        if (r2 = r2 || {}, !Object(o.d)(r2)) throw new Error("options is invalid");
        var i = r2.units, s = Object(n.a)(e2), a = Object(n.a)(t2), u = Object(o.a)(a[1] - s[1]), l = Object(o.a)(a[0] - s[0]), c = Object(o.a)(s[1]), p = Object(o.a)(a[1]), f = Math.pow(Math.sin(u / 2), 2) + Math.pow(Math.sin(l / 2), 2) * Math.cos(c) * Math.cos(p);
        return Object(o.g)(2 * Math.atan2(Math.sqrt(f), Math.sqrt(1 - f)), i);
      };
    }, function(e, t, r) {
      function n(e2) {
        if (!e2) throw new Error("coord is required");
        if ("Feature" === e2.type && null !== e2.geometry && "Point" === e2.geometry.type) return e2.geometry.coordinates;
        if ("Point" === e2.type) return e2.coordinates;
        if (Array.isArray(e2) && e2.length >= 2 && void 0 === e2[0].length && void 0 === e2[1].length) return e2;
        throw new Error("coord must be GeoJSON Point or an Array of numbers");
      }
      r.d(t, "a", (function() {
        return n;
      })), r(3);
    }, function(e, t, r) {
      function n(e2) {
        var t2, r2 = 0;
        switch (e2.type) {
          case "Polygon":
            return o(e2.coordinates);
          case "MultiPolygon":
            for (t2 = 0; t2 < e2.coordinates.length; t2++) r2 += o(e2.coordinates[t2]);
            return r2;
          case "Point":
          case "MultiPoint":
          case "LineString":
          case "MultiLineString":
            return 0;
          case "GeometryCollection":
            for (t2 = 0; t2 < e2.geometries.length; t2++) r2 += n(e2.geometries[t2]);
            return r2;
        }
      }
      function o(e2) {
        var t2 = 0;
        if (e2 && e2.length > 0) {
          t2 += Math.abs(i(e2[0]));
          for (var r2 = 1; r2 < e2.length; r2++) t2 -= Math.abs(i(e2[r2]));
        }
        return t2;
      }
      function i(e2) {
        var t2, r2, n2, o2, i2, a2, l = 0, c = e2.length;
        if (c > 2) {
          for (a2 = 0; a2 < c; a2++) a2 === c - 2 ? (n2 = c - 2, o2 = c - 1, i2 = 0) : a2 === c - 1 ? (n2 = c - 1, o2 = 0, i2 = 1) : (n2 = a2, o2 = a2 + 1, i2 = a2 + 2), t2 = e2[n2], r2 = e2[o2], l += (s(e2[i2][0]) - s(t2[0])) * Math.sin(s(r2[1]));
          l = l * u * u / 2;
        }
        return l;
      }
      function s(e2) {
        return e2 * Math.PI / 180;
      }
      Object.defineProperty(t, "__esModule", { value: true });
      var a = r(27), u = 6378137;
      t.default = function(e2) {
        return Object(a.a)(e2, (function(e3, t2) {
          return e3 + n(t2);
        }), 0);
      };
    }, function(e, t, r) {
      Object.defineProperty(t, "__esModule", { value: true }), t.selectOne = function(e2, t2) {
        return t2 || (t2 = document), t2.querySelector(e2);
      }, t.selectAll = function(e2, t2) {
        return t2 || (t2 = document), Array.prototype.slice.call(t2.querySelectorAll(e2));
      }, t.hide = function(e2) {
        if (e2) return e2.setAttribute("style", "display:none;"), e2;
      }, t.show = function(e2) {
        if (e2) return e2.removeAttribute("style"), e2;
      };
    }, function(e, t, r) {
      Object.defineProperty(t, "__esModule", { value: true });
      var n = /* @__PURE__ */ (function() {
        function e2(e3, t2) {
          for (var r2 = 0; r2 < t2.length; r2++) {
            var n2 = t2[r2];
            n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(e3, n2.key, n2);
          }
        }
        return function(t2, r2, n2) {
          return r2 && e2(t2.prototype, r2), n2 && e2(t2, n2), t2;
        };
      })(), o = { activeColor: "#ABE67E", completedColor: "#C8F2BE" }, i = (function() {
        function e2(t2) {
          ((function(e3, t3) {
            if (!(e3 instanceof t3)) throw new TypeError("Cannot call a class as a function");
          }))(this, e2), this._options = L.extend({}, o, this._options, t2);
        }
        return n(e2, [{ key: "getSymbol", value: function(e3) {
          return { measureDrag: { clickable: false, radius: 4, color: this._options.activeColor, weight: 2, opacity: 0.7, fillColor: this._options.activeColor, fillOpacity: 0.5, className: "layer-measuredrag" }, measureArea: { clickable: false, stroke: false, fillColor: this._options.activeColor, fillOpacity: 0.2, className: "layer-measurearea" }, measureBoundary: { clickable: false, color: this._options.activeColor, weight: 2, opacity: 0.9, fill: false, className: "layer-measureboundary" }, measureVertex: { clickable: false, radius: 4, color: this._options.activeColor, weight: 2, opacity: 1, fillColor: this._options.activeColor, fillOpacity: 0.7, className: "layer-measurevertex" }, measureVertexActive: { clickable: false, radius: 4, color: this._options.activeColor, weight: 2, opacity: 1, fillColor: this._options.activeColor, fillOpacity: 1, className: "layer-measurevertex active" }, resultArea: { clickable: true, color: this._options.completedColor, weight: 2, opacity: 0.9, fillColor: this._options.completedColor, fillOpacity: 0.2, className: "layer-measure-resultarea" }, resultLine: { clickable: true, color: this._options.completedColor, weight: 3, opacity: 0.9, fill: false, className: "layer-measure-resultline" }, resultPoint: { clickable: true, radius: 4, color: this._options.completedColor, weight: 2, opacity: 1, fillColor: this._options.completedColor, fillOpacity: 0.7, className: "layer-measure-resultpoint" } }[e3];
        } }]), e2;
      })();
      t.default = i;
    }, function(e, t, r) {
      Object.defineProperty(t, "__esModule", { value: true }), t.numberFormat = function(e2) {
        var t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2, r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ".", n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ",", o = e2 < 0 ? "-" : "", i = Math.abs(+e2 || 0), s = parseInt(i.toFixed(t2), 10) + "", a = s.length > 3 ? s.length % 3 : 0;
        return [o, a ? s.substr(0, a) + n : "", s.substr(a).replace(/(\d{3})(?=\d)/g, "$1" + n), t2 ? "" + r2 + Math.abs(i - s).toFixed(t2).slice(2) : ""].join("");
      };
    }, function(e, t, r) {
      function n(e2) {
        return e2 && e2.__esModule ? e2 : { default: e2 };
      }
      Object.defineProperty(t, "__esModule", { value: true });
      var o = r(89);
      Object.defineProperty(t, "controlTemplate", { enumerable: true, get: function() {
        return n(o).default;
      } });
      var i = r(90);
      Object.defineProperty(t, "resultsTemplate", { enumerable: true, get: function() {
        return n(i).default;
      } });
      var s = r(91);
      Object.defineProperty(t, "pointPopupTemplate", { enumerable: true, get: function() {
        return n(s).default;
      } });
      var a = r(92);
      Object.defineProperty(t, "linePopupTemplate", { enumerable: true, get: function() {
        return n(a).default;
      } });
      var u = r(93);
      Object.defineProperty(t, "areaPopupTemplate", { enumerable: true, get: function() {
        return n(u).default;
      } });
    }, function(e, t, r) {
      e.exports = '<a class="{{ model.className }}-toggle js-toggle" href=# title="Measure distances and areas">Measure</a> <div class="{{ model.className }}-interaction js-interaction"> <div class="js-startprompt startprompt"> <h3>Measure distances and areas</h3> <ul class=tasks> <a href=# class="js-start start">Create a new measurement</a> </ul> </div> <div class=js-measuringprompt> <h3>Measure distances and areas</h3> <p class=js-starthelp>Start creating a measurement by adding points to the map</p> <div class="js-results results"></div> <ul class="js-measuretasks tasks"> <li><a href=# class="js-cancel cancel">Cancel</a></li> <li><a href=# class="js-finish finish">Finish measurement</a></li> </ul> </div> </div> ';
    }, function(e, t, r) {
      e.exports = '<div class=group> <p class="lastpoint heading">Last point</p> <p>{{ model.lastCoord.dms.y }} <span class=coorddivider>/</span> {{ model.lastCoord.dms.x }}</p> <p>{{ numberFormat(model.lastCoord.dd.y, 6) }} <span class=coorddivider>/</span> {{ numberFormat(model.lastCoord.dd.x, 6) }}</p> </div> <% if (model.pointCount > 1) { %> <div class=group> <p><span class=heading>Path distance</span> {{ model.lengthDisplay }}</p> </div> <% } %> <% if (model.pointCount > 2) { %> <div class=group> <p><span class=heading>Area</span> {{ model.areaDisplay }}</p> </div> <% } %> ';
    }, function(e, t, r) {
      e.exports = '<h3>Point location</h3> <p>{{ model.lastCoord.dms.y }} <span class=coorddivider>/</span> {{ model.lastCoord.dms.x }}</p> <p>{{ numberFormat(model.lastCoord.dd.y, 6) }} <span class=coorddivider>/</span> {{ numberFormat(model.lastCoord.dd.x, 6) }}</p> <ul class=tasks> <li><a href=# class="js-zoomto zoomto">Center on this location</a></li> <li><a href=# class="js-deletemarkup deletemarkup">Delete</a></li> </ul> ';
    }, function(e, t, r) {
      e.exports = '<h3>Linear measurement</h3> <p>{{ model.lengthDisplay }}</p> <ul class=tasks> <li><a href=# class="js-zoomto zoomto">Center on this line</a></li> <li><a href=# class="js-deletemarkup deletemarkup">Delete</a></li> </ul> ';
    }, function(e, t, r) {
      e.exports = '<h3>Area measurement</h3> <p>{{ model.areaDisplay }}</p> <p>{{ model.lengthDisplay }} Perimeter</p> <ul class=tasks> <li><a href=# class="js-zoomto zoomto">Center on this area</a></li> <li><a href=# class="js-deletemarkup deletemarkup">Delete</a></li> </ul> ';
    }]);

    const css = ".leaflet-control-measure h3,\r\n.leaflet-measure-resultpopup h3 {\r\n    margin: 0 0 12px;\r\n    padding-bottom: 10px;\r\n    border-bottom: 1px solid #ddd\r\n}\r\n\r\n.leaflet-control-measure p,\r\n.leaflet-measure-resultpopup p {\r\n    margin: 10px 0 0;\r\n    line-height: 1.5em\r\n}\r\n\r\n.leaflet-control-measure p:first-child,\r\n.leaflet-measure-resultpopup p:first-child {\r\n    margin-top: 0\r\n}\r\n\r\n.leaflet-control-measure .tasks,\r\n.leaflet-measure-resultpopup .tasks {\r\n    margin: 12px 0 0;\r\n    padding: 10px 0 0;\r\n    border-top: 1px solid #ddd;\r\n    text-align: right;\r\n    list-style: none;\r\n    list-style-image: none\r\n}\r\n\r\n.leaflet-control-measure .tasks li,\r\n.leaflet-measure-resultpopup .tasks li {\r\n    display: inline;\r\n    margin: 0 10px 0 0\r\n}\r\n\r\n.leaflet-control-measure .tasks li:last-child,\r\n.leaflet-measure-resultpopup .tasks li:last-child {\r\n    margin-right: 0\r\n}\r\n\r\n.leaflet-control-measure .coorddivider,\r\n.leaflet-measure-resultpopup .coorddivider {\r\n    color: #999\r\n}\r\n\r\n.leaflet-control-measure {\r\n    max-width: 280px;\r\n    background: #fff\r\n}\r\n\r\n/* assets/rulers.png */\r\n.leaflet-control-measure .leaflet-control-measure-toggle,\r\n.leaflet-control-measure .leaflet-control-measure-toggle:hover {\r\n    background-size: 14px 14px;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAGJJREFUOI1jYGBgOM3AwPAfCTMwMDA8QxPDhT8xoAlIM5AG/jMi2QoDjKQYwITEkSFRM9w2qrkA5oqBc8EIDYNHDAzkp0I4QE/fMDF5YvnoBsiTwscWBiQBJgYGhpMU6D8CAJDrOVecOVsbAAAAAElFTkSuQmCC');\r\n    border: 0;\r\n    border-radius: 4px;\r\n    text-indent: 100%;\r\n    white-space: nowrap;\r\n    overflow: hidden\r\n}\r\n\r\n.leaflet-touch .leaflet-control-measure .leaflet-control-measure-toggle,\r\n.leaflet-touch .leaflet-control-measure .leaflet-control-measure-toggle:hover {\r\n    border-radius: 2px\r\n}\r\n\r\n/* assets/rulers_@2X.png */\r\n.leaflet-retina .leaflet-control-measure .leaflet-control-measure-toggle,\r\n.leaflet-retina .leaflet-control-measure .leaflet-control-measure-toggle:hover {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAALdJREFUWIXtl0EKwkAMRZ+iR1LwCC5ceekKHsSqN3ARF5pFi41lmGQU8iDQkkB/0k/aATgCV0AmQjkbNaXRAdy+FCmdgwDBSGzwRQBZGgUrZwEALBiOearGAwGwJhDCJwFbXl1rhAsIefdKesASoF5oJiD3QAi5B9IDuQeaeyDU8SNOwEOVRP4LDvirPSAe9yXd7oB1rXzJBKrm50ygasdj5kzAlZ/4FtwbPr8HOLwvPE6+VlyA/ROEjYEpRhLQZgAAAABJRU5ErkJggg==');\r\n}\r\n\r\n.leaflet-touch .leaflet-control-measure .leaflet-control-measure-toggle,\r\n.leaflet-touch .leaflet-control-measure .leaflet-control-measure-toggle:hover {\r\n    background-size: 16px 16px\r\n}\r\n\r\n.leaflet-control-measure .startprompt h3 {\r\n    margin-bottom: 10px\r\n}\r\n\r\n.leaflet-control-measure .startprompt .tasks {\r\n    margin-top: 0;\r\n    padding-top: 0;\r\n    border-top: 0;\r\n    text-align: left\r\n}\r\n\r\n.leaflet-control-measure .leaflet-control-measure-interaction {\r\n    padding: 10px 12px\r\n}\r\n\r\n.leaflet-control-measure .results .group {\r\n    margin-top: 10px;\r\n    padding-top: 10px;\r\n    border-top: 1px dotted #eaeaea\r\n}\r\n\r\n.leaflet-control-measure .results .group:first-child {\r\n    margin-top: 0;\r\n    padding-top: 0;\r\n    border-top: 0\r\n}\r\n\r\n.leaflet-control-measure .results .heading {\r\n    margin-right: 5px;\r\n    color: #999\r\n}\r\n\r\n/* assets/start.png */\r\n.leaflet-control-measure a.start {\r\n    display: inline;\r\n    width: auto;\r\n    height: auto;\r\n    padding-left: 20px;\r\n    margin-right: 4px;\r\n    line-height: 1em;\r\n    border: 0;\r\n    text-align: left;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAAY1JREFUKJF9kL9PEwEcxd/3y+XaXrwKCZsx4uLQiQQRZHOUmYEU45mL1CCVpH+JwxEx6CB6HfixM7KQ8sM2TB2cHHRzMCTt2cbe+zrUSxsHP+PLey/v+xX8ZaXWKHgddxNAmcYSACjQNpW69jtv9vYe9QBAAKActu44TnpMwlXRyEQuhzW2IMAWgcSZ4OMPOw++yUqtUfC6TgvEl8QflI9eL/3CGJVK0+uB+4TencoV59TruJsk3MwcvLiaCZ635rLA7u79hIm7qqR/3bt+qQDKKhplzTROm6aNp+ufq1kojme7prpNsTWlsTTanKEuRKIn683DtVfnxeGxcqHUkuI/iBj/1RwF2gZbAHCWiST7KlL79G5+Z2TlQwBtNZW6AFuVStMDgHSAHxOwxY9j5jA89QGpQiSWIDjJpzm/qeBXJu5qHM92xyeE4an/W3MHgN2aLEzOCwA827i8PUj1WEnfVLcFcjGaIVUjfxJcrr9f/C5ZUxCc5M29sTF8nZaGqrUhEt/MF99G0b0+APwB15Gn8fy9beQAAAAASUVORK5CYII=');\r\n    background-repeat: no-repeat;\r\n    background-position: 0 50%;\r\n    background-size: 12px 12px;\r\n    color: #5e66cc;\r\n    text-decoration: none\r\n}\r\n\r\n.leaflet-control-measure a.start,\r\n.leaflet-control-measure a.start:hover {\r\n    background-color: transparent\r\n}\r\n\r\n/* assets/start_@2X.png */\r\n.leaflet-retina .leaflet-control-measure a.start {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAA41JREFUSImNlU9oVFcUxn/ne28UxKWIRKiYpRaqZpIUagm6aZfiQlLNRBzyT+nGNmiLe2nUtkLBJhnRxolRoVBc1GXqIoqZTEoW6sZN/VNqTXdWsJl553YxkzSkM5N8m/feved837mP891jNMCx44XmJFEnsA/3nQ6bAEzMG3pMYNIU3Rgb2f1bPQ6rtdjV82A7Fp8j+EFJalSEu7vJfkzKOjVxpeXpqgKZ3kImBIYlbagSlGS6G2Aa+APAjCag3d07JKWqUm/M1T92OX29rkB338xpsK8AHN5aCN/E5eji1at75muedGBus8oLJx1OSloPEEIYzOdav/6fQKa3kDHTNYDg4YlH0YHrI3seN/o9/wkV3rVEt81oroocyedaJ5YEunoebAc9lLQheHgS4tTe8eFdr9ZCvoijJ6a3eCm6Z0Yz7n8HaWd+NP1MAFI8JGmDw1uPogMrybPZ2SYINRtiEWOX2l8G6SD4AtJGgyEAO3a80Fwq8USSQghn87nWMyuTM30zA0Y4UEJdN0bTfzUS6u4pXED63N3dPWpWkqhTkty9FJeji/VT9VHkYe5IT/HDRgK2LlwAEkmKY+8UsA9Aprv1umVJQrY1Er909xa/rPfLxi61vwSmANzDfuG+E6Da52tBhHE201O880lfcVPNiBAKlYK0Q4v2p2qitcJkH0ce5jJ9xb01dn+vPH1zw2tgNUgWVo0xMQ9L9l87AndCKtmVH01P1djcWqV/FRt6DJW7ZU3ETtktnBnPpc9D7RN4oF0G4I9EYBLA3Tu6BuY2N+QOPHfzjvFc67l65NnsbJNkH1TibVKm6Ia7u6SUygsn65EH959tXbJ7PNd2v1ERpTgMAhGQmNlNA8j0zdwy7JC7/0NMeny47eHypKMnpreMXWr7s17Vi8gMFHaHMtOSUrhPXLvcdkQASVmnwN9IWm+Jbh89Mb1leWLFPI3Js9nZJnN+kpRyeJ3gpwEEMHGl5am5+gHMaPZSdK+r/9f3GhGurLwcJ/dB2wAM671++f0Xlfdl6O4tDmKcr3z5As53ti5cqNq/ZtWlOAwG90+XJlsIn13LtX67GFNjZM4cthBGkDZWlxJgqmL/RYeGrR5or3ZLBODw2rDe/GjLreV8NS+sTF/xHYMhdz+02tAHEtxvKcUXP3zf9nzlZsMhcjg7uy2OvdM97Je0A7zqE70Cf+TBJs3sZn40/awex78erYTTwi3/3gAAAABJRU5ErkJggg==');\r\n}\r\n\r\n.leaflet-control-measure a.start:hover {\r\n    opacity: .5;\r\n    text-decoration: none\r\n}\r\n\r\n/* assets/cancel.png */\r\n.leaflet-control-measure a.cancel {\r\n    display: inline;\r\n    width: auto;\r\n    height: auto;\r\n    padding-left: 20px;\r\n    margin-right: 4px;\r\n    line-height: 1em;\r\n    border: 0;\r\n    text-align: left;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAS9JREFUKJGFkDFOAlEURc8dRphJFNmBHYnQYbTHDnsa0BDBRq1YC4naIQbWYEloqKQyswIXQEgwDIn5z2IATUR95X/nvpz7xWqq7XEYztO3QM2wAoCkyLCBt5zf9XrlGEAAtebkwPfdM+iQLWMQpVKu8nh/8qZqexyG7zuT3+DvoVwme+QlGmtYTcMGG8h4MnOtlUpxFs9ufKD2BbjTULqMwZlhobhaoO5mL+q+YQUlVZB0HoMF0EKwwLpC9XVApoL3w9UwgOk00LYuvqQIKK2dEw3rBrmFhSR6wMXqXOQbNhAqJQ9utECJhiAGc7KRZ1oF1FejMQxcZu9FUPznW19zmeyx1+uV41TKVQyiv2DnPs46nfxyU6zRGAaW3r02UZepsHYG9feD7EOnk18CfAKwIX1qvqPBeQAAAABJRU5ErkJggg==');\r\n    background-repeat: no-repeat;\r\n    background-position: 0 50%;\r\n    background-size: 12px 12px;\r\n    color: #5e66cc;\r\n    text-decoration: none\r\n}\r\n\r\n.leaflet-control-measure a.cancel,\r\n.leaflet-control-measure a.cancel:hover {\r\n    background-color: transparent\r\n}\r\n\r\n/* assets/cancel_@2X.png */\r\n.leaflet-retina .leaflet-control-measure a.cancel {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAApxJREFUSImtlr1PWlEYxp/ncE1KYWy6Gh3FwUZiOtiYuqlbGwxRaKJRjI5tqon/gf4BpqIxERC1doaNxLaD8SNxUOdqOukoiLHc83YALdwPhLbP+J5zfs977n3OPZeoo7Hp/XbTVGEArwEEBHhWHpErgmcQ5Kg8m+vLL364MehUjEzstZHGIiBvSKp6TYiIBvHFLKnZ9Fr3+aMG0cn9KKg+EXhaD+xgVaDm1PpqcKO6WtPdu9jBHKkSzcMBgD5RSEVjhx9qqtWdkyrRPNguAUaT8WD6wSAysddGZZz8XedODpIXMpCMBy8UAChlLNjgInmIHgTwvQ5qtzxHCjVV0k9gAQDU2PR+u4i8ta4kVSix0pMtGk8GAPnmBNc3xlBipScLkZB9EzI8Mn7UqkxThZ2iKNDzoZkT/85SZ75oeActJrv6xhhKpboKoZkTP6jm7Q1SGYYOK5QPkYP4ylsqZiKRY9/OUmde37QMiMhXK9xbus0C6HUiCNivAAScDcom9P7KRCLHvlSqqyDFlsFG4QBAoIPR2OEdgRZ3E6C6awBoBF7Zw13dz8D/kALk6pE5Nc/8z4t3TVeVeKkInjUK95Zus95SMVMnXRbJqYIg1ygcQG+ddNmkBTlF5dkUEW031wvuaalNF1T51FpkktwiAERjB9sEhy0OBYiEKofILS27Qlmk4DNAn2UsnYgHRw0AMEtq1jD0UO0k+kBmXMD36qOwz7Z54Frr0hxQuQ/Sa93n1Jx6BNaEOLmx+vLngwEArK8GNyD4+M9skffJePf2g5V1PBo7HKHIMkh/U1zgGuBkNRywXJkAkIwH00IGAGw5pssuE0Da49EBKxxw+au418j4Uath6LCA/QQ6AHleWXYJyKkW5EhuJePBCzfGbyl+TiY9AObiAAAAAElFTkSuQmCC');\r\n}\r\n\r\n.leaflet-control-measure a.cancel:hover {\r\n    opacity: .5;\r\n    text-decoration: none\r\n}\r\n\r\n/* assets/check.png */\r\n.leaflet-control-measure a.finish {\r\n    display: inline;\r\n    width: auto;\r\n    height: auto;\r\n    padding-left: 20px;\r\n    margin-right: 4px;\r\n    line-height: 1em;\r\n    border: 0;\r\n    text-align: left;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAASVJREFUKJF1kDFLAgEYhp/37tQ7KPMftAnZZtjSkg2B7S5KHLRVk3O/IQiEakzQra2h0SannOR+QWuLYKF03teQwkHeO3483/e+7ydWanZGQTDLXwMtwyoAkiLDBs5idt/r1ecAAmhdjHc9L3kF7bFBBpHrJo2nh8MPNTujIPjKjbPg9FKpUDxw/mJkw2Y8G3wL9qfz6ZUDtLLP2l0gQiACMNF21gVX+kzDvnQzx14ENQCZKk7K+s39cSoGkzQMOkmbepIioCpxHOeW57l4ceR5/nITDBZ5hg2EqgBCt7FXyMXY6X8YQH2F4dBPCtvvgv3M8oDBpFQo1pxerz533aRhq09kwUkSn3W75YXWwzAc+pbfujTRlqmyzgzq7/jFx263vAD4BStdctyYQ7zEAAAAAElFTkSuQmCC');\r\n    background-repeat: no-repeat;\r\n    background-position: 0 50%;\r\n    background-size: 12px 12px;\r\n    color: #5e66cc;\r\n    text-decoration: none\r\n}\r\n\r\n.leaflet-control-measure a.finish,\r\n.leaflet-control-measure a.finish:hover {\r\n    background-color: transparent\r\n}\r\n\r\n/* assets/check_@2X.png */\r\n.leaflet-retina .leaflet-control-measure a.finish {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAlZJREFUSImllr9PU1EYhp/3tJMyGqIuBhYNnQyXhMRJNlcHg0AxIC3pqhFi4iCLCf4FtFaUFgok/AMmBldSqpOwuAhhghFx6r2fAwX641Jy6zu+57vP+30n5+Rc0UYTmXKv77th4CGQMLhxumJHQrsYm3Kx1aXs/d+XMRRmjk1t9Ujx92CPJbl2TZhZgNjwq26mtNi/d2VAMlVOIrcguNYOHBJ1okDTS3lvpd5t6G48vT0ruUJ0OICum2M5ma68bHDrO5dcITq4VQajxZxXOg8Ym9rqkYv/7KzzsAT7Y1KimPP2HYBz8fn/gRv8bTCkLsE8gCYy5d5qVb+uOi1ttOQH1Tcxxb8i7l4MYYHvu17n+264c7h97rnVP7mSHzxAZBqHkIvHg2HH6SXqEO49n5tT8CxduWdGqaUCDTkgERlt9qkeHhjfJG421wn63MX1b8F8waiGwXtve1NXwWvV3aF7b5At5LxHOHtaHxINfioHdtRq6gfICtmBjbOQTuCgQye02zpBsDCerkwB1EIeRIcD2I7GU5XXiHchixaI1HJ24OOZEw0Ogdmsk4utmlkQMp6c8SGZKk92Agd8SWsCSKa314WehNeZmektkIkABygVct6oA/CrbgbsJLxOkpiLAjc49oPqLNTeg9Ji/54CTUfo7goptZIfPDgPAFjKeysYr/6bbfaimOtfP49qXk+mKyMyyyJ1ReLCMShVD4emJxOgmPNKJiWAtfDT1SIfKMViQaIZDpf8VZxpZPL7nXg8GDY0JOgD6659dgi2ExibktaKOW//MsY/pXkXxnBJQFMAAAAASUVORK5CYII=');\r\n}\r\n\r\n.leaflet-control-measure a.finish:hover {\r\n    opacity: .5;\r\n    text-decoration: none\r\n}\r\n\r\n/* assets/focus.png */\r\n.leaflet-measure-resultpopup a.zoomto {\r\n    display: inline;\r\n    width: auto;\r\n    height: auto;\r\n    padding-left: 20px;\r\n    margin-right: 4px;\r\n    line-height: 1em;\r\n    border: 0;\r\n    text-align: left;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAOhJREFUKJGVkTFug0AQRd+sgBOkyT1MvxVdipQpbDcBrsExAq4iipQWpbvt1xeJlBNgsZPCYK1sJ1GmfX//PM3CP0cAXqrjQwqVqmbG4N7b3AFsa29DwIrIeILuo1t9GYAUKqD4pbiYMyQAqpoBrt/lTZyaN7l16RsguzwwBreENq/HZ0TfEFEVrfs2H2Iu17s3pf/E8CSTmCDs+93qMebm9gyiMomZJNyyRWlbe7s4q2itInvBgFJe8wQgBOxc4Po2H4Ahbo15craQESjWpW9++AeLcrgonaBLzw3ZPW+UQxrG9i77a74B+z5bQloZOFAAAAAASUVORK5CYII=');\r\n    background-repeat: no-repeat;\r\n    background-position: 0 50%;\r\n    background-size: 12px 12px;\r\n    color: #5e66cc;\r\n    text-decoration: none\r\n}\r\n\r\n.leaflet-measure-resultpopup a.zoomto,\r\n.leaflet-measure-resultpopup a.zoomto:hover {\r\n    background-color: transparent\r\n}\r\n\r\n/* assets/focus_@2X.png */\r\n.leaflet-retina .leaflet-measure-resultpopup a.zoomto {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAXBJREFUSIntlb8uBFEUxn/n7hAV1XoIpazYll5ETbays56AZ+AJGBJBoRPUotVsRCmeACsRiUQx636KRWbHnzvIavi6c/J95zvnzJ174R8BWDaozTdnMK1iNpzNbycV4x3U4qaysVALo76zNnbwknPddm+Lf61bK5snyeaibkan+Ecd55Hn1eKm8g12T9AD9NwgClNgtnE64uRXgAlDQhyb2eJWUjkPaYO7nm2cjpS8P8EYzOYFdw6qIZPgipz8CsYg0l4K5VLqhhEHBkMeloP6EAGYAEjNGrtJ5WZzc7TlS1EMYNLkjw0MCWAgda/rbKcPhY4xFPnI4hhj6jHy63MLZ3E7fbB+F6133O0oJA9PYLYouMOYdr591V/qu8RsCulW/nHpSwa1uKn8/bKVVM4dVAWHSPdI98C+5Ks7G+MXIX2h/+D5KE4X4X46QS/wu1eFUMuwcn6PRd+DZ1xlg9x7QB3p+nu9dop7rP4D/V/EE6UhikMKpx/oAAAAAElFTkSuQmCC');\r\n}\r\n\r\n.leaflet-measure-resultpopup a.zoomto:hover {\r\n    opacity: .5;\r\n    text-decoration: none\r\n}\r\n\r\n/* assets/trash.png */\r\n.leaflet-measure-resultpopup a.deletemarkup {\r\n    display: inline;\r\n    width: auto;\r\n    height: auto;\r\n    padding-left: 20px;\r\n    margin-right: 4px;\r\n    line-height: 1em;\r\n    border: 0;\r\n    text-align: left;\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAMCAYAAAC0qUeeAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAALlJREFUKJFjZEACcWmn5zMwMCbA+P///ZuzeI5ZKozPaF+/n4WBgYFB7gmfKiPj30PfeP/Irem3+h5SeIyT4yvLQxZGFuv7Eh/vMzAwMDDGpJz6wcTExM5AEPz7BbX+zH98ymDyTMiCsamnq7HRMICimJGRsQUbjVUxIUAvxf8ZqrDSSCoY49JO/UtLO8OFzbSkpCO8cSlnfjMwMDCwMDAw/mdgOD3nBwPDp7i0MxiK/0BsmMbAwMAAACl8PxDSJvyvAAAAAElFTkSuQmCC');\r\n    background-repeat: no-repeat;\r\n    background-position: 0 50%;\r\n    background-size: 12px 12px;\r\n    color: #5e66cc;\r\n    text-decoration: none\r\n}\r\n\r\n.leaflet-measure-resultpopup a.deletemarkup,\r\n.leaflet-measure-resultpopup a.deletemarkup:hover {\r\n    background-color: transparent\r\n}\r\n\r\n/* assets/trash_@2X.png */\r\n.leaflet-retina .leaflet-measure-resultpopup a.deletemarkup {\r\n    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAYCAYAAAD+vg1LAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEwAACxMBAJqcGAAAAW5JREFUSIntlbtKA2EQhc8/axIVrUQFBRsRRLCL+gIRQeuAxbpNLq2laGklpLYxVkkh2lip4AsIZkmZRiy0sPCCoEYwlxmLJLLZi+wmYpXTnRnmm/mHYVfBQ+uJq/EwhfJQHANItWdZAFxWQfrRQfTZrZ68wGEtlIHCshMKNGK0EhLsedW7FDWn1bR7ACGImsllF26teSNVmIaSG2ZUVEQm8/tLLw5wPH6iPc6NtjWYehjaVkrtQnCey0bX3JobKfMMCqsQ7NxNvGesubHSkygjaX6CMOD1pM7EZRJCBUD9L7ECqv0YI22KkTalU5i93vMqutX/g/XkdVlPm29+vV19nh2JBoN43xN3qx64B3bK847B/CFEdd/eLzh3uDgcxNvVXIVYPvTi+lf5Xc4ay465DAAbieJsUKyRKM43EPzaijVXoYSlcEoKutKkZKTNoBM3MXRsAwMRrm5+aeERMMeIKNC1MDMrogvur221Yt/I6IasMWr/dwAAAABJRU5ErkJggg==');\r\n}\r\n\r\n.leaflet-measure-resultpopup a.deletemarkup:hover {\r\n    opacity: .5;\r\n    text-decoration: none\r\n}";
    if (typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.setAttribute('data-react-leaflet-measure', '');
      style.textContent = css;
      document.head.appendChild(style);
    }

    const MeasureControl = ({ onMeasureStart, onMeasureFinish, ...options }) => {
      const controlRef = react.useRef();
      const map = reactLeaflet.useMapEvents({
        measurestart: (e) => {
          if (typeof onMeasureStart === "function") {
            onMeasureStart(e);
          }
        },
        measurefinish: (e) => {
          if (typeof onMeasureFinish === "function") {
            onMeasureFinish(e);
          }
        }
      });
      react.useEffect(() => {
        const control = L$1.control.measure(options);
        controlRef.current = control;
        control.addTo(map);
        return () => {
          control.remove();
        };
      }, [map, onMeasureStart, onMeasureFinish, JSON.stringify(options)]);
      return null;
    };

    return MeasureControl;

}));
//# sourceMappingURL=react-leaflet-measure.js.map
