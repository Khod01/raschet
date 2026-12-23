"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/dxf-parser/dist/dxf-parser.js
var require_dxf_parser = __commonJS({
  "node_modules/dxf-parser/dist/dxf-parser.js"(exports2, module2) {
    !(function(e, a) {
      "object" == typeof exports2 && "object" == typeof module2 ? module2.exports = a() : "function" == typeof define && define.amd ? define([], a) : "object" == typeof exports2 ? exports2.DxfParser = a() : e.DxfParser = a();
    })("undefined" != typeof self ? self : exports2, (function() {
      return (() => {
        var e = { 43: function(e2, a2, t2) {
          var r2, n;
          !(function(s, o) {
            "use strict";
            void 0 === (n = "function" == typeof (r2 = function() {
              var e3 = function() {
              }, a3 = "undefined", t3 = typeof window !== a3 && typeof window.navigator !== a3 && /Trident\/|MSIE /.test(window.navigator.userAgent), r3 = ["trace", "debug", "info", "warn", "error"];
              function n2(e4, a4) {
                var t4 = e4[a4];
                if ("function" == typeof t4.bind) return t4.bind(e4);
                try {
                  return Function.prototype.bind.call(t4, e4);
                } catch (a5) {
                  return function() {
                    return Function.prototype.apply.apply(t4, [e4, arguments]);
                  };
                }
              }
              function s2() {
                console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
              }
              function o2(r4) {
                return "debug" === r4 && (r4 = "log"), typeof console !== a3 && ("trace" === r4 && t3 ? s2 : void 0 !== console[r4] ? n2(console, r4) : void 0 !== console.log ? n2(console, "log") : e3);
              }
              function c(a4, t4) {
                for (var n3 = 0; n3 < r3.length; n3++) {
                  var s3 = r3[n3];
                  this[s3] = n3 < a4 ? e3 : this.methodFactory(s3, a4, t4);
                }
                this.log = this.debug;
              }
              function l(e4, t4, r4) {
                return function() {
                  typeof console !== a3 && (c.call(this, t4, r4), this[e4].apply(this, arguments));
                };
              }
              function i(e4, a4, t4) {
                return o2(e4) || l.apply(this, arguments);
              }
              function u(e4, t4, n3) {
                var s3, o3 = this, l2 = "loglevel";
                function u2() {
                  var e5;
                  if (typeof window !== a3 && l2) {
                    try {
                      e5 = window.localStorage[l2];
                    } catch (e6) {
                    }
                    if (typeof e5 === a3) try {
                      var t5 = window.document.cookie, r4 = t5.indexOf(encodeURIComponent(l2) + "=");
                      -1 !== r4 && (e5 = /^([^;]+)/.exec(t5.slice(r4))[1]);
                    } catch (e6) {
                    }
                    return void 0 === o3.levels[e5] && (e5 = void 0), e5;
                  }
                }
                "string" == typeof e4 ? l2 += ":" + e4 : "symbol" == typeof e4 && (l2 = void 0), o3.name = e4, o3.levels = { TRACE: 0, DEBUG: 1, INFO: 2, WARN: 3, ERROR: 4, SILENT: 5 }, o3.methodFactory = n3 || i, o3.getLevel = function() {
                  return s3;
                }, o3.setLevel = function(t5, n4) {
                  if ("string" == typeof t5 && void 0 !== o3.levels[t5.toUpperCase()] && (t5 = o3.levels[t5.toUpperCase()]), !("number" == typeof t5 && t5 >= 0 && t5 <= o3.levels.SILENT)) throw "log.setLevel() called with invalid level: " + t5;
                  if (s3 = t5, false !== n4 && (function(e5) {
                    var t6 = (r3[e5] || "silent").toUpperCase();
                    if (typeof window !== a3 && l2) {
                      try {
                        return void (window.localStorage[l2] = t6);
                      } catch (e6) {
                      }
                      try {
                        window.document.cookie = encodeURIComponent(l2) + "=" + t6 + ";";
                      } catch (e6) {
                      }
                    }
                  })(t5), c.call(o3, t5, e4), typeof console === a3 && t5 < o3.levels.SILENT) return "No console available for logging";
                }, o3.setDefaultLevel = function(e5) {
                  u2() || o3.setLevel(e5, false);
                }, o3.enableAll = function(e5) {
                  o3.setLevel(o3.levels.TRACE, e5);
                }, o3.disableAll = function(e5) {
                  o3.setLevel(o3.levels.SILENT, e5);
                };
                var d2 = u2();
                null == d2 && (d2 = null == t4 ? "WARN" : t4), o3.setLevel(d2, false);
              }
              var d = new u(), v = {};
              d.getLogger = function(e4) {
                if ("symbol" != typeof e4 && "string" != typeof e4 || "" === e4) throw new TypeError("You must supply a name when creating a logger.");
                var a4 = v[e4];
                return a4 || (a4 = v[e4] = new u(e4, d.getLevel(), d.methodFactory)), a4;
              };
              var b = typeof window !== a3 ? window.log : void 0;
              return d.noConflict = function() {
                return typeof window !== a3 && window.log === d && (window.log = b), d;
              }, d.getLoggers = function() {
                return v;
              }, d.default = d, d;
            }) ? r2.call(a2, t2, a2, e2) : r2) || (e2.exports = n);
          })();
        } }, a = {};
        function t(r2) {
          var n = a[r2];
          if (void 0 !== n) return n.exports;
          var s = a[r2] = { exports: {} };
          return e[r2].call(s.exports, s, s.exports, t), s.exports;
        }
        t.n = (e2) => {
          var a2 = e2 && e2.__esModule ? () => e2.default : () => e2;
          return t.d(a2, { a: a2 }), a2;
        }, t.d = (e2, a2) => {
          for (var r2 in a2) t.o(a2, r2) && !t.o(e2, r2) && Object.defineProperty(e2, r2, { enumerable: true, get: a2[r2] });
        }, t.o = (e2, a2) => Object.prototype.hasOwnProperty.call(e2, a2);
        var r = {};
        return (() => {
          "use strict";
          t.d(r, { DxfParser: () => T });
          class e2 {
            constructor(e3) {
              this._pointer = 0, this._eof = false, this._data = e3;
            }
            next() {
              if (!this.hasNext()) throw this._eof ? new Error("Cannot call 'next' after EOF group has been read") : new Error("Unexpected end of input: EOF group not read before end of file. Ended on code " + this._data[this._pointer]);
              const e3 = { code: parseInt(this._data[this._pointer]) };
              return this._pointer++, e3.value = a2(e3.code, this._data[this._pointer].trim()), this._pointer++, 0 === e3.code && "EOF" === e3.value && (this._eof = true), this.lastReadGroup = e3, e3;
            }
            peek() {
              if (!this.hasNext()) throw this._eof ? new Error("Cannot call 'next' after EOF group has been read") : new Error("Unexpected end of input: EOF group not read before end of file. Ended on code " + this._data[this._pointer]);
              const e3 = { code: parseInt(this._data[this._pointer]) };
              return e3.value = a2(e3.code, this._data[this._pointer + 1].trim()), e3;
            }
            rewind(e3 = 1) {
              this._pointer = this._pointer - 2 * e3;
            }
            hasNext() {
              return !(this._eof || this._pointer > this._data.length - 2);
            }
            isEOF() {
              return this._eof;
            }
          }
          function a2(e3, a3) {
            return e3 <= 9 ? a3 : e3 >= 10 && e3 <= 59 ? parseFloat(a3) : e3 >= 60 && e3 <= 99 ? parseInt(a3) : e3 >= 100 && e3 <= 109 ? a3 : e3 >= 110 && e3 <= 149 ? parseFloat(a3) : e3 >= 160 && e3 <= 179 ? parseInt(a3) : e3 >= 210 && e3 <= 239 ? parseFloat(a3) : e3 >= 270 && e3 <= 289 ? parseInt(a3) : e3 >= 290 && e3 <= 299 ? (function(e4) {
              if ("0" === e4) return false;
              if ("1" === e4) return true;
              throw TypeError("String '" + e4 + "' cannot be cast to Boolean type");
            })(a3) : e3 >= 300 && e3 <= 369 ? a3 : e3 >= 370 && e3 <= 389 ? parseInt(a3) : e3 >= 390 && e3 <= 399 ? a3 : e3 >= 400 && e3 <= 409 ? parseInt(a3) : e3 >= 410 && e3 <= 419 ? a3 : e3 >= 420 && e3 <= 429 ? parseInt(a3) : e3 >= 430 && e3 <= 439 ? a3 : e3 >= 440 && e3 <= 459 ? parseInt(a3) : e3 >= 460 && e3 <= 469 ? parseFloat(a3) : e3 >= 470 && e3 <= 481 || 999 === e3 || e3 >= 1e3 && e3 <= 1009 ? a3 : e3 >= 1010 && e3 <= 1059 ? parseFloat(a3) : e3 >= 1060 && e3 <= 1071 ? parseInt(a3) : (console.log("WARNING: Group code does not have a defined type: %j", { code: e3, value: a3 }), a3);
          }
          const n = [0, 16711680, 16776960, 65280, 65535, 255, 16711935, 16777215, 8421504, 12632256, 16711680, 16744319, 13369344, 13395558, 10027008, 10046540, 8323072, 8339263, 4980736, 4990502, 16727808, 16752511, 13382400, 13401958, 10036736, 10051404, 8331008, 8343359, 4985600, 4992806, 16744192, 16760703, 13395456, 13408614, 10046464, 10056268, 8339200, 8347455, 4990464, 4995366, 16760576, 16768895, 13408512, 13415014, 10056192, 10061132, 8347392, 8351551, 4995328, 4997670, 16776960, 16777087, 13421568, 13421670, 10000384, 10000460, 8355584, 8355647, 5000192, 5000230, 12582656, 14679935, 10079232, 11717734, 7510016, 8755276, 6258432, 7307071, 3755008, 4344870, 8388352, 12582783, 6736896, 10079334, 5019648, 7510092, 4161280, 6258495, 2509824, 3755046, 4194048, 10485631, 3394560, 8375398, 2529280, 6264908, 2064128, 5209919, 1264640, 3099686, 65280, 8388479, 52224, 6736998, 38912, 5019724, 32512, 4161343, 19456, 2509862, 65343, 8388511, 52275, 6737023, 38950, 5019743, 32543, 4161359, 19475, 2509871, 65407, 8388543, 52326, 6737049, 38988, 5019762, 32575, 4161375, 19494, 2509881, 65471, 8388575, 52377, 6737074, 39026, 5019781, 32607, 4161391, 19513, 2509890, 65535, 8388607, 52428, 6737100, 39064, 5019800, 32639, 4161407, 19532, 2509900, 49151, 8380415, 39372, 6730444, 29336, 5014936, 24447, 4157311, 14668, 2507340, 32767, 8372223, 26316, 6724044, 19608, 5010072, 16255, 4153215, 9804, 2505036, 16383, 8364031, 13260, 6717388, 9880, 5005208, 8063, 4149119, 4940, 2502476, 255, 8355839, 204, 6710988, 152, 5000344, 127, 4145023, 76, 2500172, 4129023, 10452991, 3342540, 8349388, 2490520, 6245528, 2031743, 5193599, 1245260, 3089996, 8323327, 12550143, 6684876, 10053324, 4980888, 7490712, 4128895, 6242175, 2490444, 3745356, 12517631, 14647295, 10027212, 11691724, 7471256, 8735896, 6226047, 7290751, 3735628, 4335180, 16711935, 16744447, 13369548, 13395660, 9961624, 9981080, 8323199, 8339327, 4980812, 4990540, 16711871, 16744415, 13369497, 13395634, 9961586, 9981061, 8323167, 8339311, 4980793, 4990530, 16711807, 16744383, 13369446, 13395609, 9961548, 9981042, 8323135, 8339295, 4980774, 4990521, 16711743, 16744351, 13369395, 13395583, 9961510, 9981023, 8323103, 8339279, 4980755, 4990511, 3355443, 5987163, 8684676, 11382189, 14079702, 16777215];
          function s(e3) {
            const a3 = {};
            e3.rewind();
            let t2 = e3.next(), r2 = t2.code;
            if (a3.x = t2.value, r2 += 10, t2 = e3.next(), t2.code != r2) throw new Error("Expected code for point value to be " + r2 + " but got " + t2.code + ".");
            return a3.y = t2.value, r2 += 10, t2 = e3.next(), t2.code != r2 ? (e3.rewind(), a3) : (a3.z = t2.value, a3);
          }
          function o(e3, a3, t2) {
            switch (a3.code) {
              case 0:
                e3.type = a3.value;
                break;
              case 5:
                e3.handle = a3.value;
                break;
              case 6:
                e3.lineType = a3.value;
                break;
              case 8:
                e3.layer = a3.value;
                break;
              case 48:
                e3.lineTypeScale = a3.value;
                break;
              case 60:
                e3.visible = 0 === a3.value;
                break;
              case 62:
                e3.colorIndex = a3.value, e3.color = (r2 = Math.abs(a3.value), n[r2]);
                break;
              case 67:
                e3.inPaperSpace = 0 !== a3.value;
                break;
              case 100:
                break;
              case 101:
                for (; 0 != a3.code; ) a3 = t2.next();
                t2.rewind();
                break;
              case 330:
                e3.ownerHandle = a3.value;
                break;
              case 347:
                e3.materialObjectHandle = a3.value;
                break;
              case 370:
                e3.lineweight = a3.value;
                break;
              case 420:
                e3.color = a3.value;
                break;
              case 1e3:
                e3.extendedData = e3.extendedData || {}, e3.extendedData.customStrings = e3.extendedData.customStrings || [], e3.extendedData.customStrings.push(a3.value);
                break;
              case 1001:
                e3.extendedData = e3.extendedData || {}, e3.extendedData.applicationName = a3.value;
                break;
              default:
                return false;
            }
            var r2;
            return true;
          }
          class c {
            constructor() {
              this.ForEntityName = "3DFACE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 70:
                    t2.shape = 1 == (1 & a3.value), t2.hasContinuousLinetypePattern = 128 == (128 & a3.value);
                    break;
                  case 10:
                    t2.vertices = l(e3, a3), a3 = e3.lastReadGroup;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          function l(e3, a3) {
            var t2 = [], r2 = false, n2 = false;
            for (let o2 = 0; o2 <= 4; o2++) {
              for (var s2 = {}; !e3.isEOF() && 0 !== a3.code && !n2; ) {
                switch (a3.code) {
                  case 10:
                  case 11:
                  case 12:
                  case 13:
                    if (r2) {
                      n2 = true;
                      continue;
                    }
                    s2.x = a3.value, r2 = true;
                    break;
                  case 20:
                  case 21:
                  case 22:
                  case 23:
                    s2.y = a3.value;
                    break;
                  case 30:
                  case 31:
                  case 32:
                  case 33:
                    s2.z = a3.value;
                    break;
                  default:
                    return t2;
                }
                a3 = e3.next();
              }
              t2.push(s2), r2 = false, n2 = false;
            }
            return e3.rewind(), t2;
          }
          class i {
            constructor() {
              this.ForEntityName = "ARC";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 40:
                    t2.radius = a3.value;
                    break;
                  case 50:
                    t2.startAngle = Math.PI / 180 * a3.value;
                    break;
                  case 51:
                    t2.endAngle = Math.PI / 180 * a3.value, t2.angleLength = t2.endAngle - t2.startAngle;
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class u {
            constructor() {
              this.ForEntityName = "ATTDEF";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value, scale: 1, textStyle: "STANDARD" };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 2:
                    t2.tag = a3.value;
                    break;
                  case 3:
                    t2.prompt = a3.value;
                    break;
                  case 7:
                    t2.textStyle = a3.value;
                    break;
                  case 10:
                    t2.startPoint = s(e3);
                    break;
                  case 11:
                    t2.endPoint = s(e3);
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 40:
                    t2.textHeight = a3.value;
                    break;
                  case 41:
                    t2.scale = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 51:
                    t2.obliqueAngle = a3.value;
                    break;
                  case 70:
                    t2.invisible = !!(1 & a3.value), t2.constant = !!(2 & a3.value), t2.verificationRequired = !!(4 & a3.value), t2.preset = !!(8 & a3.value);
                    break;
                  case 71:
                    t2.backwards = !!(2 & a3.value), t2.mirrored = !!(4 & a3.value);
                    break;
                  case 72:
                    t2.horizontalJustification = a3.value;
                    break;
                  case 73:
                    t2.fieldLength = a3.value;
                    break;
                  case 74:
                    t2.verticalJustification = a3.value;
                    break;
                  case 100:
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class d {
            constructor() {
              this.ForEntityName = "CIRCLE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 40:
                    t2.radius = a3.value;
                    break;
                  case 50:
                    t2.startAngle = Math.PI / 180 * a3.value;
                    break;
                  case 51:
                    const r2 = Math.PI / 180 * a3.value;
                    r2 < t2.startAngle ? t2.angleLength = r2 + 2 * Math.PI - t2.startAngle : t2.angleLength = r2 - t2.startAngle, t2.endAngle = r2;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class v {
            constructor() {
              this.ForEntityName = "DIMENSION";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 2:
                    t2.block = a3.value;
                    break;
                  case 10:
                    t2.anchorPoint = s(e3);
                    break;
                  case 11:
                    t2.middleOfText = s(e3);
                    break;
                  case 12:
                    t2.insertionPoint = s(e3);
                    break;
                  case 13:
                    t2.linearOrAngularPoint1 = s(e3);
                    break;
                  case 14:
                    t2.linearOrAngularPoint2 = s(e3);
                    break;
                  case 15:
                    t2.diameterOrRadiusPoint = s(e3);
                    break;
                  case 16:
                    t2.arcPoint = s(e3);
                    break;
                  case 70:
                    t2.dimensionType = a3.value;
                    break;
                  case 71:
                    t2.attachmentPoint = a3.value;
                    break;
                  case 42:
                    t2.actualMeasurement = a3.value;
                    break;
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 50:
                    t2.angle = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class b {
            constructor() {
              this.ForEntityName = "ELLIPSE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 11:
                    t2.majorAxisEndPoint = s(e3);
                    break;
                  case 40:
                    t2.axisRatio = a3.value;
                    break;
                  case 41:
                    t2.startAngle = a3.value;
                    break;
                  case 42:
                    t2.endAngle = a3.value;
                    break;
                  case 2:
                    t2.name = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class p {
            constructor() {
              this.ForEntityName = "INSERT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 2:
                    t2.name = a3.value;
                    break;
                  case 41:
                    t2.xScale = a3.value;
                    break;
                  case 42:
                    t2.yScale = a3.value;
                    break;
                  case 43:
                    t2.zScale = a3.value;
                    break;
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 70:
                    t2.columnCount = a3.value;
                    break;
                  case 71:
                    t2.rowCount = a3.value;
                    break;
                  case 44:
                    t2.columnSpacing = a3.value;
                    break;
                  case 45:
                    t2.rowSpacing = a3.value;
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class f {
            constructor() {
              this.ForEntityName = "LINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.vertices.unshift(s(e3));
                    break;
                  case 11:
                    t2.vertices.push(s(e3));
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  case 100:
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class k {
            constructor() {
              this.ForEntityName = "LWPOLYLINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              let r2 = 0;
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 38:
                    t2.elevation = a3.value;
                    break;
                  case 39:
                    t2.depth = a3.value;
                    break;
                  case 70:
                    t2.shape = 1 == (1 & a3.value), t2.hasContinuousLinetypePattern = 128 == (128 & a3.value);
                    break;
                  case 90:
                    r2 = a3.value;
                    break;
                  case 10:
                    t2.vertices = x(r2, e3);
                    break;
                  case 43:
                    0 !== a3.value && (t2.width = a3.value);
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          function x(e3, a3) {
            if (!e3 || e3 <= 0) throw Error("n must be greater than 0 verticies");
            const t2 = [];
            let r2 = false, n2 = false, s2 = a3.lastReadGroup;
            for (let o2 = 0; o2 < e3; o2++) {
              const e4 = {};
              for (; !a3.isEOF() && 0 !== s2.code && !n2; ) {
                switch (s2.code) {
                  case 10:
                    if (r2) {
                      n2 = true;
                      continue;
                    }
                    e4.x = s2.value, r2 = true;
                    break;
                  case 20:
                    e4.y = s2.value;
                    break;
                  case 30:
                    e4.z = s2.value;
                    break;
                  case 40:
                    e4.startWidth = s2.value;
                    break;
                  case 41:
                    e4.endWidth = s2.value;
                    break;
                  case 42:
                    0 != s2.value && (e4.bulge = s2.value);
                    break;
                  default:
                    return a3.rewind(), r2 && t2.push(e4), a3.rewind(), t2;
                }
                s2 = a3.next();
              }
              t2.push(e4), r2 = false, n2 = false;
            }
            return a3.rewind(), t2;
          }
          class h {
            constructor() {
              this.ForEntityName = "MTEXT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 3:
                  case 1:
                    t2.text ? t2.text += a3.value : t2.text = a3.value;
                    break;
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 11:
                    t2.directionVector = s(e3);
                    break;
                  case 40:
                    t2.height = a3.value;
                    break;
                  case 41:
                    t2.width = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 71:
                    t2.attachmentPoint = a3.value;
                    break;
                  case 72:
                    t2.drawingDirection = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class y {
            constructor() {
              this.ForEntityName = "POINT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  case 100:
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class g {
            constructor() {
              this.ForEntityName = "VERTEX";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.x = a3.value;
                    break;
                  case 20:
                    t2.y = a3.value;
                    break;
                  case 30:
                    t2.z = a3.value;
                    break;
                  case 40:
                  case 41:
                    break;
                  case 42:
                    0 != a3.value && (t2.bulge = a3.value);
                    break;
                  case 70:
                    t2.curveFittingVertex = 0 != (1 & a3.value), t2.curveFitTangent = 0 != (2 & a3.value), t2.splineVertex = 0 != (8 & a3.value), t2.splineControlPoint = 0 != (16 & a3.value), t2.threeDPolylineVertex = 0 != (32 & a3.value), t2.threeDPolylineMesh = 0 != (64 & a3.value), t2.polyfaceMeshVertex = 0 != (128 & a3.value);
                    break;
                  case 50:
                    break;
                  case 71:
                    t2.faceA = a3.value;
                    break;
                  case 72:
                    t2.faceB = a3.value;
                    break;
                  case 73:
                    t2.faceC = a3.value;
                    break;
                  case 74:
                    t2.faceD = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class E {
            constructor() {
              this.ForEntityName = "POLYLINE";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                  case 20:
                  case 30:
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 40:
                  case 41:
                    break;
                  case 70:
                    t2.shape = 0 != (1 & a3.value), t2.includesCurveFitVertices = 0 != (2 & a3.value), t2.includesSplineFitVertices = 0 != (4 & a3.value), t2.is3dPolyline = 0 != (8 & a3.value), t2.is3dPolygonMesh = 0 != (16 & a3.value), t2.is3dPolygonMeshClosed = 0 != (32 & a3.value), t2.isPolyfaceMesh = 0 != (64 & a3.value), t2.hasContinuousLinetypePattern = 0 != (128 & a3.value);
                    break;
                  case 71:
                  case 72:
                  case 73:
                  case 74:
                  case 75:
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2.vertices = (function(e4, a4) {
                const t3 = new g(), r2 = [];
                for (; !e4.isEOF(); ) if (0 === a4.code) {
                  if ("VERTEX" === a4.value) r2.push(t3.parseEntity(e4, a4)), a4 = e4.lastReadGroup;
                  else if ("SEQEND" === a4.value) {
                    w(e4, a4);
                    break;
                  }
                }
                return r2;
              })(e3, a3), t2;
            }
          }
          function w(e3, a3) {
            const t2 = { type: a3.value };
            for (a3 = e3.next(); !e3.isEOF() && 0 != a3.code; ) o(t2, a3, e3), a3 = e3.next();
            return t2;
          }
          class m {
            constructor() {
              this.ForEntityName = "SOLID";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, points: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.points[0] = s(e3);
                    break;
                  case 11:
                    t2.points[1] = s(e3);
                    break;
                  case 12:
                    t2.points[2] = s(e3);
                    break;
                  case 13:
                    t2.points[3] = s(e3);
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class F {
            constructor() {
              this.ForEntityName = "SPLINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.controlPoints || (t2.controlPoints = []), t2.controlPoints.push(s(e3));
                    break;
                  case 11:
                    t2.fitPoints || (t2.fitPoints = []), t2.fitPoints.push(s(e3));
                    break;
                  case 12:
                    t2.startTangent = s(e3);
                    break;
                  case 13:
                    t2.endTangent = s(e3);
                    break;
                  case 40:
                    t2.knotValues || (t2.knotValues = []), t2.knotValues.push(a3.value);
                    break;
                  case 70:
                    0 != (1 & a3.value) && (t2.closed = true), 0 != (2 & a3.value) && (t2.periodic = true), 0 != (4 & a3.value) && (t2.rational = true), 0 != (8 & a3.value) && (t2.planar = true), 0 != (16 & a3.value) && (t2.planar = true, t2.linear = true);
                    break;
                  case 71:
                    t2.degreeOfSplineCurve = a3.value;
                    break;
                  case 72:
                    t2.numberOfKnots = a3.value;
                    break;
                  case 73:
                    t2.numberOfControlPoints = a3.value;
                    break;
                  case 74:
                    t2.numberOfFitPoints = a3.value;
                    break;
                  case 210:
                    t2.normalVector = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class P {
            constructor() {
              this.ForEntityName = "TEXT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.startPoint = s(e3);
                    break;
                  case 11:
                    t2.endPoint = s(e3);
                    break;
                  case 40:
                    t2.textHeight = a3.value;
                    break;
                  case 41:
                    t2.xScale = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 72:
                    t2.halign = a3.value;
                    break;
                  case 73:
                    t2.valign = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          var N = t(43), O = t.n(N);
          O().setLevel("error");
          class T {
            constructor() {
              var e3;
              this._entityHandlers = {}, (e3 = this).registerEntityHandler(c), e3.registerEntityHandler(i), e3.registerEntityHandler(u), e3.registerEntityHandler(d), e3.registerEntityHandler(v), e3.registerEntityHandler(b), e3.registerEntityHandler(p), e3.registerEntityHandler(f), e3.registerEntityHandler(k), e3.registerEntityHandler(h), e3.registerEntityHandler(y), e3.registerEntityHandler(E), e3.registerEntityHandler(m), e3.registerEntityHandler(F), e3.registerEntityHandler(P);
            }
            parse(e3) {
              return "string" == typeof e3 ? this._parse(e3) : (console.error("Cannot read dxf source of type `" + typeof e3), null);
            }
            registerEntityHandler(e3) {
              const a3 = new e3();
              this._entityHandlers[a3.ForEntityName] = a3;
            }
            parseSync(e3) {
              return this.parse(e3);
            }
            parseStream(e3) {
              let a3 = "";
              const t2 = this;
              return new Promise(((r2, n2) => {
                e3.on("data", ((e4) => {
                  a3 += e4;
                })), e3.on("end", (() => {
                  try {
                    r2(t2._parse(a3));
                  } catch (e4) {
                    n2(e4);
                  }
                })), e3.on("error", ((e4) => {
                  n2(e4);
                }));
              }));
            }
            _parse(a3) {
              const t2 = {};
              let r2 = 0;
              const s2 = a3.split(/\r\n|\r|\n/g), o2 = new e2(s2);
              if (!o2.hasNext()) throw Error("Empty file");
              const c2 = this;
              let l2;
              function i2() {
                let e3 = null, a4 = null;
                const t3 = {};
                for (l2 = o2.next(); ; ) {
                  if (L(l2, 0, "ENDSEC")) {
                    e3 && (t3[e3] = a4);
                    break;
                  }
                  9 === l2.code ? (e3 && (t3[e3] = a4), e3 = l2.value) : 10 === l2.code ? a4 = { x: l2.value } : 20 === l2.code ? a4.y = l2.value : 30 === l2.code ? a4.z = l2.value : a4 = l2.value, l2 = o2.next();
                }
                return l2 = o2.next(), t3;
              }
              function u2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value && !L(l2, 0, "ENDSEC"); ) if (L(l2, 0, "BLOCK")) {
                  O().debug("block {");
                  const a4 = d2();
                  O().debug("}"), h2(a4), a4.name ? e3[a4.name] = a4 : O().error('block with handle "' + a4.handle + '" is missing a name.');
                } else S(l2), l2 = o2.next();
                return e3;
              }
              function d2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value; ) {
                  switch (l2.code) {
                    case 1:
                      e3.xrefPath = l2.value, l2 = o2.next();
                      break;
                    case 2:
                      e3.name = l2.value, l2 = o2.next();
                      break;
                    case 3:
                      e3.name2 = l2.value, l2 = o2.next();
                      break;
                    case 5:
                      e3.handle = l2.value, l2 = o2.next();
                      break;
                    case 8:
                      e3.layer = l2.value, l2 = o2.next();
                      break;
                    case 10:
                      e3.position = x2(l2), l2 = o2.next();
                      break;
                    case 67:
                      e3.paperSpace = !(!l2.value || 1 != l2.value), l2 = o2.next();
                      break;
                    case 70:
                      0 != l2.value && (e3.type = l2.value), l2 = o2.next();
                      break;
                    case 100:
                      l2 = o2.next();
                      break;
                    case 330:
                      e3.ownerHandle = l2.value, l2 = o2.next();
                      break;
                    case 0:
                      if ("ENDBLK" == l2.value) break;
                      e3.entities = k2(true);
                      break;
                    default:
                      S(l2), l2 = o2.next();
                  }
                  if (L(l2, 0, "ENDBLK")) {
                    l2 = o2.next();
                    break;
                  }
                }
                return e3;
              }
              function v2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value && !L(l2, 0, "ENDSEC"); ) L(l2, 0, "TABLE") ? (l2 = o2.next(), f2[l2.value] ? (O().debug(l2.value + " Table {"), e3[f2[l2.value].tableName] = p2(l2), O().debug("}")) : O().debug("Unhandled Table " + l2.value)) : l2 = o2.next();
                return l2 = o2.next(), e3;
              }
              const b2 = "ENDTAB";
              function p2(e3) {
                const a4 = f2[e3.value], t3 = {};
                let r3 = 0;
                for (l2 = o2.next(); !L(l2, 0, b2); ) switch (l2.code) {
                  case 5:
                    t3.handle = l2.value, l2 = o2.next();
                    break;
                  case 330:
                    t3.ownerHandle = l2.value, l2 = o2.next();
                    break;
                  case 100:
                    "AcDbSymbolTable" === l2.value || S(l2), l2 = o2.next();
                    break;
                  case 70:
                    r3 = l2.value, l2 = o2.next();
                    break;
                  case 0:
                    l2.value === a4.dxfSymbolName ? t3[a4.tableRecordsProperty] = a4.parseTableRecords() : (S(l2), l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                const n2 = t3[a4.tableRecordsProperty];
                if (n2) {
                  let e4 = n2.constructor === Array ? n2.length : "object" == typeof n2 ? Object.keys(n2).length : void 0;
                  r3 !== e4 && O().warn("Parsed " + e4 + " " + a4.dxfSymbolName + "'s but expected " + r3);
                }
                return l2 = o2.next(), t3;
              }
              const f2 = { VPORT: { tableRecordsProperty: "viewPorts", tableName: "viewPort", dxfSymbolName: "VPORT", parseTableRecords: function() {
                const e3 = [];
                let a4 = {};
                for (O().debug("ViewPort {"), l2 = o2.next(); !L(l2, 0, b2); ) switch (l2.code) {
                  case 2:
                    a4.name = l2.value, l2 = o2.next();
                    break;
                  case 10:
                    a4.lowerLeftCorner = x2(l2), l2 = o2.next();
                    break;
                  case 11:
                    a4.upperRightCorner = x2(l2), l2 = o2.next();
                    break;
                  case 12:
                    a4.center = x2(l2), l2 = o2.next();
                    break;
                  case 13:
                    a4.snapBasePoint = x2(l2), l2 = o2.next();
                    break;
                  case 14:
                    a4.snapSpacing = x2(l2), l2 = o2.next();
                    break;
                  case 15:
                    a4.gridSpacing = x2(l2), l2 = o2.next();
                    break;
                  case 16:
                    a4.viewDirectionFromTarget = x2(l2), l2 = o2.next();
                    break;
                  case 17:
                    a4.viewTarget = x2(l2), l2 = o2.next();
                    break;
                  case 42:
                    a4.lensLength = l2.value, l2 = o2.next();
                    break;
                  case 43:
                    a4.frontClippingPlane = l2.value, l2 = o2.next();
                    break;
                  case 44:
                    a4.backClippingPlane = l2.value, l2 = o2.next();
                    break;
                  case 45:
                    a4.viewHeight = l2.value, l2 = o2.next();
                    break;
                  case 50:
                    a4.snapRotationAngle = l2.value, l2 = o2.next();
                    break;
                  case 51:
                    a4.viewTwistAngle = l2.value, l2 = o2.next();
                    break;
                  case 79:
                    a4.orthographicType = l2.value, l2 = o2.next();
                    break;
                  case 110:
                    a4.ucsOrigin = x2(l2), l2 = o2.next();
                    break;
                  case 111:
                    a4.ucsXAxis = x2(l2), l2 = o2.next();
                    break;
                  case 112:
                    a4.ucsYAxis = x2(l2), l2 = o2.next();
                    break;
                  case 110:
                    a4.ucsOrigin = x2(l2), l2 = o2.next();
                    break;
                  case 281:
                    a4.renderMode = l2.value, l2 = o2.next();
                    break;
                  case 281:
                    a4.defaultLightingType = l2.value, l2 = o2.next();
                    break;
                  case 292:
                    a4.defaultLightingOn = l2.value, l2 = o2.next();
                    break;
                  case 330:
                    a4.ownerHandle = l2.value, l2 = o2.next();
                    break;
                  case 63:
                  case 421:
                  case 431:
                    a4.ambientColor = l2.value, l2 = o2.next();
                    break;
                  case 0:
                    "VPORT" === l2.value && (O().debug("}"), e3.push(a4), O().debug("ViewPort {"), a4 = {}, l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                return O().debug("}"), e3.push(a4), e3;
              } }, LTYPE: { tableRecordsProperty: "lineTypes", tableName: "lineType", dxfSymbolName: "LTYPE", parseTableRecords: function() {
                const e3 = {};
                let a4, t3 = {}, r3 = 0;
                for (O().debug("LType {"), l2 = o2.next(); !L(l2, 0, "ENDTAB"); ) switch (l2.code) {
                  case 2:
                    t3.name = l2.value, a4 = l2.value, l2 = o2.next();
                    break;
                  case 3:
                    t3.description = l2.value, l2 = o2.next();
                    break;
                  case 73:
                    r3 = l2.value, r3 > 0 && (t3.pattern = []), l2 = o2.next();
                    break;
                  case 40:
                    t3.patternLength = l2.value, l2 = o2.next();
                    break;
                  case 49:
                    t3.pattern.push(l2.value), l2 = o2.next();
                    break;
                  case 0:
                    O().debug("}"), r3 > 0 && r3 !== t3.pattern.length && O().warn("lengths do not match on LTYPE pattern"), e3[a4] = t3, t3 = {}, O().debug("LType {"), l2 = o2.next();
                    break;
                  default:
                    l2 = o2.next();
                }
                return O().debug("}"), e3[a4] = t3, e3;
              } }, LAYER: { tableRecordsProperty: "layers", tableName: "layer", dxfSymbolName: "LAYER", parseTableRecords: function() {
                const e3 = {};
                let a4, t3 = {};
                for (O().debug("Layer {"), l2 = o2.next(); !L(l2, 0, "ENDTAB"); ) switch (l2.code) {
                  case 2:
                    t3.name = l2.value, a4 = l2.value, l2 = o2.next();
                    break;
                  case 62:
                    t3.visible = l2.value >= 0, t3.colorIndex = Math.abs(l2.value), t3.color = (r3 = t3.colorIndex, n[r3]), l2 = o2.next();
                    break;
                  case 70:
                    t3.frozen = 0 != (1 & l2.value) || 0 != (2 & l2.value), l2 = o2.next();
                    break;
                  case 0:
                    "LAYER" === l2.value && (O().debug("}"), e3[a4] = t3, O().debug("Layer {"), t3 = {}, a4 = void 0, l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                var r3;
                return O().debug("}"), e3[a4] = t3, e3;
              } } };
              function k2(e3) {
                const a4 = [], t3 = e3 ? "ENDBLK" : "ENDSEC";
                for (e3 || (l2 = o2.next()); ; ) if (0 === l2.code) {
                  if (l2.value === t3) break;
                  const e4 = c2._entityHandlers[l2.value];
                  if (null == e4) {
                    O().warn("Unhandled entity " + l2.value), l2 = o2.next();
                    continue;
                  }
                  {
                    O().debug(l2.value + " {");
                    const t4 = e4.parseEntity(o2, l2);
                    l2 = o2.lastReadGroup, O().debug("}"), h2(t4), a4.push(t4);
                  }
                } else l2 = o2.next();
                return "ENDSEC" == t3 && (l2 = o2.next()), a4;
              }
              function x2(e3) {
                const a4 = {};
                let t3 = e3.code;
                if (a4.x = e3.value, t3 += 10, (e3 = o2.next()).code != t3) throw new Error("Expected code for point value to be " + t3 + " but got " + e3.code + ".");
                return a4.y = e3.value, t3 += 10, (e3 = o2.next()).code != t3 ? (o2.rewind(), a4) : (a4.z = e3.value, a4);
              }
              function h2(e3) {
                if (!e3) throw new TypeError("entity cannot be undefined or null");
                e3.handle || (e3.handle = r2++);
              }
              return (function() {
                for (l2 = o2.next(); !o2.isEOF(); ) if (0 === l2.code && "SECTION" === l2.value) {
                  if (l2 = o2.next(), 2 !== l2.code) {
                    console.error("Unexpected code %s after 0:SECTION", D(l2)), l2 = o2.next();
                    continue;
                  }
                  "HEADER" === l2.value ? (O().debug("> HEADER"), t2.header = i2(), O().debug("<")) : "BLOCKS" === l2.value ? (O().debug("> BLOCKS"), t2.blocks = u2(), O().debug("<")) : "ENTITIES" === l2.value ? (O().debug("> ENTITIES"), t2.entities = k2(false), O().debug("<")) : "TABLES" === l2.value ? (O().debug("> TABLES"), t2.tables = v2(), O().debug("<")) : "EOF" === l2.value ? O().debug("EOF") : O().warn("Skipping section '%s'", l2.value);
                } else l2 = o2.next();
              })(), t2;
            }
          }
          function L(e3, a3, t2) {
            return e3.code === a3 && e3.value === t2;
          }
          function S(e3) {
            O().debug("unhandled group " + D(e3));
          }
          function D(e3) {
            return e3.code + ":" + e3.value;
          }
        })(), r.DxfParser;
      })();
    }));
  }
});

// electron/main.ts
var main_exports = {};
__export(main_exports, {
  registerIpc: () => registerIpc
});
module.exports = __toCommonJS(main_exports);
var import_electron2 = require("electron");
var import_node_path2 = __toESM(require("node:path"), 1);
var import_node_fs2 = __toESM(require("node:fs"), 1);

// electron/zen.ts
var BASE_URL = "https://opencode.ai/zen/go/v1";
var SESSION_ID = "raschet-app";
function headers(key) {
  return {
    Authorization: `Bearer ${key}`,
    "x-opencode-session": SESSION_ID,
    "Content-Type": "application/json"
  };
}
async function call(url, init, retries = 1) {
  let res;
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(url, init);
      break;
    } catch (err) {
      const e = err;
      if (e.name === "TimeoutError" || e.name === "AbortError") {
        throw new Error("\u041D\u0435 \u0434\u043E\u0436\u0434\u0430\u043B\u0438\u0441\u044C \u043E\u0442\u0432\u0435\u0442\u0430 \u0418\u0418 (\u0442\u0430\u0439\u043C\u0430\u0443\u0442 2 \u043C\u0438\u043D). \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.");
      }
      if (attempt < retries) continue;
      throw new Error("\u041D\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443 \u0418\u0418. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442.");
    }
  }
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.text();
      detail = body.slice(0, 120);
    } catch {
    }
    const hint = res.status === 401 || res.status === 403 ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E \u043A\u043B\u044E\u0447 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0446\u0435\u043B\u0438\u043A\u043E\u043C (\u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441 oc_sk_)." : "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435.";
    throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0418\u0418 (HTTP ${res.status}). ${hint} ${detail}`.trim());
  }
  return await res.json();
}
async function listModels(key) {
  const data = await call(`${BASE_URL}/models`, {
    headers: headers(key)
  });
  return (data.data ?? []).map((m) => ({ id: m.id, name: m.name ?? m.id }));
}
function parseDrawingData(raw) {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;
  let obj;
  try {
    obj = JSON.parse(match[0]);
  } catch {
    return null;
  }
  if (typeof obj !== "object" || obj === null) return null;
  const o = obj;
  const bends = typeof o.bends === "number" && o.bends >= 0 ? Math.round(o.bends) : null;
  if (bends === null) return null;
  const welds = [];
  if (Array.isArray(o.welds)) {
    for (const w of o.welds) {
      const rec = w;
      if (typeof rec === "object" && rec !== null && typeof rec.lengthM === "number" && rec.lengthM > 0 && typeof rec.legMm === "number" && rec.legMm > 0) {
        welds.push({ lengthM: rec.lengthM, legMm: rec.legMm });
      }
    }
  }
  return { bends, welds };
}
var PROMPT = `\u0422\u044B \u2014 \u043E\u043F\u044B\u0442\u043D\u044B\u0439 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433-\u0440\u0430\u0441\u0447\u0451\u0442\u0447\u0438\u043A. \u041F\u0435\u0440\u0435\u0434 \u0442\u043E\u0431\u043E\u0439 \u0447\u0435\u0440\u0442\u0451\u0436 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438\u0437 \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 (\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0441\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u0447\u0435\u0440\u0442\u0451\u0436 \u0441 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u043E\u0439 \u0438 \u0441\u0435\u0447\u0435\u043D\u0438\u0435\u043C). \u041D\u0430\u0439\u0434\u0438 \u043D\u0430 \u043D\u0451\u043C:

1. \u041B\u0418\u041D\u0418\u0418 \u0413\u0418\u0411\u0410 \u2014 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u0434\u0435\u0442\u0430\u043B\u044C \u0441\u043E\u0433\u043D\u0443\u0442\u0430:
   \u2022 \u041D\u0430 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0435 (\u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430) \u043B\u0438\u043D\u0438\u0438 \u0433\u0438\u0431\u0430 \u2014 \u043F\u0440\u044F\u043C\u044B\u0435 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 \u0434\u0435\u0442\u0430\u043B\u044C, \u0447\u0430\u0441\u0442\u043E \u0441\u043E \u0448\u0442\u0440\u0438\u0445\u043E\u0432\u043E\u0439 \u043E\u0441\u0435\u0432\u043E\u0439.
   \u2022 \u0412 \u0441\u0435\u0447\u0435\u043D\u0438\u0438/\u0440\u0430\u0437\u0440\u0435\u0437\u0435 \u0438\u0437\u043E\u0433\u043D\u0443\u0442\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u0430 \u0441 \u0440\u0430\u0434\u0438\u0443\u0441\u043E\u043C (R5,5, R2 \u0438 \u0442.\u043F.) \u2014 \u044D\u0442\u043E \u041E\u0414\u0418\u041D \u0433\u0438\u0431.
   \u2022 \u0418\u0437\u043E\u0433\u043D\u0443\u0442\u044B\u0439 \u041F- \u0438\u043B\u0438 \u0428-\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C = 2 \u0433\u0438\u0431\u0430. \u0423\u0433\u043E\u043B\u043E\u043A \u0413-\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0439 = 1 \u0433\u0438\u0431.
   \u0421\u0447\u0438\u0442\u0430\u0439 \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u043F\u043E \u0432\u0441\u0435\u043C \u0432\u0438\u0434\u0430\u043C \u0447\u0435\u0440\u0442\u0435\u0436\u0430.

2. \u0421\u0412\u0410\u0420\u041D\u042B\u0415 \u0428\u0412\u042B \u2014 \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0448\u0432\u0430 \u0434\u043B\u0438\u043D\u0430 \u0432 \u043C\u0435\u0442\u0440\u0430\u0445 \u0438 \u043A\u0430\u0442\u0435\u0442 \u0432 \u043C\u043C:
   \u2022 \u041E\u0431\u043E\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435: \u04221/\u04223/\u04234 \u0441 \u0432\u044B\u043D\u043E\u0441\u043A\u043E\u0439, \xAB\u21161\xBB, \xAB\u0421\u0432\u0430\u0440\u043D\u044B\u0435 \u0448\u0432\u044B \u043F\u043E \u0413\u041E\u0421\u0422 14771-76\xBB.
   \u2022 \u041A\u0430\u0442\u0435\u0442 \u2014 \u0446\u0438\u0444\u0440\u0430 \u043F\u043E\u0441\u043B\u0435 \xAB\u041A\xBB (\u041A3, \u041A4, \u041A5) \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442\u043E\u043C \xAB\u043A\u0430\u0442\u0435\u0442 4\xBB. \u0415\u0441\u043B\u0438 \u043A\u0430\u0442\u0435\u0442 \u043D\u0438\u0433\u0434\u0435 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u2014 \u043F\u0440\u0438\u043C\u0438 4.
   \u2022 \u0414\u043B\u0438\u043D\u0443 \u0448\u0432\u0430 \u0431\u0435\u0440\u0438 \u0438\u0437 \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432 \u0438\u043B\u0438 \u043F\u043E \u0434\u043B\u0438\u043D\u0435 \u043A\u0440\u043E\u043C\u043A\u0438.

\u041E\u0442\u0432\u0435\u0442\u044C \u0421\u0422\u0420\u041E\u0413\u041E \u043E\u0434\u043D\u0438\u043C JSON-\u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C \u0431\u0435\u0437 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0439:
{"bends": <\u0447\u0438\u0441\u043B\u043E>, "welds": [{"lengthM": <\u043C\u0435\u0442\u0440\u044B>, "legMm": <\u043C\u043C>}]}
\u0414\u0440\u043E\u0431\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u2014 \u0447\u0435\u0440\u0435\u0437 \u0442\u043E\u0447\u043A\u0443. \u0415\u0441\u043B\u0438 \u0448\u0432\u043E\u0432 \u043D\u0435\u0442 \u2014 \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u043F\u0438\u0441\u043E\u043A; \u0435\u0441\u043B\u0438 \u0434\u0435\u0442\u0430\u043B\u044C \u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0431\u0435\u0437 \u0433\u0438\u0431\u043E\u0432 \u2014 bends: 0.`;
function chatBody(model, images, retryNote) {
  return {
    model,
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PROMPT + retryNote },
          ...images.map((url) => ({ type: "image_url", image_url: { url } }))
        ]
      }
    ]
  };
}
async function analyzeDrawing(args) {
  const { key, model, images } = args;
  const ask = (retryNote = "") => call(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify(chatBody(model, images, retryNote)),
    signal: AbortSignal.timeout(12e4)
  });
  const read = (data) => {
    const raw = data.choices?.[0]?.message?.content ?? "";
    return parseDrawingData(raw);
  };
  let parsed = read(await ask());
  if (parsed && parsed.bends === 0 && parsed.welds.length === 0) {
    parsed = read(await ask("\n\n\u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0435\u0440\u0442\u0451\u0436 \u0435\u0449\u0451 \u0440\u0430\u0437. \u041F\u043B\u043E\u0441\u043A\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C \u0431\u0435\u0437 \u0435\u0434\u0438\u043D\u043E\u0433\u043E \u0433\u0438\u0431\u0430 \u0438 \u0431\u0435\u0437 \u0448\u0432\u043E\u0432 \u2014 \u0440\u0435\u0434\u043A\u043E\u0441\u0442\u044C. \u0418\u0449\u0438 \u043B\u0438\u043D\u0438\u0438 \u0433\u0438\u0431\u0430 \u043D\u0430 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0435 \u0438 \u0432 \u0441\u0435\u0447\u0435\u043D\u0438\u0438."));
  }
  if (!parsed) {
    throw new Error("\u0418\u0418 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0447\u0435\u0440\u0442\u0451\u0436. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0433\u0438\u0431\u044B \u0438 \u0448\u0432\u044B \u0432\u0440\u0443\u0447\u043D\u0443\u044E.");
  }
  return parsed;
}

// electron/updater.ts
var import_electron = require("electron");
var import_electron_updater = require("electron-updater");

// src/core/update.ts
function isNewerVersion(candidate, current) {
  const parse = (v) => v.trim().replace(/^v/i, "").split("-")[0].split(".").map((x) => parseInt(x, 10) || 0);
  const a = parse(candidate);
  const b = parse(current);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0;
    const y = b[i] ?? 0;
    if (x !== y) return x > y;
  }
  return false;
}

// electron/updater.ts
var REPO = "Khod01/raschet";
var CHECK_INTERVAL = 4 * 60 * 60 * 1e3;
var state = { status: "idle", currentVersion: "0.0.0", mode: "auto" };
var initialized = false;
function setState(patch) {
  state = { ...state, ...patch };
  for (const w of import_electron.BrowserWindow.getAllWindows()) {
    if (!w.isDestroyed()) w.webContents.send("updater:state", state);
  }
}
async function checkPortable() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "raschet-app" },
      signal: AbortSignal.timeout(2e4)
    });
    if (!res.ok) return;
    const rel = await res.json();
    const ver = String(rel.tag_name ?? "").replace(/^v/i, "");
    if (ver && isNewerVersion(ver, import_electron.app.getVersion())) {
      const rawUrl = typeof rel.html_url === "string" ? rel.html_url : "";
      const url = rawUrl.startsWith("https://github.com/") ? rawUrl : `https://github.com/${REPO}/releases`;
      setState({ status: "available", version: ver, mode: "manual", url, error: void 0 });
    }
  } catch {
  }
}
function initUpdater() {
  if (initialized) return;
  initialized = true;
  state = { ...state, currentVersion: import_electron.app.getVersion() };
  import_electron.ipcMain.handle("updater:state", () => state);
  import_electron.ipcMain.handle("updater:action", async () => {
    if (state.status === "available") {
      if (state.mode === "manual") {
        if (state.url) await import_electron.shell.openExternal(state.url);
        return state;
      }
      setState({ status: "downloading", percent: 0, error: void 0 });
      import_electron_updater.autoUpdater.downloadUpdate().catch((err) => {
        setState({ status: "available", error: String(err?.message ?? err) });
      });
      return state;
    }
    if (state.status === "downloaded") {
      import_electron_updater.autoUpdater.quitAndInstall(true, true);
    }
    return state;
  });
  if (!import_electron.app.isPackaged) return;
  if (process.env.PORTABLE_EXECUTABLE_DIR) {
    setState({ mode: "manual" });
    void checkPortable();
    setInterval(() => void checkPortable(), CHECK_INTERVAL);
    return;
  }
  import_electron_updater.autoUpdater.autoDownload = false;
  import_electron_updater.autoUpdater.autoInstallOnAppQuit = true;
  import_electron_updater.autoUpdater.on("update-available", (info) => {
    setState({ status: "available", version: info.version, mode: "auto", error: void 0 });
  });
  import_electron_updater.autoUpdater.on("update-not-available", () => {
    if (state.status !== "downloading" && state.status !== "downloaded") setState({ status: "idle" });
  });
  import_electron_updater.autoUpdater.on("download-progress", (p) => {
    setState({
      status: "downloading",
      percent: Math.max(0, Math.min(100, Math.round(p.percent)))
    });
  });
  import_electron_updater.autoUpdater.on("update-downloaded", (info) => {
    setState({ status: "downloaded", version: info.version, percent: 100 });
  });
  import_electron_updater.autoUpdater.on("error", (err) => {
    if (state.status === "downloading") {
      setState({ status: "available", error: String(err?.message ?? err) });
    }
  });
  const check = () => {
    import_electron_updater.autoUpdater.checkForUpdates().catch(() => {
    });
  };
  check();
  setInterval(check, CHECK_INTERVAL);
}

// src/core/dxf.ts
var import_dxf_parser = __toESM(require_dxf_parser(), 1);
var EPS = 1e-6;
function unitsScale(header) {
  const v = header?.["$INSUNITS"];
  switch (v) {
    case 1:
      return 25.4;
    case 2:
      return 304.8;
    case 5:
      return 10;
    case 6:
      return 1e3;
    default:
      return 1;
  }
}
function chainLoops(segs) {
  const remaining = [...segs];
  const loops = [];
  while (remaining.length > 0) {
    const loop = [remaining.pop()];
    let closed = false;
    while (!closed && remaining.length > 0) {
      const tail = loop[loop.length - 1].x2;
      const tailY = loop[loop.length - 1].y2;
      let idx = remaining.findIndex(
        (s) => Math.abs(s.x1 - tail) < EPS && Math.abs(s.y1 - tailY) < EPS || Math.abs(s.x2 - tail) < EPS && Math.abs(s.y2 - tailY) < EPS
      );
      if (idx === -1) break;
      const seg = remaining.splice(idx, 1)[0];
      if (Math.abs(seg.x2 - tail) < EPS && Math.abs(seg.y2 - tailY) < EPS) {
        loop.push({ x1: seg.x2, y1: seg.y2, x2: seg.x1, y2: seg.y1 });
      } else {
        loop.push(seg);
      }
      const head = loop[0].x1;
      const headY = loop[0].y1;
      const last = loop[loop.length - 1];
      if (Math.abs(last.x2 - head) < EPS && Math.abs(last.y2 - headY) < EPS) closed = true;
    }
    if (!closed) continue;
    let area = 0;
    let perimeter = 0;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const s of loop) {
      area += s.x1 * s.y2 - s.x2 * s.y1;
      perimeter += Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
      minX = Math.min(minX, s.x1, s.x2);
      minY = Math.min(minY, s.y1, s.y2);
      maxX = Math.max(maxX, s.x1, s.x2);
      maxY = Math.max(maxY, s.y1, s.y2);
    }
    loops.push({ area: Math.abs(area) / 2, perimeter, w: maxX - minX, h: maxY - minY });
  }
  return loops;
}
function analyzeDxf(text) {
  const parser = new import_dxf_parser.default();
  let parsed;
  try {
    parsed = parser.parseSync(text);
  } catch {
    throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C DXF-\u0444\u0430\u0439\u043B");
  }
  const scale = unitsScale(parsed?.header);
  const segs = [];
  const circles = [];
  const previewSegs = [];
  const arcPieces = [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let cutM = 0;
  const track = (x, y) => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };
  for (const e of parsed?.entities ?? []) {
    const type = e.type;
    if (type === "LINE") {
      const v = e;
      const [a, b] = v.vertices ?? [];
      if (!a || !b) continue;
      segs.push({ x1: a.x * scale, y1: a.y * scale, x2: b.x * scale, y2: b.y * scale });
      track(a.x * scale, a.y * scale);
      track(b.x * scale, b.y * scale);
      previewSegs.push([a.x * scale, a.y * scale, b.x * scale, b.y * scale]);
      cutM += Math.hypot((b.x - a.x) * scale, (b.y - a.y) * scale) / 1e3;
    } else if (type === "CIRCLE") {
      const c = e;
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      circles.push({ cx: c.center.x * scale, cy: c.center.y * scale, r });
      track(c.center.x * scale - r, c.center.y * scale - r);
      track(c.center.x * scale + r, c.center.y * scale + r);
      cutM += 2 * Math.PI * r / 1e3;
    } else if (type === "LWPOLYLINE" || type === "POLYLINE") {
      const v = e;
      const pts = (v.vertices ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      const closedFlag = type === "LWPOLYLINE" ? Boolean(v.shape) : Boolean(v.closed);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const isClosing = i === pts.length - 1;
        if (isClosing && !closedFlag) break;
        const b = pts[(i + 1) % pts.length];
        segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
        previewSegs.push([a.x, a.y, b.x, b.y]);
        track(a.x, a.y);
        track(b.x, b.y);
        cutM += Math.hypot(b.x - a.x, b.y - a.y) / 1e3;
      }
    } else if (type === "ARC") {
      const c = e;
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      const cx = c.center.x * scale;
      const cy = c.center.y * scale;
      const a0 = c.startAngle ?? 0;
      const sweep = c.angleLength != null && c.angleLength > 0 ? c.angleLength : (c.endAngle ?? 0) - a0 + ((c.endAngle ?? 0) <= a0 ? 2 * Math.PI : 0);
      cutM += r * sweep / 1e3;
      const steps = Math.max(6, Math.ceil(sweep / (2 * Math.PI) * 32));
      const chordStart = segs.length;
      let prev = { x: cx + r * Math.cos(a0), y: cy + r * Math.sin(a0) };
      track(prev.x, prev.y);
      for (let i = 1; i <= steps; i++) {
        const ang = a0 + sweep * i / steps;
        const pt = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
        segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
        previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
        track(pt.x, pt.y);
        prev = pt;
      }
      arcPieces.push({ cx, cy, r, sweep, chordStart, chordEnd: segs.length });
    } else if (type === "ELLIPSE") {
      const c = e;
      if (!c?.center || !c.majorAxisEndPoint) continue;
      const rx = Math.hypot(c.majorAxisEndPoint.x, c.majorAxisEndPoint.y) * scale;
      const ry = rx * (c.axisRatio ?? 1);
      const rot = Math.atan2(c.majorAxisEndPoint.y, c.majorAxisEndPoint.x);
      const a0 = c.startAngleDegrees ?? 0;
      const a1 = c.endAngleDegrees ?? 2 * Math.PI;
      let prev = null;
      for (let i = 0; i <= 48; i++) {
        const t = a0 + (a1 - a0) * i / 48;
        const ex = rx * Math.cos(t);
        const ey = ry * Math.sin(t);
        const pt = {
          x: c.center.x * scale + ex * Math.cos(rot) - ey * Math.sin(rot),
          y: c.center.y * scale + ex * Math.sin(rot) + ey * Math.cos(rot)
        };
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1e3;
        }
        prev = pt;
      }
    } else if (type === "SPLINE") {
      const v = e;
      const pts = (v.controlPoints ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      if (v.closed && pts.length > 2) pts.push(pts[0]);
      let prev = null;
      for (const pt of pts) {
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1e3;
        }
        prev = pt;
      }
    }
  }
  const groups = /* @__PURE__ */ new Map();
  for (const a of arcPieces) {
    const key = `${a.cx.toFixed(1)}|${a.cy.toFixed(1)}|${a.r.toFixed(1)}`;
    const arr = groups.get(key) ?? [];
    arr.push(a);
    groups.set(key, arr);
  }
  const removeIdx = /* @__PURE__ */ new Set();
  const dropPreview = /* @__PURE__ */ new Set();
  for (const [, arr] of groups) {
    const sweep = arr.reduce((s, a) => s + Math.abs(a.sweep), 0);
    if (sweep >= 2 * Math.PI - 0.05) {
      const { cx, cy, r } = arr[0];
      circles.push({ cx, cy, r });
      for (const a of arr) {
        for (let i = a.chordStart; i < a.chordEnd; i++) {
          removeIdx.add(i);
          dropPreview.add(i);
        }
      }
    }
  }
  if (removeIdx.size) {
    for (let i = segs.length - 1; i >= 0; i--) {
      if (removeIdx.has(i)) {
        segs.splice(i, 1);
        previewSegs.splice(i, 1);
      }
    }
  }
  const loops = chainLoops(segs);
  const w = maxX > minX ? maxX - minX : 0;
  const h = maxY > minY ? maxY - minY : 0;
  let outerArea = 0;
  let holesArea = 0;
  const cutouts = [];
  const outerIdx = loops.reduce((mi, l, i) => l.area > loops[mi].area ? i : mi, 0);
  loops.forEach((l, i) => {
    if (i === outerIdx) {
      outerArea = l.area;
    } else {
      holesArea += l.area;
      cutouts.push({ areaM2: round9(l.area / 1e6), wMm: round1(l.w), hMm: round1(l.h) });
    }
  });
  const holeLimit = Math.min(w, h) / 2 || Infinity;
  const holesByD = /* @__PURE__ */ new Map();
  for (const c of circles) {
    cutM += 0;
    if (c.r * 2 < holeLimit) {
      holesArea += Math.PI * c.r ** 2;
      const d = round1(c.r * 2);
      holesByD.set(d, (holesByD.get(d) ?? 0) + 1);
    }
  }
  const holes = [...holesByD.entries()].map(([d, n]) => ({ d, n }));
  return {
    cutLengthM: round4(cutM),
    holes,
    areaM2: round9(outerArea / 1e6),
    holesAreaM2: round9(holesArea / 1e6),
    boundsMm: { w: round1(w), h: round1(h) },
    contours: loops.length + circles.length,
    preview: {
      segs: previewSegs,
      circles: circles.map((c) => [c.cx, c.cy, c.r])
    },
    cutouts
  };
}
var round4 = (x) => Math.round(x * 1e4) / 1e4;
var round9 = (x) => Math.round(x * 1e9) / 1e9;
var round1 = (x) => Math.round(x * 10) / 10;

// src/core/store.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);

// src/core/defaults.ts
var DEFAULT_MODEL = "gpt-6-luna";
function defaultTariffs() {
  return {
    wasteRate: 0.15,
    bendEach: 40,
    zincPerTon: 36e3,
    markupPct: 0,
    pierceEach: 10,
    gapByThickness: [
      { thicknessMm: 1, gapMm: 3 },
      { thicknessMm: 1.5, gapMm: 3 },
      { thicknessMm: 2, gapMm: 3 },
      { thicknessMm: 3, gapMm: 5 },
      { thicknessMm: 4, gapMm: 5 },
      { thicknessMm: 5, gapMm: 5 },
      { thicknessMm: 6, gapMm: 5 },
      { thicknessMm: 8, gapMm: 6 },
      { thicknessMm: 10, gapMm: 6 },
      { thicknessMm: 12, gapMm: 6 },
      { thicknessMm: 16, gapMm: 8 },
      { thicknessMm: 20, gapMm: 8 }
    ],
    cutPerMeter: 35,
    cutPriceTiers: [
      { thicknessMm: 1, pricePerMeter: 28 },
      { thicknessMm: 1.5, pricePerMeter: 28 },
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 3, pricePerMeter: 35 },
      { thicknessMm: 4, pricePerMeter: 35 },
      { thicknessMm: 5, pricePerMeter: 35 },
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: 8, pricePerMeter: 49 },
      { thicknessMm: 10, pricePerMeter: 49 },
      { thicknessMm: 12, pricePerMeter: 49 },
      { thicknessMm: 16, pricePerMeter: 70 },
      { thicknessMm: 20, pricePerMeter: 70 }
    ],
    bendPriceTiers: [
      { thicknessMm: 1, priceEach: 25 },
      { thicknessMm: 1.5, priceEach: 28 },
      { thicknessMm: 2, priceEach: 30 },
      { thicknessMm: 3, priceEach: 40 },
      { thicknessMm: 4, priceEach: 50 },
      { thicknessMm: 5, priceEach: 60 },
      { thicknessMm: 6, priceEach: 70 },
      { thicknessMm: 8, priceEach: 90 },
      { thicknessMm: 10, priceEach: 120 },
      { thicknessMm: 12, priceEach: 150 },
      { thicknessMm: 16, priceEach: 200 },
      { thicknessMm: 20, priceEach: 260 }
    ],
    weldPerMeter: 800,
    weldPriceTiers: [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 800 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: 6, pricePerMeter: 1360 }
    ]
  };
}
function defaultMaterials() {
  return [
    {
      id: "st3",
      name: "\u0421\u04423 (\u0447\u0451\u0440\u043D\u0430\u044F)",
      density: 7850,
      pricePerTon: 75e3,
      priceTiers: [
        { thicknessMm: 1, pricePerTon: 8e4 },
        { thicknessMm: 1.5, pricePerTon: 8e4 },
        { thicknessMm: 2, pricePerTon: 8e4 },
        { thicknessMm: 3, pricePerTon: 75e3 },
        { thicknessMm: 4, pricePerTon: 75e3 },
        { thicknessMm: 5, pricePerTon: 72e3 },
        { thicknessMm: 6, pricePerTon: 72e3 },
        { thicknessMm: 8, pricePerTon: 72e3 },
        { thicknessMm: 10, pricePerTon: 7e4 },
        { thicknessMm: 12, pricePerTon: 7e4 },
        { thicknessMm: 16, pricePerTon: 7e4 },
        { thicknessMm: 20, pricePerTon: 7e4 }
      ],
      noZinc: false
    },
    { id: "09g2s", name: "09\u04132\u0421 (\u043D\u0438\u0437\u043A\u043E\u043B\u0435\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F)", density: 7850, pricePerTon: 82e3, noZinc: false },
    { id: "inox", name: "\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u0439\u043A\u0430 AISI 304", density: 7900, pricePerTon: 26e4, noZinc: true },
    { id: "alu", name: "\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439 \u0410\u041C\u0433", density: 2700, pricePerTon: 32e4, noZinc: true }
  ];
}
function defaultSheet() {
  return { w: 1250, h: 2500, kerf: 3 };
}

// src/core/crypto.ts
var import_node_crypto = require("node:crypto");
var SECRET = "raschet-app::oc-sk::v1";
function keyBytes() {
  return (0, import_node_crypto.createHash)("sha256").update(SECRET).digest();
}
function encryptSecret(plain) {
  const iv = (0, import_node_crypto.randomBytes)(12);
  const cipher = (0, import_node_crypto.createCipheriv)("aes-256-gcm", keyBytes(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:${Buffer.concat([iv, tag, enc]).toString("base64")}`;
}
function decryptSecret(stored) {
  if (!stored.startsWith("enc:")) return stored;
  const buf = Buffer.from(stored.slice(4), "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const enc = buf.subarray(28);
  const decipher = (0, import_node_crypto.createDecipheriv)("aes-256-gcm", keyBytes(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
}

// src/core/calc.ts
var STD_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20];
var STD_LEGS = [3, 4, 5, 6, 8, 10];

// src/core/store.ts
var KEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
function toNum(v) {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "") return Number(v);
  return NaN;
}
function isOldRanges(rows, oldKey) {
  const recs = rows.filter((r) => !!r && typeof r === "object");
  if (!recs.length) return false;
  if (oldKey === "maxMm") return recs.some((r) => "maxMm" in r);
  return recs.some((r) => r.legMm == null || !Number.isFinite(Number(r.legMm)));
}
function expandOldRanges(rows, oldKey, newKey, valueKey, standard) {
  const limits = rows.map((r) => r[oldKey] == null ? Infinity : Number(r[oldKey]));
  const extra = limits.filter((v) => Number.isFinite(v) && v > 0);
  const keys = [.../* @__PURE__ */ new Set([...standard, ...extra])].sort((a, b) => a - b);
  const out = [];
  for (const k of keys) {
    let value = toNum(rows[rows.length - 1]?.[valueKey]);
    for (let i = 0; i < rows.length; i++) {
      if (k <= limits[i]) {
        value = toNum(rows[i][valueKey]);
        break;
      }
    }
    if (Number.isFinite(value) && value >= 0) out.push({ [newKey]: k, [valueKey]: value });
  }
  return out;
}
function normalizeExactRows(rows, key, valueKey) {
  const out = [];
  for (const r of rows ?? []) {
    if (!r || typeof r !== "object") continue;
    const rec = r;
    const k = toNum(rec[key]);
    const v = toNum(rec[valueKey]);
    if (Number.isFinite(k) && k > 0 && Number.isFinite(v) && v >= 0) {
      out.push({ [key]: k, [valueKey]: v });
    }
  }
  out.sort((a, b) => a[key] - b[key]);
  const seen = /* @__PURE__ */ new Set();
  return out.filter((r) => {
    const k = r[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function seedTable(standard, key, valueKey, value) {
  const v = toNum(value);
  if (!Number.isFinite(v) || v < 0) return [];
  return standard.map((k) => ({ [key]: k, [valueKey]: v }));
}
function flatPrice(v) {
  const n = toNum(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}
function migrateTable(stored, oldKey, newKey, valueKey, standard, fallback) {
  if (!Array.isArray(stored) || !stored.length) return normalizeExactRows(fallback, newKey, valueKey);
  const rows = isOldRanges(stored, oldKey) ? expandOldRanges(stored, oldKey, newKey, valueKey, standard) : normalizeExactRows(stored, newKey, valueKey);
  return rows.length ? rows : normalizeExactRows(fallback, newKey, valueKey);
}
function migrateMaterials(materials) {
  return materials.map((m) => {
    if (!m.priceTiers?.length) return m;
    const raw = m.priceTiers;
    const rows = isOldRanges(raw, "maxMm") ? expandOldRanges(raw, "maxMm", "thicknessMm", "pricePerTon", STD_THICKNESSES) : normalizeExactRows(raw, "thicknessMm", "pricePerTon");
    if (!rows.length) {
      const { priceTiers: _drop, ...rest } = m;
      return rest;
    }
    const prices = rows.map((r) => Number(r.pricePerTon));
    if (prices.every((p) => p === prices[0])) {
      const { priceTiers: _drop, ...rest } = m;
      return { ...rest, pricePerTon: prices[0] };
    }
    return { ...m, priceTiers: rows };
  });
}
function load(file) {
  try {
    return { history: [], ...JSON.parse(import_node_fs.default.readFileSync(file, "utf8")) };
  } catch {
    return { history: [] };
  }
}
function persist(file, store) {
  import_node_fs.default.mkdirSync(import_node_path.default.dirname(file), { recursive: true });
  import_node_fs.default.writeFileSync(file, JSON.stringify(store, null, 1), "utf8");
}
function createSchema(db2) {
  persist(db2, load(db2));
}
function getSettings(db2, opts) {
  const d = defaultTariffs();
  const s = load(db2).settings ?? {
    apiKey: "",
    model: DEFAULT_MODEL,
    tariffs: d,
    materials: defaultMaterials(),
    sheet: defaultSheet()
  };
  const full = {
    ...s,
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs: migrateTariffs(s.tariffs, d),
    materials: migrateMaterials(s.materials ?? defaultMaterials())
  };
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}
function migrateTariffs(stored, d) {
  const old = stored ?? {};
  let cutRaw = old.cutPriceTiers;
  let weldRaw = old.weldPriceTiers;
  if ((!Array.isArray(cutRaw) || !cutRaw.length) && old.cutThicknessK?.length) {
    cutRaw = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter))
    }));
  }
  if ((!Array.isArray(weldRaw) || !weldRaw.length) && old.weldLegK?.length) {
    weldRaw = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter))
    }));
  }
  const cutFlat = flatPrice(stored?.cutPerMeter);
  const weldFlat = flatPrice(stored?.weldPerMeter);
  const bendFlat = flatPrice(stored?.bendEach);
  const cutFallback = cutFlat !== null ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", cutFlat) : d.cutPriceTiers;
  const weldFallback = weldFlat !== null ? seedTable(STD_LEGS, "legMm", "pricePerMeter", weldFlat) : d.weldPriceTiers;
  const bendFallback = bendFlat !== null && bendFlat !== d.bendEach ? seedTable(STD_THICKNESSES, "thicknessMm", "priceEach", bendFlat) : d.bendPriceTiers;
  const out = {
    ...d,
    ...stored,
    pierceEach: stored?.pierceEach ?? d.pierceEach,
    bendEach: stored?.bendEach ?? d.bendEach,
    gapByThickness: migrateTable(
      stored?.gapByThickness,
      "maxMm",
      "thicknessMm",
      "gapMm",
      STD_THICKNESSES,
      d.gapByThickness
    ),
    cutPriceTiers: migrateTable(
      cutRaw,
      "maxMm",
      "thicknessMm",
      "pricePerMeter",
      STD_THICKNESSES,
      cutFallback
    ),
    bendPriceTiers: migrateTable(
      stored?.bendPriceTiers,
      "maxMm",
      "thicknessMm",
      "priceEach",
      STD_THICKNESSES,
      bendFallback
    ),
    weldPriceTiers: migrateTable(
      weldRaw,
      "legMm",
      "legMm",
      "pricePerMeter",
      STD_LEGS,
      weldFallback
    )
  };
  delete out.cutThicknessK;
  delete out.weldLegK;
  return out;
}
var roundM = (x) => Math.round(x * 100) / 100;
function saveSettings(db2, s) {
  const stored = s.apiKey === KEY_MASK ? { ...s, apiKey: getSettings(db2).apiKey } : s;
  const out = {
    ...stored,
    model: DEFAULT_MODEL,
    apiKey: stored.apiKey ? encryptSecret(stored.apiKey) : ""
  };
  const store = load(db2);
  store.settings = out;
  persist(db2, store);
}
function listHistory(db2) {
  return load(db2).history;
}
function saveCalculation(db2, c) {
  const store = load(db2);
  store.history.push(c);
  persist(db2, store);
}
function updateCalculation(db2, c) {
  const store = load(db2);
  store.history = store.history.map((x) => x.id === c.id ? c : x);
  persist(db2, store);
}
function deleteCalculation(db2, id) {
  const store = load(db2);
  store.history = store.history.filter((x) => x.id !== id);
  persist(db2, store);
}

// electron/main.ts
var isDev = !!process.env.VITE_DEV;
var db = null;
var win = null;
function openDb() {
  if (db) return db;
  db = import_node_path2.default.join(import_electron2.app.getPath("userData"), "raschet.json");
  createSchema(db);
  return db;
}
function registerIpc() {
  import_electron2.ipcMain.handle("settings:get", () => getSettings(openDb(), { maskKey: true }));
  import_electron2.ipcMain.handle("settings:set", (_e, s) => {
    saveSettings(openDb(), s);
    return true;
  });
  import_electron2.ipcMain.handle("history:list", () => listHistory(openDb()));
  import_electron2.ipcMain.handle("history:save", (_e, c) => {
    saveCalculation(openDb(), c);
    return true;
  });
  import_electron2.ipcMain.handle("history:update", (_e, c) => {
    updateCalculation(openDb(), c);
    return true;
  });
  import_electron2.ipcMain.handle("history:delete", (_e, id) => {
    deleteCalculation(openDb(), id);
    return true;
  });
  import_electron2.ipcMain.handle("ai:models", async () => {
    const key = getSettings(openDb()).apiKey;
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: err.message };
    }
  });
  import_electron2.ipcMain.handle("ai:analyze", async (_e, payload) => {
    const s = getSettings(openDb());
    try {
      return await analyzeDrawing({
        key: s.apiKey,
        model: s.model,
        images: payload.images
      });
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron2.ipcMain.handle("dxf:metrics", (_e, text) => {
    try {
      return analyzeDxf(text);
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron2.ipcMain.handle("export:pdf", async (_e, payload) => {
    if (!win) throw new Error("\u041E\u043A\u043D\u043E \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E");
    const safe = payload.suggestedName.replace(/[\\/:*?"<>|]/g, " ").trim() || "\u0420\u0430\u0441\u0447\u0451\u0442.pdf";
    const { canceled, filePath } = await import_electron2.dialog.showSaveDialog(win, {
      defaultPath: import_node_path2.default.join(import_electron2.app.getPath("documents"), `${safe}.pdf`),
      filters: [{ name: "PDF", extensions: ["pdf"] }]
    });
    if (canceled || !filePath) return { path: null };
    const pdfWin = new import_electron2.BrowserWindow({
      show: false,
      webPreferences: { offscreen: true }
    });
    try {
      await pdfWin.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(payload.html)}`
      );
      const res = await pdfWin.webContents.printToPDF({ printBackground: true, pageSize: "A4" });
      import_node_fs2.default.writeFileSync(filePath, Buffer.from(res));
      return { path: filePath };
    } finally {
      pdfWin.destroy();
    }
  });
}
function createWindow() {
  win = new import_electron2.BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1e3,
    minHeight: 640,
    backgroundColor: "#17231E",
    autoHideMenuBar: true,
    webPreferences: {
      preload: import_node_path2.default.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  if (isDev) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(import_node_path2.default.join(__dirname, "..", "dist", "index.html"));
  }
}
import_electron2.app.whenReady().then(() => {
  registerIpc();
  initUpdater();
  createWindow();
  import_electron2.app.on("activate", () => {
    if (import_electron2.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
import_electron2.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron2.app.quit();
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerIpc
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL2VsZWN0cm9uL3VwZGF0ZXIudHMiLCAiLi4vc3JjL2NvcmUvdXBkYXRlLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiLCAiLi4vc3JjL2NvcmUvY2FsYy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiIWZ1bmN0aW9uKGUsYSl7XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHMmJlwib2JqZWN0XCI9PXR5cGVvZiBtb2R1bGU/bW9kdWxlLmV4cG9ydHM9YSgpOlwiZnVuY3Rpb25cIj09dHlwZW9mIGRlZmluZSYmZGVmaW5lLmFtZD9kZWZpbmUoW10sYSk6XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHM/ZXhwb3J0cy5EeGZQYXJzZXI9YSgpOmUuRHhmUGFyc2VyPWEoKX0oXCJ1bmRlZmluZWRcIiE9dHlwZW9mIHNlbGY/c2VsZjp0aGlzLChmdW5jdGlvbigpe3JldHVybigoKT0+e3ZhciBlPXs0MzpmdW5jdGlvbihlLGEsdCl7dmFyIHIsbjshZnVuY3Rpb24ocyxvKXtcInVzZSBzdHJpY3RcIjt2b2lkIDA9PT0obj1cImZ1bmN0aW9uXCI9PXR5cGVvZihyPWZ1bmN0aW9uKCl7dmFyIGU9ZnVuY3Rpb24oKXt9LGE9XCJ1bmRlZmluZWRcIix0PXR5cGVvZiB3aW5kb3chPT1hJiZ0eXBlb2Ygd2luZG93Lm5hdmlnYXRvciE9PWEmJi9UcmlkZW50XFwvfE1TSUUgLy50ZXN0KHdpbmRvdy5uYXZpZ2F0b3IudXNlckFnZW50KSxyPVtcInRyYWNlXCIsXCJkZWJ1Z1wiLFwiaW5mb1wiLFwid2FyblwiLFwiZXJyb3JcIl07ZnVuY3Rpb24gbihlLGEpe3ZhciB0PWVbYV07aWYoXCJmdW5jdGlvblwiPT10eXBlb2YgdC5iaW5kKXJldHVybiB0LmJpbmQoZSk7dHJ5e3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYmluZC5jYWxsKHQsZSl9Y2F0Y2goYSl7cmV0dXJuIGZ1bmN0aW9uKCl7cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseSh0LFtlLGFyZ3VtZW50c10pfX19ZnVuY3Rpb24gcygpe2NvbnNvbGUubG9nJiYoY29uc29sZS5sb2cuYXBwbHk/Y29uc29sZS5sb2cuYXBwbHkoY29uc29sZSxhcmd1bWVudHMpOkZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseShjb25zb2xlLmxvZyxbY29uc29sZSxhcmd1bWVudHNdKSksY29uc29sZS50cmFjZSYmY29uc29sZS50cmFjZSgpfWZ1bmN0aW9uIG8ocil7cmV0dXJuXCJkZWJ1Z1wiPT09ciYmKHI9XCJsb2dcIiksdHlwZW9mIGNvbnNvbGUhPT1hJiYoXCJ0cmFjZVwiPT09ciYmdD9zOnZvaWQgMCE9PWNvbnNvbGVbcl0/bihjb25zb2xlLHIpOnZvaWQgMCE9PWNvbnNvbGUubG9nP24oY29uc29sZSxcImxvZ1wiKTplKX1mdW5jdGlvbiBjKGEsdCl7Zm9yKHZhciBuPTA7bjxyLmxlbmd0aDtuKyspe3ZhciBzPXJbbl07dGhpc1tzXT1uPGE/ZTp0aGlzLm1ldGhvZEZhY3RvcnkocyxhLHQpfXRoaXMubG9nPXRoaXMuZGVidWd9ZnVuY3Rpb24gbChlLHQscil7cmV0dXJuIGZ1bmN0aW9uKCl7dHlwZW9mIGNvbnNvbGUhPT1hJiYoYy5jYWxsKHRoaXMsdCxyKSx0aGlzW2VdLmFwcGx5KHRoaXMsYXJndW1lbnRzKSl9fWZ1bmN0aW9uIGkoZSxhLHQpe3JldHVybiBvKGUpfHxsLmFwcGx5KHRoaXMsYXJndW1lbnRzKX1mdW5jdGlvbiB1KGUsdCxuKXt2YXIgcyxvPXRoaXMsbD1cImxvZ2xldmVsXCI7ZnVuY3Rpb24gdSgpe3ZhciBlO2lmKHR5cGVvZiB3aW5kb3chPT1hJiZsKXt0cnl7ZT13aW5kb3cubG9jYWxTdG9yYWdlW2xdfWNhdGNoKGUpe31pZih0eXBlb2YgZT09PWEpdHJ5e3ZhciB0PXdpbmRvdy5kb2N1bWVudC5jb29raWUscj10LmluZGV4T2YoZW5jb2RlVVJJQ29tcG9uZW50KGwpK1wiPVwiKTstMSE9PXImJihlPS9eKFteO10rKS8uZXhlYyh0LnNsaWNlKHIpKVsxXSl9Y2F0Y2goZSl7fXJldHVybiB2b2lkIDA9PT1vLmxldmVsc1tlXSYmKGU9dm9pZCAwKSxlfX1cInN0cmluZ1wiPT10eXBlb2YgZT9sKz1cIjpcIitlOlwic3ltYm9sXCI9PXR5cGVvZiBlJiYobD12b2lkIDApLG8ubmFtZT1lLG8ubGV2ZWxzPXtUUkFDRTowLERFQlVHOjEsSU5GTzoyLFdBUk46MyxFUlJPUjo0LFNJTEVOVDo1fSxvLm1ldGhvZEZhY3Rvcnk9bnx8aSxvLmdldExldmVsPWZ1bmN0aW9uKCl7cmV0dXJuIHN9LG8uc2V0TGV2ZWw9ZnVuY3Rpb24odCxuKXtpZihcInN0cmluZ1wiPT10eXBlb2YgdCYmdm9pZCAwIT09by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSYmKHQ9by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSksIShcIm51bWJlclwiPT10eXBlb2YgdCYmdD49MCYmdDw9by5sZXZlbHMuU0lMRU5UKSl0aHJvd1wibG9nLnNldExldmVsKCkgY2FsbGVkIHdpdGggaW52YWxpZCBsZXZlbDogXCIrdDtpZihzPXQsITEhPT1uJiZmdW5jdGlvbihlKXt2YXIgdD0ocltlXXx8XCJzaWxlbnRcIikudG9VcHBlckNhc2UoKTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e3JldHVybiB2b2lkKHdpbmRvdy5sb2NhbFN0b3JhZ2VbbF09dCl9Y2F0Y2goZSl7fXRyeXt3aW5kb3cuZG9jdW1lbnQuY29va2llPWVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIit0K1wiO1wifWNhdGNoKGUpe319fSh0KSxjLmNhbGwobyx0LGUpLHR5cGVvZiBjb25zb2xlPT09YSYmdDxvLmxldmVscy5TSUxFTlQpcmV0dXJuXCJObyBjb25zb2xlIGF2YWlsYWJsZSBmb3IgbG9nZ2luZ1wifSxvLnNldERlZmF1bHRMZXZlbD1mdW5jdGlvbihlKXt1KCl8fG8uc2V0TGV2ZWwoZSwhMSl9LG8uZW5hYmxlQWxsPWZ1bmN0aW9uKGUpe28uc2V0TGV2ZWwoby5sZXZlbHMuVFJBQ0UsZSl9LG8uZGlzYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlNJTEVOVCxlKX07dmFyIGQ9dSgpO251bGw9PWQmJihkPW51bGw9PXQ/XCJXQVJOXCI6dCksby5zZXRMZXZlbChkLCExKX12YXIgZD1uZXcgdSx2PXt9O2QuZ2V0TG9nZ2VyPWZ1bmN0aW9uKGUpe2lmKFwic3ltYm9sXCIhPXR5cGVvZiBlJiZcInN0cmluZ1wiIT10eXBlb2YgZXx8XCJcIj09PWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcIllvdSBtdXN0IHN1cHBseSBhIG5hbWUgd2hlbiBjcmVhdGluZyBhIGxvZ2dlci5cIik7dmFyIGE9dltlXTtyZXR1cm4gYXx8KGE9dltlXT1uZXcgdShlLGQuZ2V0TGV2ZWwoKSxkLm1ldGhvZEZhY3RvcnkpKSxhfTt2YXIgYj10eXBlb2Ygd2luZG93IT09YT93aW5kb3cubG9nOnZvaWQgMDtyZXR1cm4gZC5ub0NvbmZsaWN0PWZ1bmN0aW9uKCl7cmV0dXJuIHR5cGVvZiB3aW5kb3chPT1hJiZ3aW5kb3cubG9nPT09ZCYmKHdpbmRvdy5sb2c9YiksZH0sZC5nZXRMb2dnZXJzPWZ1bmN0aW9uKCl7cmV0dXJuIHZ9LGQuZGVmYXVsdD1kLGR9KT9yLmNhbGwoYSx0LGEsZSk6cil8fChlLmV4cG9ydHM9bil9KCl9fSxhPXt9O2Z1bmN0aW9uIHQocil7dmFyIG49YVtyXTtpZih2b2lkIDAhPT1uKXJldHVybiBuLmV4cG9ydHM7dmFyIHM9YVtyXT17ZXhwb3J0czp7fX07cmV0dXJuIGVbcl0uY2FsbChzLmV4cG9ydHMscyxzLmV4cG9ydHMsdCkscy5leHBvcnRzfXQubj1lPT57dmFyIGE9ZSYmZS5fX2VzTW9kdWxlPygpPT5lLmRlZmF1bHQ6KCk9PmU7cmV0dXJuIHQuZChhLHthfSksYX0sdC5kPShlLGEpPT57Zm9yKHZhciByIGluIGEpdC5vKGEscikmJiF0Lm8oZSxyKSYmT2JqZWN0LmRlZmluZVByb3BlcnR5KGUscix7ZW51bWVyYWJsZTohMCxnZXQ6YVtyXX0pfSx0Lm89KGUsYSk9Pk9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChlLGEpO3ZhciByPXt9O3JldHVybigoKT0+e1widXNlIHN0cmljdFwiO3QuZChyLHtEeGZQYXJzZXI6KCk9PlR9KTtjbGFzcyBle2NvbnN0cnVjdG9yKGUpe3RoaXMuX3BvaW50ZXI9MCx0aGlzLl9lb2Y9ITEsdGhpcy5fZGF0YT1lfW5leHQoKXtpZighdGhpcy5oYXNOZXh0KCkpdGhyb3cgdGhpcy5fZW9mP25ldyBFcnJvcihcIkNhbm5vdCBjYWxsICduZXh0JyBhZnRlciBFT0YgZ3JvdXAgaGFzIGJlZW4gcmVhZFwiKTpuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBpbnB1dDogRU9GIGdyb3VwIG5vdCByZWFkIGJlZm9yZSBlbmQgb2YgZmlsZS4gRW5kZWQgb24gY29kZSBcIit0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKTtjb25zdCBlPXtjb2RlOnBhcnNlSW50KHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pfTtyZXR1cm4gdGhpcy5fcG9pbnRlcisrLGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXS50cmltKCkpLHRoaXMuX3BvaW50ZXIrKywwPT09ZS5jb2RlJiZcIkVPRlwiPT09ZS52YWx1ZSYmKHRoaXMuX2VvZj0hMCksdGhpcy5sYXN0UmVhZEdyb3VwPWUsZX1wZWVrKCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyKzFdLnRyaW0oKSksZX1yZXdpbmQoZT0xKXt0aGlzLl9wb2ludGVyPXRoaXMuX3BvaW50ZXItMiplfWhhc05leHQoKXtyZXR1cm4hKHRoaXMuX2VvZnx8dGhpcy5fcG9pbnRlcj50aGlzLl9kYXRhLmxlbmd0aC0yKX1pc0VPRigpe3JldHVybiB0aGlzLl9lb2Z9fWZ1bmN0aW9uIGEoZSxhKXtyZXR1cm4gZTw9OT9hOmU+PTEwJiZlPD01OT9wYXJzZUZsb2F0KGEpOmU+PTYwJiZlPD05OT9wYXJzZUludChhKTplPj0xMDAmJmU8PTEwOT9hOmU+PTExMCYmZTw9MTQ5P3BhcnNlRmxvYXQoYSk6ZT49MTYwJiZlPD0xNzk/cGFyc2VJbnQoYSk6ZT49MjEwJiZlPD0yMzk/cGFyc2VGbG9hdChhKTplPj0yNzAmJmU8PTI4OT9wYXJzZUludChhKTplPj0yOTAmJmU8PTI5OT9mdW5jdGlvbihlKXtpZihcIjBcIj09PWUpcmV0dXJuITE7aWYoXCIxXCI9PT1lKXJldHVybiEwO3Rocm93IFR5cGVFcnJvcihcIlN0cmluZyAnXCIrZStcIicgY2Fubm90IGJlIGNhc3QgdG8gQm9vbGVhbiB0eXBlXCIpfShhKTplPj0zMDAmJmU8PTM2OT9hOmU+PTM3MCYmZTw9Mzg5P3BhcnNlSW50KGEpOmU+PTM5MCYmZTw9Mzk5P2E6ZT49NDAwJiZlPD00MDk/cGFyc2VJbnQoYSk6ZT49NDEwJiZlPD00MTk/YTplPj00MjAmJmU8PTQyOT9wYXJzZUludChhKTplPj00MzAmJmU8PTQzOT9hOmU+PTQ0MCYmZTw9NDU5P3BhcnNlSW50KGEpOmU+PTQ2MCYmZTw9NDY5P3BhcnNlRmxvYXQoYSk6ZT49NDcwJiZlPD00ODF8fDk5OT09PWV8fGU+PTFlMyYmZTw9MTAwOT9hOmU+PTEwMTAmJmU8PTEwNTk/cGFyc2VGbG9hdChhKTplPj0xMDYwJiZlPD0xMDcxP3BhcnNlSW50KGEpOihjb25zb2xlLmxvZyhcIldBUk5JTkc6IEdyb3VwIGNvZGUgZG9lcyBub3QgaGF2ZSBhIGRlZmluZWQgdHlwZTogJWpcIix7Y29kZTplLHZhbHVlOmF9KSxhKX1jb25zdCBuPVswLDE2NzExNjgwLDE2Nzc2OTYwLDY1MjgwLDY1NTM1LDI1NSwxNjcxMTkzNSwxNjc3NzIxNSw4NDIxNTA0LDEyNjMyMjU2LDE2NzExNjgwLDE2NzQ0MzE5LDEzMzY5MzQ0LDEzMzk1NTU4LDEwMDI3MDA4LDEwMDQ2NTQwLDgzMjMwNzIsODMzOTI2Myw0OTgwNzM2LDQ5OTA1MDIsMTY3Mjc4MDgsMTY3NTI1MTEsMTMzODI0MDAsMTM0MDE5NTgsMTAwMzY3MzYsMTAwNTE0MDQsODMzMTAwOCw4MzQzMzU5LDQ5ODU2MDAsNDk5MjgwNiwxNjc0NDE5MiwxNjc2MDcwMywxMzM5NTQ1NiwxMzQwODYxNCwxMDA0NjQ2NCwxMDA1NjI2OCw4MzM5MjAwLDgzNDc0NTUsNDk5MDQ2NCw0OTk1MzY2LDE2NzYwNTc2LDE2NzY4ODk1LDEzNDA4NTEyLDEzNDE1MDE0LDEwMDU2MTkyLDEwMDYxMTMyLDgzNDczOTIsODM1MTU1MSw0OTk1MzI4LDQ5OTc2NzAsMTY3NzY5NjAsMTY3NzcwODcsMTM0MjE1NjgsMTM0MjE2NzAsMTAwMDAzODQsMTAwMDA0NjAsODM1NTU4NCw4MzU1NjQ3LDUwMDAxOTIsNTAwMDIzMCwxMjU4MjY1NiwxNDY3OTkzNSwxMDA3OTIzMiwxMTcxNzczNCw3NTEwMDE2LDg3NTUyNzYsNjI1ODQzMiw3MzA3MDcxLDM3NTUwMDgsNDM0NDg3MCw4Mzg4MzUyLDEyNTgyNzgzLDY3MzY4OTYsMTAwNzkzMzQsNTAxOTY0OCw3NTEwMDkyLDQxNjEyODAsNjI1ODQ5NSwyNTA5ODI0LDM3NTUwNDYsNDE5NDA0OCwxMDQ4NTYzMSwzMzk0NTYwLDgzNzUzOTgsMjUyOTI4MCw2MjY0OTA4LDIwNjQxMjgsNTIwOTkxOSwxMjY0NjQwLDMwOTk2ODYsNjUyODAsODM4ODQ3OSw1MjIyNCw2NzM2OTk4LDM4OTEyLDUwMTk3MjQsMzI1MTIsNDE2MTM0MywxOTQ1NiwyNTA5ODYyLDY1MzQzLDgzODg1MTEsNTIyNzUsNjczNzAyMywzODk1MCw1MDE5NzQzLDMyNTQzLDQxNjEzNTksMTk0NzUsMjUwOTg3MSw2NTQwNyw4Mzg4NTQzLDUyMzI2LDY3MzcwNDksMzg5ODgsNTAxOTc2MiwzMjU3NSw0MTYxMzc1LDE5NDk0LDI1MDk4ODEsNjU0NzEsODM4ODU3NSw1MjM3Nyw2NzM3MDc0LDM5MDI2LDUwMTk3ODEsMzI2MDcsNDE2MTM5MSwxOTUxMywyNTA5ODkwLDY1NTM1LDgzODg2MDcsNTI0MjgsNjczNzEwMCwzOTA2NCw1MDE5ODAwLDMyNjM5LDQxNjE0MDcsMTk1MzIsMjUwOTkwMCw0OTE1MSw4MzgwNDE1LDM5MzcyLDY3MzA0NDQsMjkzMzYsNTAxNDkzNiwyNDQ0Nyw0MTU3MzExLDE0NjY4LDI1MDczNDAsMzI3NjcsODM3MjIyMywyNjMxNiw2NzI0MDQ0LDE5NjA4LDUwMTAwNzIsMTYyNTUsNDE1MzIxNSw5ODA0LDI1MDUwMzYsMTYzODMsODM2NDAzMSwxMzI2MCw2NzE3Mzg4LDk4ODAsNTAwNTIwOCw4MDYzLDQxNDkxMTksNDk0MCwyNTAyNDc2LDI1NSw4MzU1ODM5LDIwNCw2NzEwOTg4LDE1Miw1MDAwMzQ0LDEyNyw0MTQ1MDIzLDc2LDI1MDAxNzIsNDEyOTAyMywxMDQ1Mjk5MSwzMzQyNTQwLDgzNDkzODgsMjQ5MDUyMCw2MjQ1NTI4LDIwMzE3NDMsNTE5MzU5OSwxMjQ1MjYwLDMwODk5OTYsODMyMzMyNywxMjU1MDE0Myw2Njg0ODc2LDEwMDUzMzI0LDQ5ODA4ODgsNzQ5MDcxMiw0MTI4ODk1LDYyNDIxNzUsMjQ5MDQ0NCwzNzQ1MzU2LDEyNTE3NjMxLDE0NjQ3Mjk1LDEwMDI3MjEyLDExNjkxNzI0LDc0NzEyNTYsODczNTg5Niw2MjI2MDQ3LDcyOTA3NTEsMzczNTYyOCw0MzM1MTgwLDE2NzExOTM1LDE2NzQ0NDQ3LDEzMzY5NTQ4LDEzMzk1NjYwLDk5NjE2MjQsOTk4MTA4MCw4MzIzMTk5LDgzMzkzMjcsNDk4MDgxMiw0OTkwNTQwLDE2NzExODcxLDE2NzQ0NDE1LDEzMzY5NDk3LDEzMzk1NjM0LDk5NjE1ODYsOTk4MTA2MSw4MzIzMTY3LDgzMzkzMTEsNDk4MDc5Myw0OTkwNTMwLDE2NzExODA3LDE2NzQ0MzgzLDEzMzY5NDQ2LDEzMzk1NjA5LDk5NjE1NDgsOTk4MTA0Miw4MzIzMTM1LDgzMzkyOTUsNDk4MDc3NCw0OTkwNTIxLDE2NzExNzQzLDE2NzQ0MzUxLDEzMzY5Mzk1LDEzMzk1NTgzLDk5NjE1MTAsOTk4MTAyMyw4MzIzMTAzLDgzMzkyNzksNDk4MDc1NSw0OTkwNTExLDMzNTU0NDMsNTk4NzE2Myw4Njg0Njc2LDExMzgyMTg5LDE0MDc5NzAyLDE2Nzc3MjE1XTtmdW5jdGlvbiBzKGUpe2NvbnN0IGE9e307ZS5yZXdpbmQoKTtsZXQgdD1lLm5leHQoKSxyPXQuY29kZTtpZihhLng9dC52YWx1ZSxyKz0xMCx0PWUubmV4dCgpLHQuY29kZSE9cil0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIityK1wiIGJ1dCBnb3QgXCIrdC5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXI/KGUucmV3aW5kKCksYSk6KGEuej10LnZhbHVlLGEpfWZ1bmN0aW9uIG8oZSxhLHQpe3N3aXRjaChhLmNvZGUpe2Nhc2UgMDplLnR5cGU9YS52YWx1ZTticmVhaztjYXNlIDU6ZS5oYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDY6ZS5saW5lVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgODplLmxheWVyPWEudmFsdWU7YnJlYWs7Y2FzZSA0ODplLmxpbmVUeXBlU2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDYwOmUudmlzaWJsZT0wPT09YS52YWx1ZTticmVhaztjYXNlIDYyOmUuY29sb3JJbmRleD1hLnZhbHVlLGUuY29sb3I9KHI9TWF0aC5hYnMoYS52YWx1ZSksbltyXSk7YnJlYWs7Y2FzZSA2NzplLmluUGFwZXJTcGFjZT0wIT09YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDEwMTpmb3IoOzAhPWEuY29kZTspYT10Lm5leHQoKTt0LnJld2luZCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDM0NzplLm1hdGVyaWFsT2JqZWN0SGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNzA6ZS5saW5ld2VpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MjA6ZS5jb2xvcj1hLnZhbHVlO2JyZWFrO2Nhc2UgMWUzOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzPWUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3N8fFtdLGUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3MucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDEwMDE6ZS5leHRlbmRlZERhdGE9ZS5leHRlbmRlZERhdGF8fHt9LGUuZXh0ZW5kZWREYXRhLmFwcGxpY2F0aW9uTmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6cmV0dXJuITF9dmFyIHI7cmV0dXJuITB9Y2xhc3MgY3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIjNERkFDRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPWwoZSxhKSxhPWUubGFzdFJlYWRHcm91cDticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIGwoZSxhKXt2YXIgdD1bXSxyPSExLG49ITE7Zm9yKGxldCBvPTA7bzw9NDtvKyspe2Zvcih2YXIgcz17fTshZS5pc0VPRigpJiYwIT09YS5jb2RlJiYhbjspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6Y2FzZSAxMTpjYXNlIDEyOmNhc2UgMTM6aWYocil7bj0hMDtjb250aW51ZX1zLng9YS52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6Y2FzZSAyMTpjYXNlIDIyOmNhc2UgMjM6cy55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDpjYXNlIDMxOmNhc2UgMzI6Y2FzZSAzMzpzLno9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiB0fWE9ZS5uZXh0KCl9dC5wdXNoKHMpLHI9ITEsbj0hMX1yZXR1cm4gZS5yZXdpbmQoKSx0fWNsYXNzIGl7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBUkNcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOnQuZW5kQW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZSx0LmFuZ2xlTGVuZ3RoPXQuZW5kQW5nbGUtdC5zdGFydEFuZ2xlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgdXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkFUVERFRlwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZSxzY2FsZToxLHRleHRTdHlsZTpcIlNUQU5EQVJEXCJ9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQudGFnPWEudmFsdWU7YnJlYWs7Y2FzZSAzOnQucHJvbXB0PWEudmFsdWU7YnJlYWs7Y2FzZSA3OnQudGV4dFN0eWxlPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnN0YXJ0UG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQuZW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDUxOnQub2JsaXF1ZUFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LmludmlzaWJsZT0hISgxJmEudmFsdWUpLHQuY29uc3RhbnQ9ISEoMiZhLnZhbHVlKSx0LnZlcmlmaWNhdGlvblJlcXVpcmVkPSEhKDQmYS52YWx1ZSksdC5wcmVzZXQ9ISEoOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOnQuYmFja3dhcmRzPSEhKDImYS52YWx1ZSksdC5taXJyb3JlZD0hISg0JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzI6dC5ob3Jpem9udGFsSnVzdGlmaWNhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5maWVsZExlbmd0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC52ZXJ0aWNhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGR7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJDSVJDTEVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOmNvbnN0IHI9TWF0aC5QSS8xODAqYS52YWx1ZTtyPHQuc3RhcnRBbmdsZT90LmFuZ2xlTGVuZ3RoPXIrMipNYXRoLlBJLXQuc3RhcnRBbmdsZTp0LmFuZ2xlTGVuZ3RoPXItdC5zdGFydEFuZ2xlLHQuZW5kQW5nbGU9cjticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJESU1FTlNJT05cIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0LmJsb2NrPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LmFuY2hvclBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1pZGRsZU9mVGV4dD1zKGUpO2JyZWFrO2Nhc2UgMTI6dC5pbnNlcnRpb25Qb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5saW5lYXJPckFuZ3VsYXJQb2ludDE9cyhlKTticmVhaztjYXNlIDE0OnQubGluZWFyT3JBbmd1bGFyUG9pbnQyPXMoZSk7YnJlYWs7Y2FzZSAxNTp0LmRpYW1ldGVyT3JSYWRpdXNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTY6dC5hcmNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNzA6dC5kaW1lbnNpb25UeXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5hY3R1YWxNZWFzdXJlbWVudD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuYW5nbGU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGJ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJFTExJUFNFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1ham9yQXhpc0VuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmF4aXNSYXRpbz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC5zdGFydEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LmVuZEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgcHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIklOU0VSVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC54U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDQyOnQueVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mzp0LnpTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5jb2x1bW5Db3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5yb3dDb3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDQ6dC5jb2x1bW5TcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSA0NTp0LnJvd1NwYWNpbmc9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC52ZXJ0aWNlcy51bnNoaWZ0KHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC52ZXJ0aWNlcy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBre2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTFdQT0xZTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtsZXQgcj0wO2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDM4OnQuZWxldmF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAzOTp0LmRlcHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA5MDpyPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPXgocixlKTticmVhaztjYXNlIDQzOjAhPT1hLnZhbHVlJiYodC53aWR0aD1hLnZhbHVlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIHgoZSxhKXtpZighZXx8ZTw9MCl0aHJvdyBFcnJvcihcIm4gbXVzdCBiZSBncmVhdGVyIHRoYW4gMCB2ZXJ0aWNpZXNcIik7Y29uc3QgdD1bXTtsZXQgcj0hMSxuPSExLHM9YS5sYXN0UmVhZEdyb3VwO2ZvcihsZXQgbz0wO288ZTtvKyspe2NvbnN0IGU9e307Zm9yKDshYS5pc0VPRigpJiYwIT09cy5jb2RlJiYhbjspe3N3aXRjaChzLmNvZGUpe2Nhc2UgMTA6aWYocil7bj0hMDtjb250aW51ZX1lLng9cy52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6ZS55PXMudmFsdWU7YnJlYWs7Y2FzZSAzMDplLno9cy52YWx1ZTticmVhaztjYXNlIDQwOmUuc3RhcnRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDE6ZS5lbmRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDI6MCE9cy52YWx1ZSYmKGUuYnVsZ2U9cy52YWx1ZSk7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gYS5yZXdpbmQoKSxyJiZ0LnB1c2goZSksYS5yZXdpbmQoKSx0fXM9YS5uZXh0KCl9dC5wdXNoKGUpLHI9ITEsbj0hMX1yZXR1cm4gYS5yZXdpbmQoKSx0fWNsYXNzIGh7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJNVEVYVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzOmNhc2UgMTp0LnRleHQ/dC50ZXh0Kz1hLnZhbHVlOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5kaXJlY3Rpb25WZWN0b3I9cyhlKTticmVhaztjYXNlIDQwOnQuaGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LndpZHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5kcmF3aW5nRGlyZWN0aW9uPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB5e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9JTlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZ3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlZFUlRFWFwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC54PWEudmFsdWU7YnJlYWs7Y2FzZSAyMDp0Lnk9YS52YWx1ZTticmVhaztjYXNlIDMwOnQuej1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDQyOjAhPWEudmFsdWUmJih0LmJ1bGdlPWEudmFsdWUpO2JyZWFrO2Nhc2UgNzA6dC5jdXJ2ZUZpdHRpbmdWZXJ0ZXg9MCE9KDEmYS52YWx1ZSksdC5jdXJ2ZUZpdFRhbmdlbnQ9MCE9KDImYS52YWx1ZSksdC5zcGxpbmVWZXJ0ZXg9MCE9KDgmYS52YWx1ZSksdC5zcGxpbmVDb250cm9sUG9pbnQ9MCE9KDE2JmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVWZXJ0ZXg9MCE9KDMyJmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVNZXNoPTAhPSg2NCZhLnZhbHVlKSx0LnBvbHlmYWNlTWVzaFZlcnRleD0wIT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNTA6YnJlYWs7Y2FzZSA3MTp0LmZhY2VBPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmZhY2VCPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LmZhY2VDPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0LmZhY2VEPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBFe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMjA6Y2FzZSAzMDpicmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDpjYXNlIDQxOmJyZWFrO2Nhc2UgNzA6dC5zaGFwZT0wIT0oMSZhLnZhbHVlKSx0LmluY2x1ZGVzQ3VydmVGaXRWZXJ0aWNlcz0wIT0oMiZhLnZhbHVlKSx0LmluY2x1ZGVzU3BsaW5lRml0VmVydGljZXM9MCE9KDQmYS52YWx1ZSksdC5pczNkUG9seWxpbmU9MCE9KDgmYS52YWx1ZSksdC5pczNkUG9seWdvbk1lc2g9MCE9KDE2JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoQ2xvc2VkPTAhPSgzMiZhLnZhbHVlKSx0LmlzUG9seWZhY2VNZXNoPTAhPSg2NCZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOmNhc2UgNzI6Y2FzZSA3MzpjYXNlIDc0OmNhc2UgNzU6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHQudmVydGljZXM9ZnVuY3Rpb24oZSxhKXtjb25zdCB0PW5ldyBnLHI9W107Zm9yKDshZS5pc0VPRigpOylpZigwPT09YS5jb2RlKWlmKFwiVkVSVEVYXCI9PT1hLnZhbHVlKXIucHVzaCh0LnBhcnNlRW50aXR5KGUsYSkpLGE9ZS5sYXN0UmVhZEdyb3VwO2Vsc2UgaWYoXCJTRVFFTkRcIj09PWEudmFsdWUpe3coZSxhKTticmVha31yZXR1cm4gcn0oZSxhKSx0fX1mdW5jdGlvbiB3KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT1hLmNvZGU7KW8odCxhLGUpLGE9ZS5uZXh0KCk7cmV0dXJuIHR9Y2xhc3MgbXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNPTElEXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUscG9pbnRzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnBvaW50c1swXT1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5wb2ludHNbMV09cyhlKTticmVhaztjYXNlIDEyOnQucG9pbnRzWzJdPXMoZSk7YnJlYWs7Y2FzZSAxMzp0LnBvaW50c1szXT1zKGUpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBGe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiU1BMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY29udHJvbFBvaW50c3x8KHQuY29udHJvbFBvaW50cz1bXSksdC5jb250cm9sUG9pbnRzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAxMTp0LmZpdFBvaW50c3x8KHQuZml0UG9pbnRzPVtdKSx0LmZpdFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTI6dC5zdGFydFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDEzOnQuZW5kVGFuZ2VudD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5rbm90VmFsdWVzfHwodC5rbm90VmFsdWVzPVtdKSx0Lmtub3RWYWx1ZXMucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDcwOjAhPSgxJmEudmFsdWUpJiYodC5jbG9zZWQ9ITApLDAhPSgyJmEudmFsdWUpJiYodC5wZXJpb2RpYz0hMCksMCE9KDQmYS52YWx1ZSkmJih0LnJhdGlvbmFsPSEwKSwwIT0oOCZhLnZhbHVlKSYmKHQucGxhbmFyPSEwKSwwIT0oMTYmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCx0LmxpbmVhcj0hMCk7YnJlYWs7Y2FzZSA3MTp0LmRlZ3JlZU9mU3BsaW5lQ3VydmU9YS52YWx1ZTticmVhaztjYXNlIDcyOnQubnVtYmVyT2ZLbm90cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5udW1iZXJPZkNvbnRyb2xQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDc0OnQubnVtYmVyT2ZGaXRQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0Lm5vcm1hbFZlY3Rvcj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgUHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5oYWxpZ249YS52YWx1ZTticmVhaztjYXNlIDczOnQudmFsaWduPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX12YXIgTj10KDQzKSxPPXQubihOKTtPKCkuc2V0TGV2ZWwoXCJlcnJvclwiKTtjbGFzcyBUe2NvbnN0cnVjdG9yKCl7dmFyIGU7dGhpcy5fZW50aXR5SGFuZGxlcnM9e30sKGU9dGhpcykucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGMpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGQpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGIpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHApLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGspLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGgpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKG0pLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKFApfXBhcnNlKGUpe3JldHVyblwic3RyaW5nXCI9PXR5cGVvZiBlP3RoaXMuX3BhcnNlKGUpOihjb25zb2xlLmVycm9yKFwiQ2Fubm90IHJlYWQgZHhmIHNvdXJjZSBvZiB0eXBlIGBcIit0eXBlb2YgZSksbnVsbCl9cmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGUpe2NvbnN0IGE9bmV3IGU7dGhpcy5fZW50aXR5SGFuZGxlcnNbYS5Gb3JFbnRpdHlOYW1lXT1hfXBhcnNlU3luYyhlKXtyZXR1cm4gdGhpcy5wYXJzZShlKX1wYXJzZVN0cmVhbShlKXtsZXQgYT1cIlwiO2NvbnN0IHQ9dGhpcztyZXR1cm4gbmV3IFByb21pc2UoKChyLG4pPT57ZS5vbihcImRhdGFcIiwoZT0+e2ErPWV9KSksZS5vbihcImVuZFwiLCgoKT0+e3RyeXtyKHQuX3BhcnNlKGEpKX1jYXRjaChlKXtuKGUpfX0pKSxlLm9uKFwiZXJyb3JcIiwoZT0+e24oZSl9KSl9KSl9X3BhcnNlKGEpe2NvbnN0IHQ9e307bGV0IHI9MDtjb25zdCBzPWEuc3BsaXQoL1xcclxcbnxcXHJ8XFxuL2cpLG89bmV3IGUocyk7aWYoIW8uaGFzTmV4dCgpKXRocm93IEVycm9yKFwiRW1wdHkgZmlsZVwiKTtjb25zdCBjPXRoaXM7bGV0IGw7ZnVuY3Rpb24gaSgpe2xldCBlPW51bGwsYT1udWxsO2NvbnN0IHQ9e307Zm9yKGw9by5uZXh0KCk7Oyl7aWYoTChsLDAsXCJFTkRTRUNcIikpe2UmJih0W2VdPWEpO2JyZWFrfTk9PT1sLmNvZGU/KGUmJih0W2VdPWEpLGU9bC52YWx1ZSk6MTA9PT1sLmNvZGU/YT17eDpsLnZhbHVlfToyMD09PWwuY29kZT9hLnk9bC52YWx1ZTozMD09PWwuY29kZT9hLno9bC52YWx1ZTphPWwudmFsdWUsbD1vLm5leHQoKX1yZXR1cm4gbD1vLm5leHQoKSx0fWZ1bmN0aW9uIHUoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KWlmKEwobCwwLFwiQkxPQ0tcIikpe08oKS5kZWJ1ZyhcImJsb2NrIHtcIik7Y29uc3QgYT1kKCk7TygpLmRlYnVnKFwifVwiKSxoKGEpLGEubmFtZT9lW2EubmFtZV09YTpPKCkuZXJyb3IoJ2Jsb2NrIHdpdGggaGFuZGxlIFwiJythLmhhbmRsZSsnXCIgaXMgbWlzc2luZyBhIG5hbWUuJyl9ZWxzZSBTKGwpLGw9by5uZXh0KCk7cmV0dXJuIGV9ZnVuY3Rpb24gZCgpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWU7KXtzd2l0Y2gobC5jb2RlKXtjYXNlIDE6ZS54cmVmUGF0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyOmUubmFtZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOmUubmFtZTI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTplLmhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA4OmUubGF5ZXI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6ZS5wb3NpdGlvbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2NzplLnBhcGVyU3BhY2U9ISghbC52YWx1ZXx8MSE9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOjAhPWwudmFsdWUmJihlLnR5cGU9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDppZihcIkVOREJMS1wiPT1sLnZhbHVlKWJyZWFrO2UuZW50aXRpZXM9ayghMCk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9aWYoTChsLDAsXCJFTkRCTEtcIikpe2w9by5uZXh0KCk7YnJlYWt9fXJldHVybiBlfWZ1bmN0aW9uIHYoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KUwobCwwLFwiVEFCTEVcIik/KGw9by5uZXh0KCksZltsLnZhbHVlXT8oTygpLmRlYnVnKGwudmFsdWUrXCIgVGFibGUge1wiKSxlW2ZbbC52YWx1ZV0udGFibGVOYW1lXT1wKGwpLE8oKS5kZWJ1ZyhcIn1cIikpOk8oKS5kZWJ1ZyhcIlVuaGFuZGxlZCBUYWJsZSBcIitsLnZhbHVlKSk6bD1vLm5leHQoKTtyZXR1cm4gbD1vLm5leHQoKSxlfWNvbnN0IGI9XCJFTkRUQUJcIjtmdW5jdGlvbiBwKGUpe2NvbnN0IGE9ZltlLnZhbHVlXSx0PXt9O2xldCByPTA7Zm9yKGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDU6dC5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOnQub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTAwOlwiQWNEYlN5bWJvbFRhYmxlXCI9PT1sLnZhbHVlfHxTKGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDpyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6bC52YWx1ZT09PWEuZHhmU3ltYm9sTmFtZT90W2EudGFibGVSZWNvcmRzUHJvcGVydHldPWEucGFyc2VUYWJsZVJlY29yZHMoKTooUyhsKSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1jb25zdCBuPXRbYS50YWJsZVJlY29yZHNQcm9wZXJ0eV07aWYobil7bGV0IGU9bi5jb25zdHJ1Y3Rvcj09PUFycmF5P24ubGVuZ3RoOlwib2JqZWN0XCI9PXR5cGVvZiBuP09iamVjdC5rZXlzKG4pLmxlbmd0aDp2b2lkIDA7ciE9PWUmJk8oKS53YXJuKFwiUGFyc2VkIFwiK2UrXCIgXCIrYS5keGZTeW1ib2xOYW1lK1wiJ3MgYnV0IGV4cGVjdGVkIFwiK3IpfXJldHVybiBsPW8ubmV4dCgpLHR9Y29uc3QgZj17VlBPUlQ6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5Olwidmlld1BvcnRzXCIsdGFibGVOYW1lOlwidmlld1BvcnRcIixkeGZTeW1ib2xOYW1lOlwiVlBPUlRcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9W107bGV0IGE9e307Zm9yKE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksbD1vLm5leHQoKTshTChsLDAsYik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjphLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6YS5sb3dlckxlZnRDb3JuZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTE6YS51cHBlclJpZ2h0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEyOmEuY2VudGVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEzOmEuc25hcEJhc2VQb2ludD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNDphLnNuYXBTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE1OmEuZ3JpZFNwYWNpbmc9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTY6YS52aWV3RGlyZWN0aW9uRnJvbVRhcmdldD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNzphLnZpZXdUYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDI6YS5sZW5zTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQzOmEuZnJvbnRDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ0OmEuYmFja0NsaXBwaW5nUGxhbmU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDU6YS52aWV3SGVpZ2h0PWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUwOmEuc25hcFJvdGF0aW9uQW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTE6YS52aWV3VHdpc3RBbmdsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3OTphLm9ydGhvZ3JhcGhpY1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEwOmEudWNzT3JpZ2luPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMTphLnVjc1hBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMjphLnVjc1lBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5yZW5kZXJNb2RlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI4MTphLmRlZmF1bHRMaWdodGluZ1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjkyOmEuZGVmYXVsdExpZ2h0aW5nT249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmEub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjM6Y2FzZSA0MjE6Y2FzZSA0MzE6YS5hbWJpZW50Q29sb3I9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIlZQT1JUXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksTygpLmRlYnVnKFwiVmlld1BvcnQge1wiKSxhPXt9LGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGUucHVzaChhKSxlfX0sTFRZUEU6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGluZVR5cGVzXCIsdGFibGVOYW1lOlwibGluZVR5cGVcIixkeGZTeW1ib2xOYW1lOlwiTFRZUEVcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fSxyPTA7Zm9yKE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTshTChsLDAsXCJFTkRUQUJcIik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9bC52YWx1ZSxhPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDM6dC5kZXNjcmlwdGlvbj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MzpyPWwudmFsdWUscj4wJiYodC5wYXR0ZXJuPVtdKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDA6dC5wYXR0ZXJuTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ5OnQucGF0dGVybi5wdXNoKGwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOk8oKS5kZWJ1ZyhcIn1cIikscj4wJiZyIT09dC5wYXR0ZXJuLmxlbmd0aCYmTygpLndhcm4oXCJsZW5ndGhzIGRvIG5vdCBtYXRjaCBvbiBMVFlQRSBwYXR0ZXJuXCIpLGVbYV09dCx0PXt9LE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTticmVhaztkZWZhdWx0Omw9by5uZXh0KCl9cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LGV9fSxMQVlFUjp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJsYXllcnNcIix0YWJsZU5hbWU6XCJsYXllclwiLGR4ZlN5bWJvbE5hbWU6XCJMQVlFUlwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT17fTtsZXQgYSx0PXt9O2ZvcihPKCkuZGVidWcoXCJMYXllciB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2Mjp0LnZpc2libGU9bC52YWx1ZT49MCx0LmNvbG9ySW5kZXg9TWF0aC5hYnMobC52YWx1ZSksdC5jb2xvcj0ocj10LmNvbG9ySW5kZXgsbltyXSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOnQuZnJvemVuPTAhPSgxJmwudmFsdWUpfHwwIT0oMiZsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIkxBWUVSXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsTygpLmRlYnVnKFwiTGF5ZXIge1wiKSx0PXt9LGE9dm9pZCAwLGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXZhciByO3JldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX19O2Z1bmN0aW9uIGsoZSl7Y29uc3QgYT1bXSx0PWU/XCJFTkRCTEtcIjpcIkVORFNFQ1wiO2ZvcihlfHwobD1vLm5leHQoKSk7OylpZigwPT09bC5jb2RlKXtpZihsLnZhbHVlPT09dClicmVhaztjb25zdCBlPWMuX2VudGl0eUhhbmRsZXJzW2wudmFsdWVdO2lmKG51bGw9PWUpe08oKS53YXJuKFwiVW5oYW5kbGVkIGVudGl0eSBcIitsLnZhbHVlKSxsPW8ubmV4dCgpO2NvbnRpbnVlfXtPKCkuZGVidWcobC52YWx1ZStcIiB7XCIpO2NvbnN0IHQ9ZS5wYXJzZUVudGl0eShvLGwpO2w9by5sYXN0UmVhZEdyb3VwLE8oKS5kZWJ1ZyhcIn1cIiksaCh0KSxhLnB1c2godCl9fWVsc2UgbD1vLm5leHQoKTtyZXR1cm5cIkVORFNFQ1wiPT10JiYobD1vLm5leHQoKSksYX1mdW5jdGlvbiB4KGUpe2NvbnN0IGE9e307bGV0IHQ9ZS5jb2RlO2lmKGEueD1lLnZhbHVlLHQrPTEwLChlPW8ubmV4dCgpKS5jb2RlIT10KXRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGNvZGUgZm9yIHBvaW50IHZhbHVlIHRvIGJlIFwiK3QrXCIgYnV0IGdvdCBcIitlLmNvZGUrXCIuXCIpO3JldHVybiBhLnk9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dD8oby5yZXdpbmQoKSxhKTooYS56PWUudmFsdWUsYSl9ZnVuY3Rpb24gaChlKXtpZighZSl0aHJvdyBuZXcgVHlwZUVycm9yKFwiZW50aXR5IGNhbm5vdCBiZSB1bmRlZmluZWQgb3IgbnVsbFwiKTtlLmhhbmRsZXx8KGUuaGFuZGxlPXIrKyl9cmV0dXJuIGZ1bmN0aW9uKCl7Zm9yKGw9by5uZXh0KCk7IW8uaXNFT0YoKTspaWYoMD09PWwuY29kZSYmXCJTRUNUSU9OXCI9PT1sLnZhbHVlKXtpZihsPW8ubmV4dCgpLDIhPT1sLmNvZGUpe2NvbnNvbGUuZXJyb3IoXCJVbmV4cGVjdGVkIGNvZGUgJXMgYWZ0ZXIgMDpTRUNUSU9OXCIsRChsKSksbD1vLm5leHQoKTtjb250aW51ZX1cIkhFQURFUlwiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBIRUFERVJcIiksdC5oZWFkZXI9aSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiQkxPQ0tTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEJMT0NLU1wiKSx0LmJsb2Nrcz11KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFTlRJVElFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBFTlRJVElFU1wiKSx0LmVudGl0aWVzPWsoITEpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiVEFCTEVTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IFRBQkxFU1wiKSx0LnRhYmxlcz12KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFT0ZcIj09PWwudmFsdWU/TygpLmRlYnVnKFwiRU9GXCIpOk8oKS53YXJuKFwiU2tpcHBpbmcgc2VjdGlvbiAnJXMnXCIsbC52YWx1ZSl9ZWxzZSBsPW8ubmV4dCgpfSgpLHR9fWZ1bmN0aW9uIEwoZSxhLHQpe3JldHVybiBlLmNvZGU9PT1hJiZlLnZhbHVlPT09dH1mdW5jdGlvbiBTKGUpe08oKS5kZWJ1ZyhcInVuaGFuZGxlZCBncm91cCBcIitEKGUpKX1mdW5jdGlvbiBEKGUpe3JldHVybiBlLmNvZGUrXCI6XCIrZS52YWx1ZX19KSgpLHIuRHhmUGFyc2VyfSkoKX0pKTsiLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBkaWFsb2csIGlwY01haW4gfSBmcm9tIFwiZWxlY3Ryb25cIjtcbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIjtcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiO1xuaW1wb3J0IHsgYW5hbHl6ZURyYXdpbmcsIGxpc3RNb2RlbHMgfSBmcm9tIFwiLi96ZW5cIjtcbmltcG9ydCB7IGluaXRVcGRhdGVyIH0gZnJvbSBcIi4vdXBkYXRlclwiO1xuaW1wb3J0IHsgYW5hbHl6ZUR4ZiB9IGZyb20gXCIuLi9zcmMvY29yZS9keGZcIjtcbmltcG9ydCB7XG4gIGNyZWF0ZVNjaGVtYSxcbiAgZ2V0U2V0dGluZ3MsXG4gIHNhdmVTZXR0aW5ncyxcbiAgbGlzdEhpc3RvcnksXG4gIHNhdmVDYWxjdWxhdGlvbixcbiAgdXBkYXRlQ2FsY3VsYXRpb24sXG4gIGRlbGV0ZUNhbGN1bGF0aW9uLFxuICB0eXBlIERiLFxufSBmcm9tIFwiLi4vc3JjL2NvcmUvc3RvcmVcIjtcblxuY29uc3QgaXNEZXYgPSAhIXByb2Nlc3MuZW52LlZJVEVfREVWO1xuXG5sZXQgZGI6IERiIHwgbnVsbCA9IG51bGw7XG5sZXQgd2luOiBCcm93c2VyV2luZG93IHwgbnVsbCA9IG51bGw7XG5cbmZ1bmN0aW9uIG9wZW5EYigpOiBEYiB7XG4gIGlmIChkYikgcmV0dXJuIGRiO1xuICBkYiA9IHBhdGguam9pbihhcHAuZ2V0UGF0aChcInVzZXJEYXRhXCIpLCBcInJhc2NoZXQuanNvblwiKTtcbiAgY3JlYXRlU2NoZW1hKGRiKTtcbiAgcmV0dXJuIGRiO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJJcGMoKTogdm9pZCB7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6Z2V0XCIsICgpID0+IGdldFNldHRpbmdzKG9wZW5EYigpLCB7IG1hc2tLZXk6IHRydWUgfSkpO1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOnNldFwiLCAoX2UsIHMpID0+IHtcbiAgICBzYXZlU2V0dGluZ3Mob3BlbkRiKCksIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5Omxpc3RcIiwgKCkgPT4gbGlzdEhpc3Rvcnkob3BlbkRiKCkpKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnNhdmVcIiwgKF9lLCBjKSA9PiB7XG4gICAgc2F2ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBjKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTp1cGRhdGVcIiwgKF9lLCBjKSA9PiB7XG4gICAgdXBkYXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OmRlbGV0ZVwiLCAoX2UsIGlkKSA9PiB7XG4gICAgZGVsZXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGlkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6bW9kZWxzXCIsIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBrZXkgPSBnZXRTZXR0aW5ncyhvcGVuRGIoKSkuYXBpS2V5O1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4geyBtb2RlbHM6IGF3YWl0IGxpc3RNb2RlbHMoa2V5KSwgZXJyb3I6IG51bGwgfTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHJldHVybiB7IG1vZGVsczogW10sIGVycm9yOiAoZXJyIGFzIEVycm9yKS5tZXNzYWdlIH07XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTphbmFseXplXCIsIGFzeW5jIChfZSwgcGF5bG9hZDogeyBpbWFnZXM6IHN0cmluZ1tdIH0pID0+IHtcbiAgICBjb25zdCBzID0gZ2V0U2V0dGluZ3Mob3BlbkRiKCkpO1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgYW5hbHl6ZURyYXdpbmcoe1xuICAgICAgICBrZXk6IHMuYXBpS2V5LFxuICAgICAgICBtb2RlbDogcy5tb2RlbCxcbiAgICAgICAgaW1hZ2VzOiBwYXlsb2FkLmltYWdlcyxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiZHhmOm1ldHJpY3NcIiwgKF9lLCB0ZXh0OiBzdHJpbmcpID0+IHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGFuYWx5emVEeGYodGV4dCk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoKGVyciBhcyBFcnJvcikubWVzc2FnZSk7XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJleHBvcnQ6cGRmXCIsIGFzeW5jIChfZSwgcGF5bG9hZDogeyBodG1sOiBzdHJpbmc7IHN1Z2dlc3RlZE5hbWU6IHN0cmluZyB9KSA9PiB7XG4gICAgaWYgKCF3aW4pIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRVx1MDQzQVx1MDQzRFx1MDQzRSBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDNFXCIpO1xuICAgIGNvbnN0IHNhZmUgPSBwYXlsb2FkLnN1Z2dlc3RlZE5hbWUucmVwbGFjZSgvW1xcXFwvOio/XCI8PnxdL2csIFwiIFwiKS50cmltKCkgfHwgXCJcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDIucGRmXCI7XG4gICAgY29uc3QgeyBjYW5jZWxlZCwgZmlsZVBhdGggfSA9IGF3YWl0IGRpYWxvZy5zaG93U2F2ZURpYWxvZyh3aW4sIHtcbiAgICAgIGRlZmF1bHRQYXRoOiBwYXRoLmpvaW4oYXBwLmdldFBhdGgoXCJkb2N1bWVudHNcIiksIGAke3NhZmV9LnBkZmApLFxuICAgICAgZmlsdGVyczogW3sgbmFtZTogXCJQREZcIiwgZXh0ZW5zaW9uczogW1wicGRmXCJdIH1dLFxuICAgIH0pO1xuICAgIGlmIChjYW5jZWxlZCB8fCAhZmlsZVBhdGgpIHJldHVybiB7IHBhdGg6IG51bGwgfTtcbiAgICBjb25zdCBwZGZXaW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgICBzaG93OiBmYWxzZSxcbiAgICAgIHdlYlByZWZlcmVuY2VzOiB7IG9mZnNjcmVlbjogdHJ1ZSB9LFxuICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBwZGZXaW4ubG9hZFVSTChcbiAgICAgICAgYGRhdGE6dGV4dC9odG1sO2NoYXJzZXQ9dXRmLTgsJHtlbmNvZGVVUklDb21wb25lbnQocGF5bG9hZC5odG1sKX1gLFxuICAgICAgKTtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHBkZldpbi53ZWJDb250ZW50cy5wcmludFRvUERGKHsgcHJpbnRCYWNrZ3JvdW5kOiB0cnVlLCBwYWdlU2l6ZTogXCJBNFwiIH0pO1xuICAgICAgZnMud3JpdGVGaWxlU3luYyhmaWxlUGF0aCwgQnVmZmVyLmZyb20ocmVzKSk7XG4gICAgICByZXR1cm4geyBwYXRoOiBmaWxlUGF0aCB9O1xuICAgIH0gZmluYWxseSB7XG4gICAgICBwZGZXaW4uZGVzdHJveSgpO1xuICAgIH1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVdpbmRvdygpIHtcbiAgd2luID0gbmV3IEJyb3dzZXJXaW5kb3coe1xuICAgIHdpZHRoOiAxMjgwLFxuICAgIGhlaWdodDogODAwLFxuICAgIG1pbldpZHRoOiAxMDAwLFxuICAgIG1pbkhlaWdodDogNjQwLFxuICAgIGJhY2tncm91bmRDb2xvcjogXCIjMTcyMzFFXCIsXG4gICAgYXV0b0hpZGVNZW51QmFyOiB0cnVlLFxuICAgIHdlYlByZWZlcmVuY2VzOiB7XG4gICAgICBwcmVsb2FkOiBwYXRoLmpvaW4oX19kaXJuYW1lLCBcInByZWxvYWQuY2pzXCIpLFxuICAgICAgY29udGV4dElzb2xhdGlvbjogdHJ1ZSxcbiAgICAgIG5vZGVJbnRlZ3JhdGlvbjogZmFsc2UsXG4gICAgfSxcbiAgfSk7XG5cbiAgaWYgKGlzRGV2KSB7XG4gICAgd2luLmxvYWRVUkwoXCJodHRwOi8vbG9jYWxob3N0OjUxNzNcIik7XG4gICAgd2luLndlYkNvbnRlbnRzLm9wZW5EZXZUb29scyh7IG1vZGU6IFwiZGV0YWNoXCIgfSk7XG4gIH0gZWxzZSB7XG4gICAgd2luLmxvYWRGaWxlKHBhdGguam9pbihfX2Rpcm5hbWUsIFwiLi5cIiwgXCJkaXN0XCIsIFwiaW5kZXguaHRtbFwiKSk7XG4gIH1cbn1cblxuYXBwLndoZW5SZWFkeSgpLnRoZW4oKCkgPT4ge1xuICByZWdpc3RlcklwYygpO1xuICBpbml0VXBkYXRlcigpO1xuICBjcmVhdGVXaW5kb3coKTtcbiAgYXBwLm9uKFwiYWN0aXZhdGVcIiwgKCkgPT4ge1xuICAgIGlmIChCcm93c2VyV2luZG93LmdldEFsbFdpbmRvd3MoKS5sZW5ndGggPT09IDApIGNyZWF0ZVdpbmRvdygpO1xuICB9KTtcbn0pO1xuXG5hcHAub24oXCJ3aW5kb3ctYWxsLWNsb3NlZFwiLCAoKSA9PiB7XG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSBcImRhcndpblwiKSBhcHAucXVpdCgpO1xufSk7XG4iLCAiaW1wb3J0IHR5cGUgeyBEcmF3aW5nRGF0YSB9IGZyb20gXCIuLi9zcmMvY29yZS90eXBlc1wiO1xuXG5jb25zdCBCQVNFX1VSTCA9IFwiaHR0cHM6Ly9vcGVuY29kZS5haS96ZW4vZ28vdjFcIjtcbmNvbnN0IFNFU1NJT05fSUQgPSBcInJhc2NoZXQtYXBwXCI7XG5cbmZ1bmN0aW9uIGhlYWRlcnMoa2V5OiBzdHJpbmcpOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+IHtcbiAgcmV0dXJuIHtcbiAgICBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7a2V5fWAsXG4gICAgXCJ4LW9wZW5jb2RlLXNlc3Npb25cIjogU0VTU0lPTl9JRCxcbiAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY2FsbDxUPih1cmw6IHN0cmluZywgaW5pdDogUmVxdWVzdEluaXQsIHJldHJpZXMgPSAxKTogUHJvbWlzZTxUPiB7XG4gIGxldCByZXM6IFJlc3BvbnNlO1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgOyBhdHRlbXB0KyspIHtcbiAgICB0cnkge1xuICAgICAgcmVzID0gYXdhaXQgZmV0Y2godXJsLCBpbml0KTtcbiAgICAgIGJyZWFrO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc3QgZSA9IGVyciBhcyBFcnJvcjtcbiAgICAgIGlmIChlLm5hbWUgPT09IFwiVGltZW91dEVycm9yXCIgfHwgZS5uYW1lID09PSBcIkFib3J0RXJyb3JcIikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDM2XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0MThcdTA0MTggKFx1MDQ0Mlx1MDQzMFx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQ0M1x1MDQ0MiAyIFx1MDQzQ1x1MDQzOFx1MDQzRCkuIFx1MDQxRlx1MDQzRVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDQwXHUwNDMwXHUwNDM3LlwiKTtcbiAgICAgIH1cbiAgICAgIGlmIChhdHRlbXB0IDwgcmV0cmllcykgY29udGludWU7IC8vIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDM5IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0NEZcdTA0MzVcdTA0M0NcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNBIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MyBcdTA0MThcdTA0MTguIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Q1x1MDQ0Mlx1MDQzNSBcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzVcdTA0NDIuXCIpO1xuICAgIH1cbiAgfVxuICBpZiAoIXJlcy5vaykge1xuICAgIGxldCBkZXRhaWwgPSBcIlwiO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBib2R5ID0gYXdhaXQgcmVzLnRleHQoKTtcbiAgICAgIGRldGFpbCA9IGJvZHkuc2xpY2UoMCwgMTIwKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8qIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzRSBcdTA0M0RcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0M0RcdTA0M0UgKi9cbiAgICB9XG4gICAgY29uc3QgaGludCA9XG4gICAgICByZXMuc3RhdHVzID09PSA0MDEgfHwgcmVzLnN0YXR1cyA9PT0gNDAzXG4gICAgICAgID8gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUsIFx1MDQ0N1x1MDQ0Mlx1MDQzRSBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDMyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEIFx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzQVx1MDQzRVx1MDQzQyAoXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MSBvY19za18pLlwiXG4gICAgICAgIDogXCJcdTA0MUZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDNBXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQzN1x1MDQzNlx1MDQzNS5cIjtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFx1MDQxRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzAgXHUwNDE4XHUwNDE4IChIVFRQICR7cmVzLnN0YXR1c30pLiAke2hpbnR9ICR7ZGV0YWlsfWAudHJpbSgpKTtcbiAgfVxuICByZXR1cm4gKGF3YWl0IHJlcy5qc29uKCkpIGFzIFQ7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0TW9kZWxzKGtleTogc3RyaW5nKTogUHJvbWlzZTx7IGlkOiBzdHJpbmc7IG5hbWU6IHN0cmluZyB9W10+IHtcbiAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGw8eyBkYXRhOiB7IGlkOiBzdHJpbmc7IG5hbWU/OiBzdHJpbmcgfVtdIH0+KGAke0JBU0VfVVJMfS9tb2RlbHNgLCB7XG4gICAgaGVhZGVyczogaGVhZGVycyhrZXkpLFxuICB9KTtcbiAgcmV0dXJuIChkYXRhLmRhdGEgPz8gW10pLm1hcCgobSkgPT4gKHsgaWQ6IG0uaWQsIG5hbWU6IG0ubmFtZSA/PyBtLmlkIH0pKTtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzBcdTA0M0JcdTA0MzhcdTA0MzRcdTA0MzBcdTA0NDZcdTA0MzhcdTA0NEYgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQxOFx1MDQxOCBcdTIxOTIgRHJhd2luZ0RhdGEgfCBudWxsICovXG5leHBvcnQgZnVuY3Rpb24gcGFyc2VEcmF3aW5nRGF0YShyYXc6IHN0cmluZyk6IERyYXdpbmdEYXRhIHwgbnVsbCB7XG4gIGNvbnN0IG1hdGNoID0gcmF3Lm1hdGNoKC9cXHtbXFxzXFxTXSpcXH0vKTtcbiAgaWYgKCFtYXRjaCkgcmV0dXJuIG51bGw7XG4gIGxldCBvYmo6IHVua25vd247XG4gIHRyeSB7XG4gICAgb2JqID0gSlNPTi5wYXJzZShtYXRjaFswXSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGlmICh0eXBlb2Ygb2JqICE9PSBcIm9iamVjdFwiIHx8IG9iaiA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IG8gPSBvYmogYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIGNvbnN0IGJlbmRzID0gdHlwZW9mIG8uYmVuZHMgPT09IFwibnVtYmVyXCIgJiYgby5iZW5kcyA+PSAwID8gTWF0aC5yb3VuZChvLmJlbmRzKSA6IG51bGw7XG4gIGlmIChiZW5kcyA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IHdlbGRzOiB7IGxlbmd0aE06IG51bWJlcjsgbGVnTW06IG51bWJlciB9W10gPSBbXTtcbiAgaWYgKEFycmF5LmlzQXJyYXkoby53ZWxkcykpIHtcbiAgICBmb3IgKGNvbnN0IHcgb2Ygby53ZWxkcyBhcyB1bmtub3duW10pIHtcbiAgICAgIGNvbnN0IHJlYyA9IHcgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCBudWxsO1xuICAgICAgaWYgKFxuICAgICAgICB0eXBlb2YgcmVjID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIHJlYyAhPT0gbnVsbCAmJlxuICAgICAgICB0eXBlb2YgcmVjLmxlbmd0aE0gPT09IFwibnVtYmVyXCIgJiZcbiAgICAgICAgcmVjLmxlbmd0aE0gPiAwICYmXG4gICAgICAgIHR5cGVvZiByZWMubGVnTW0gPT09IFwibnVtYmVyXCIgJiZcbiAgICAgICAgcmVjLmxlZ01tID4gMFxuICAgICAgKSB7XG4gICAgICAgIHdlbGRzLnB1c2goeyBsZW5ndGhNOiByZWMubGVuZ3RoTSBhcyBudW1iZXIsIGxlZ01tOiByZWMubGVnTW0gYXMgbnVtYmVyIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4geyBiZW5kcywgd2VsZHMgfTtcbn1cblxuY29uc3QgUFJPTVBUID0gYFx1MDQyMlx1MDQ0QiBcdTIwMTQgXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0Mlx1MDQzNVx1MDQ0NVx1MDQzRFx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzMy1cdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDJcdTA0NDdcdTA0MzhcdTA0M0EuIFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0NDJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNEXHUwNDNFLCBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQ0MSBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDM4IFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDQzQykuIFx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDUxXHUwNDNDOlxuXG4xLiBcdTA0MUJcdTA0MThcdTA0MURcdTA0MThcdTA0MTggXHUwNDEzXHUwNDE4XHUwNDExXHUwNDEwIFx1MjAxNCBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQwXHUwNDMwXHUwNDM3IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0NDFcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0MzA6XG4gICBcdTIwMjIgXHUwNDFEXHUwNDMwIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzNSAoXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMCkgXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QywgXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0MVx1MDQzRSBcdTA0NDhcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDVcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5LlxuICAgXHUyMDIyIFx1MDQxMiBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzgvXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDM1IFx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0MzAgXHUwNDQxIFx1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0M1x1MDQ0MVx1MDQzRVx1MDQzQyAoUjUsNSwgUjIgXHUwNDM4IFx1MDQ0Mi5cdTA0M0YuKSBcdTIwMTQgXHUwNDREXHUwNDQyXHUwNDNFIFx1MDQxRVx1MDQxNFx1MDQxOFx1MDQxRCBcdTA0MzNcdTA0MzhcdTA0MzEuXG4gICBcdTIwMjIgXHUwNDE4XHUwNDM3XHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQxRi0gXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQyOC1cdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ0XHUwNDM4XHUwNDNCXHUwNDRDID0gMiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAuIFx1MDQyM1x1MDQzM1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQzQSBcdTA0MTMtXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDRCXHUwNDM5ID0gMSBcdTA0MzNcdTA0MzhcdTA0MzEuXG4gICBcdTA0MjFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzkgXHUwNDMwXHUwNDNBXHUwNDNBXHUwNDQzXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFIFx1MDQzRlx1MDQzRSBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0M0MgXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDMwXHUwNDNDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzMC5cblxuMi4gXHUwNDIxXHUwNDEyXHUwNDEwXHUwNDIwXHUwNDFEXHUwNDJCXHUwNDE1IFx1MDQyOFx1MDQxMlx1MDQyQiBcdTIwMTQgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NDUgXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDNDXHUwNDNDOlxuICAgXHUyMDIyIFx1MDQxRVx1MDQzMVx1MDQzRVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzAgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDM1OiBcdTA0MjIxL1x1MDQyMjMvXHUwNDIzNCBcdTA0NDEgXHUwNDMyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM5LCBcdTAwQUJcdTIxMTYxXHUwMEJCLCBcdTAwQUJcdTA0MjFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MDQzRlx1MDQzRSBcdTA0MTNcdTA0MUVcdTA0MjFcdTA0MjIgMTQ3NzEtNzZcdTAwQkIuXG4gICBcdTIwMjIgXHUwNDFBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0NDZcdTA0MzhcdTA0NDRcdTA0NDBcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1IFx1MDBBQlx1MDQxQVx1MDBCQiAoXHUwNDFBMywgXHUwNDFBNCwgXHUwNDFBNSkgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTAwQUJcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgNFx1MDBCQi4gXHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzRcdTA0MzUgXHUwNDNEXHUwNDM1IFx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzRCBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM4IDQuXG4gICBcdTIwMjIgXHUwNDE0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzRVx1MDQzMiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0FcdTA0NDBcdTA0M0VcdTA0M0NcdTA0M0FcdTA0MzguXG5cblx1MDQxRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQ0QyBcdTA0MjFcdTA0MjJcdTA0MjBcdTA0MUVcdTA0MTNcdTA0MUUgXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDIEpTT04tXHUwNDNFXHUwNDMxXHUwNDRBXHUwNDM1XHUwNDNBXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0ZcdTA0M0VcdTA0NEZcdTA0NDFcdTA0M0RcdTA0MzVcdTA0M0RcdTA0MzhcdTA0Mzk6XG57XCJiZW5kc1wiOiA8XHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFPiwgXCJ3ZWxkc1wiOiBbe1wibGVuZ3RoTVwiOiA8XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDRCPiwgXCJsZWdNbVwiOiA8XHUwNDNDXHUwNDNDPn1dfVxuXHUwNDE0XHUwNDQwXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwMTQgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3IFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQ0My4gXHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0M0VcdTA0M0E7IFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0VcdTA0MzIgXHUyMDE0IGJlbmRzOiAwLmA7XG5cbmZ1bmN0aW9uIGNoYXRCb2R5KG1vZGVsOiBzdHJpbmcsIGltYWdlczogc3RyaW5nW10sIHJldHJ5Tm90ZTogc3RyaW5nKSB7XG4gIHJldHVybiB7XG4gICAgbW9kZWwsXG4gICAgdGVtcGVyYXR1cmU6IDAsXG4gICAgbWVzc2FnZXM6IFtcbiAgICAgIHtcbiAgICAgICAgcm9sZTogXCJ1c2VyXCIsXG4gICAgICAgIGNvbnRlbnQ6IFtcbiAgICAgICAgICB7IHR5cGU6IFwidGV4dFwiLCB0ZXh0OiBQUk9NUFQgKyByZXRyeU5vdGUgfSxcbiAgICAgICAgICAuLi5pbWFnZXMubWFwKCh1cmwpID0+ICh7IHR5cGU6IFwiaW1hZ2VfdXJsXCIsIGltYWdlX3VybDogeyB1cmwgfSB9KSksXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH07XG59XG5cbmludGVyZmFjZSBBbmFseXplQXJncyB7XG4gIGtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICAvKiogZGF0YTpVUkwgXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0NiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzAgKFBORy9KUEVHKSwgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM1IFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0M0RcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDBcdTA0MzUgXHUwNDM4XHUwNDM3IFBERiAqL1xuICBpbWFnZXM6IHN0cmluZ1tdO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYW5hbHl6ZURyYXdpbmcoYXJnczogQW5hbHl6ZUFyZ3MpOiBQcm9taXNlPERyYXdpbmdEYXRhPiB7XG4gIGNvbnN0IHsga2V5LCBtb2RlbCwgaW1hZ2VzIH0gPSBhcmdzO1xuICBjb25zdCBhc2sgPSAocmV0cnlOb3RlID0gXCJcIikgPT5cbiAgICBjYWxsPHsgY2hvaWNlczogeyBtZXNzYWdlOiB7IGNvbnRlbnQ6IHN0cmluZyB9IH1bXSB9PihgJHtCQVNFX1VSTH0vY2hhdC9jb21wbGV0aW9uc2AsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShjaGF0Qm9keShtb2RlbCwgaW1hZ2VzLCByZXRyeU5vdGUpKSxcbiAgICAgIHNpZ25hbDogQWJvcnRTaWduYWwudGltZW91dCgxMjBfMDAwKSxcbiAgICB9KTtcblxuICBjb25zdCByZWFkID0gKGRhdGE6IHsgY2hvaWNlczogeyBtZXNzYWdlOiB7IGNvbnRlbnQ6IHN0cmluZyB9IH1bXSB9KSA9PiB7XG4gICAgY29uc3QgcmF3ID0gZGF0YS5jaG9pY2VzPy5bMF0/Lm1lc3NhZ2U/LmNvbnRlbnQgPz8gXCJcIjtcbiAgICByZXR1cm4gcGFyc2VEcmF3aW5nRGF0YShyYXcpO1xuICB9O1xuXG4gIGxldCBwYXJzZWQgPSByZWFkKGF3YWl0IGFzaygpKTtcbiAgLy8gXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQxXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDQzXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM1OiBcdTA0M0NcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0NEIvXHUwNDQ4XHUwNDMyXHUwNDRCXG4gIGlmIChwYXJzZWQgJiYgcGFyc2VkLmJlbmRzID09PSAwICYmIHBhcnNlZC53ZWxkcy5sZW5ndGggPT09IDApIHtcbiAgICBwYXJzZWQgPSByZWFkKGF3YWl0IGFzayhcIlxcblxcblx1MDQxMlx1MDQxRFx1MDQxOFx1MDQxQ1x1MDQxMFx1MDQxRFx1MDQxOFx1MDQxNTogXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDQwXHUwNDMwXHUwNDM3LiBcdTA0MUZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MDQzOCBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MjAxNCBcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMuIFx1MDQxOFx1MDQ0OVx1MDQzOCBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0MzUgXHUwNDM4IFx1MDQzMiBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzguXCIpKTtcbiAgfVxuICBpZiAoIXBhcnNlZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxOFx1MDQxOCBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDMzIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYuIFx1MDQxMlx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0NEIgXHUwNDM4IFx1MDQ0OFx1MDQzMlx1MDQ0QiBcdTA0MzJcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0NDNcdTA0NEUuXCIpO1xuICB9XG4gIHJldHVybiBwYXJzZWQ7XG59XG4iLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBpcGNNYWluLCBzaGVsbCB9IGZyb20gXCJlbGVjdHJvblwiO1xuaW1wb3J0IHsgYXV0b1VwZGF0ZXIgfSBmcm9tIFwiZWxlY3Ryb24tdXBkYXRlclwiO1xuaW1wb3J0IHsgaXNOZXdlclZlcnNpb24sIHR5cGUgVXBkYXRlU3RhdGUgfSBmcm9tIFwiLi4vc3JjL2NvcmUvdXBkYXRlXCI7XG5cbmNvbnN0IFJFUE8gPSBcIktob2QwMS9yYXNjaGV0XCI7XG5jb25zdCBDSEVDS19JTlRFUlZBTCA9IDQgKiA2MCAqIDYwICogMTAwMDsgLy8gXHUwNDQwXHUwNDMwXHUwNDM3IFx1MDQzMiA0IFx1MDQ0N1x1MDQzMFx1MDQ0MVx1MDQzMFxuXG5sZXQgc3RhdGU6IFVwZGF0ZVN0YXRlID0geyBzdGF0dXM6IFwiaWRsZVwiLCBjdXJyZW50VmVyc2lvbjogXCIwLjAuMFwiLCBtb2RlOiBcImF1dG9cIiB9O1xubGV0IGluaXRpYWxpemVkID0gZmFsc2U7XG5cbmZ1bmN0aW9uIHNldFN0YXRlKHBhdGNoOiBQYXJ0aWFsPFVwZGF0ZVN0YXRlPik6IHZvaWQge1xuICBzdGF0ZSA9IHsgLi4uc3RhdGUsIC4uLnBhdGNoIH07XG4gIGZvciAoY29uc3QgdyBvZiBCcm93c2VyV2luZG93LmdldEFsbFdpbmRvd3MoKSkge1xuICAgIGlmICghdy5pc0Rlc3Ryb3llZCgpKSB3LndlYkNvbnRlbnRzLnNlbmQoXCJ1cGRhdGVyOnN0YXRlXCIsIHN0YXRlKTtcbiAgfVxufVxuXG4vKiogXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzMDogZWxlY3Ryb24tdXBkYXRlciBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzcgXHUwNDNEXHUwNDMwIEdpdEh1YiAqL1xuYXN5bmMgZnVuY3Rpb24gY2hlY2tQb3J0YWJsZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgaHR0cHM6Ly9hcGkuZ2l0aHViLmNvbS9yZXBvcy8ke1JFUE99L3JlbGVhc2VzL2xhdGVzdGAsIHtcbiAgICAgIGhlYWRlcnM6IHsgQWNjZXB0OiBcImFwcGxpY2F0aW9uL3ZuZC5naXRodWIranNvblwiLCBcIlVzZXItQWdlbnRcIjogXCJyYXNjaGV0LWFwcFwiIH0sXG4gICAgICBzaWduYWw6IEFib3J0U2lnbmFsLnRpbWVvdXQoMjBfMDAwKSxcbiAgICB9KTtcbiAgICBpZiAoIXJlcy5vaykgcmV0dXJuO1xuICAgIGNvbnN0IHJlbCA9IChhd2FpdCByZXMuanNvbigpKSBhcyB7IHRhZ19uYW1lPzogc3RyaW5nOyBodG1sX3VybD86IHN0cmluZyB9O1xuICAgIGNvbnN0IHZlciA9IFN0cmluZyhyZWwudGFnX25hbWUgPz8gXCJcIikucmVwbGFjZSgvXnYvaSwgXCJcIik7XG4gICAgaWYgKHZlciAmJiBpc05ld2VyVmVyc2lvbih2ZXIsIGFwcC5nZXRWZXJzaW9uKCkpKSB7XG4gICAgICAvLyBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0M0MgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzAgXHUwNDNEXHUwNDMwIEdpdEh1YlxuICAgICAgY29uc3QgcmF3VXJsID0gdHlwZW9mIHJlbC5odG1sX3VybCA9PT0gXCJzdHJpbmdcIiA/IHJlbC5odG1sX3VybCA6IFwiXCI7XG4gICAgICBjb25zdCB1cmwgPSByYXdVcmwuc3RhcnRzV2l0aChcImh0dHBzOi8vZ2l0aHViLmNvbS9cIikgPyByYXdVcmwgOiBgaHR0cHM6Ly9naXRodWIuY29tLyR7UkVQT30vcmVsZWFzZXNgO1xuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIHZlcnNpb246IHZlciwgbW9kZTogXCJtYW51YWxcIiwgdXJsLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLyogXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCBcdTIwMTQgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwLCBcdTA0M0ZcdTA0M0VcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzNVx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0FcdTA0MzUgKi9cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5pdFVwZGF0ZXIoKTogdm9pZCB7XG4gIGlmIChpbml0aWFsaXplZCkgcmV0dXJuO1xuICBpbml0aWFsaXplZCA9IHRydWU7XG4gIHN0YXRlID0geyAuLi5zdGF0ZSwgY3VycmVudFZlcnNpb246IGFwcC5nZXRWZXJzaW9uKCkgfTtcblxuICBpcGNNYWluLmhhbmRsZShcInVwZGF0ZXI6c3RhdGVcIiwgKCkgPT4gc3RhdGUpO1xuICBpcGNNYWluLmhhbmRsZShcInVwZGF0ZXI6YWN0aW9uXCIsIGFzeW5jICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc3RhdHVzID09PSBcImF2YWlsYWJsZVwiKSB7XG4gICAgICBpZiAoc3RhdGUubW9kZSA9PT0gXCJtYW51YWxcIikge1xuICAgICAgICBpZiAoc3RhdGUudXJsKSBhd2FpdCBzaGVsbC5vcGVuRXh0ZXJuYWwoc3RhdGUudXJsKTtcbiAgICAgICAgcmV0dXJuIHN0YXRlO1xuICAgICAgfVxuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiZG93bmxvYWRpbmdcIiwgcGVyY2VudDogMCwgZXJyb3I6IHVuZGVmaW5lZCB9KTtcbiAgICAgIGF1dG9VcGRhdGVyLmRvd25sb2FkVXBkYXRlKCkuY2F0Y2goKGVycjogdW5rbm93bikgPT4ge1xuICAgICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJhdmFpbGFibGVcIiwgZXJyb3I6IFN0cmluZygoZXJyIGFzIEVycm9yKT8ubWVzc2FnZSA/PyBlcnIpIH0pO1xuICAgICAgfSk7XG4gICAgICByZXR1cm4gc3RhdGU7XG4gICAgfVxuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiZG93bmxvYWRlZFwiKSB7XG4gICAgICAvLyBcdTA0NDJcdTA0MzhcdTA0NDVcdTA0MzBcdTA0NEYgXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0MzBcdTA0MzJcdTA0NDJcdTA0M0VcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0MzhcbiAgICAgIGF1dG9VcGRhdGVyLnF1aXRBbmRJbnN0YWxsKHRydWUsIHRydWUpO1xuICAgIH1cbiAgICByZXR1cm4gc3RhdGU7XG4gIH0pO1xuXG4gIC8vIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0MzZcdTA0MzhcdTA0M0NcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDMwXHUwNDMxXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDXG4gIGlmICghYXBwLmlzUGFja2FnZWQpIHJldHVybjtcblxuICBpZiAocHJvY2Vzcy5lbnYuUE9SVEFCTEVfRVhFQ1VUQUJMRV9ESVIpIHtcbiAgICBzZXRTdGF0ZSh7IG1vZGU6IFwibWFudWFsXCIgfSk7XG4gICAgdm9pZCBjaGVja1BvcnRhYmxlKCk7XG4gICAgc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBjaGVja1BvcnRhYmxlKCksIENIRUNLX0lOVEVSVkFMKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBhdXRvVXBkYXRlci5hdXRvRG93bmxvYWQgPSBmYWxzZTtcbiAgYXV0b1VwZGF0ZXIuYXV0b0luc3RhbGxPbkFwcFF1aXQgPSB0cnVlO1xuXG4gIGF1dG9VcGRhdGVyLm9uKFwidXBkYXRlLWF2YWlsYWJsZVwiLCAoaW5mbykgPT4ge1xuICAgIHNldFN0YXRlKHsgc3RhdHVzOiBcImF2YWlsYWJsZVwiLCB2ZXJzaW9uOiBpbmZvLnZlcnNpb24sIG1vZGU6IFwiYXV0b1wiLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJ1cGRhdGUtbm90LWF2YWlsYWJsZVwiLCAoKSA9PiB7XG4gICAgaWYgKHN0YXRlLnN0YXR1cyAhPT0gXCJkb3dubG9hZGluZ1wiICYmIHN0YXRlLnN0YXR1cyAhPT0gXCJkb3dubG9hZGVkXCIpIHNldFN0YXRlKHsgc3RhdHVzOiBcImlkbGVcIiB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwiZG93bmxvYWQtcHJvZ3Jlc3NcIiwgKHApID0+IHtcbiAgICBzZXRTdGF0ZSh7XG4gICAgICBzdGF0dXM6IFwiZG93bmxvYWRpbmdcIixcbiAgICAgIHBlcmNlbnQ6IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChwLnBlcmNlbnQpKSksXG4gICAgfSk7XG4gIH0pO1xuICBhdXRvVXBkYXRlci5vbihcInVwZGF0ZS1kb3dubG9hZGVkXCIsIChpbmZvKSA9PiB7XG4gICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiZG93bmxvYWRlZFwiLCB2ZXJzaW9uOiBpbmZvLnZlcnNpb24sIHBlcmNlbnQ6IDEwMCB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwiZXJyb3JcIiwgKGVycikgPT4ge1xuICAgIC8vIFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0FcdTA0MzggKFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzgsIFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzMCBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1XHUwNDQyKSBcdTIwMTQgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzN1x1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQzsgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDQzIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzOFx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwMTQgXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQ0Q1xuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiZG93bmxvYWRpbmdcIikge1xuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIGVycm9yOiBTdHJpbmcoKGVyciBhcyBFcnJvcik/Lm1lc3NhZ2UgPz8gZXJyKSB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGNoZWNrID0gKCkgPT4ge1xuICAgIGF1dG9VcGRhdGVyLmNoZWNrRm9yVXBkYXRlcygpLmNhdGNoKCgpID0+IHtcbiAgICAgIC8qIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzggXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzMiBcdTIwMTQgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwICovXG4gICAgfSk7XG4gIH07XG4gIGNoZWNrKCk7XG4gIHNldEludGVydmFsKGNoZWNrLCBDSEVDS19JTlRFUlZBTCk7XG59XG4iLCAiLyoqIFx1MDQyMVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0Rlx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzBcdTA0MzJcdTA0NDJcdTA0M0VcdTA0M0VcdTA0MzFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYsIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzNVx1MDQzNSBcdTA0MzRcdTA0M0JcdTA0NEYgbWFpbi1cdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDZcdTA0MzVcdTA0NDFcdTA0NDFcdTA0MzAgXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0NFx1MDQzNVx1MDQzOVx1MDQ0MVx1MDQzMCAqL1xuZXhwb3J0IHR5cGUgVXBkYXRlU3RhdHVzID0gXCJpZGxlXCIgfCBcImF2YWlsYWJsZVwiIHwgXCJkb3dubG9hZGluZ1wiIHwgXCJkb3dubG9hZGVkXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVXBkYXRlU3RhdGUge1xuICBzdGF0dXM6IFVwZGF0ZVN0YXR1cztcbiAgLyoqIFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0M1x1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGICovXG4gIGN1cnJlbnRWZXJzaW9uOiBzdHJpbmc7XG4gIC8qKiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYsIFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzIgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDM1IEdpdEh1YiAqL1xuICB2ZXJzaW9uPzogc3RyaW5nO1xuICAvKiogXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQxIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzQVx1MDQzOCAwXHUyMDEzMTAwICovXG4gIHBlcmNlbnQ/OiBudW1iZXI7XG4gIC8qKiBhdXRvIFx1MjAxNCBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NDlcdTA0MzhcdTA0M0EgXHUwNDQxXHUwNDMwXHUwNDNDIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyOyBtYW51YWwgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYsIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDZcdTA0NDMgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDMwICovXG4gIG1vZGU6IFwiYXV0b1wiIHwgXCJtYW51YWxcIjtcbiAgdXJsPzogc3RyaW5nO1xuICBlcnJvcj86IHN0cmluZztcbn1cblxuLyoqIFx1MDQyMVx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzRFx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0MzggXHUwMEFCMS4yLjNcdTAwQkIgLyBcdTAwQUJ2MS4yLjNcdTAwQkI6IHRydWUsIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBjYW5kaWRhdGUgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM1IGN1cnJlbnQgKi9cbmV4cG9ydCBmdW5jdGlvbiBpc05ld2VyVmVyc2lvbihjYW5kaWRhdGU6IHN0cmluZywgY3VycmVudDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IHBhcnNlID0gKHY6IHN0cmluZyk6IG51bWJlcltdID0+XG4gICAgdlxuICAgICAgLnRyaW0oKVxuICAgICAgLnJlcGxhY2UoL152L2ksIFwiXCIpXG4gICAgICAuc3BsaXQoXCItXCIpWzBdXG4gICAgICAuc3BsaXQoXCIuXCIpXG4gICAgICAubWFwKCh4KSA9PiBwYXJzZUludCh4LCAxMCkgfHwgMCk7XG4gIGNvbnN0IGEgPSBwYXJzZShjYW5kaWRhdGUpO1xuICBjb25zdCBiID0gcGFyc2UoY3VycmVudCk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgTWF0aC5tYXgoYS5sZW5ndGgsIGIubGVuZ3RoKTsgaSsrKSB7XG4gICAgY29uc3QgeCA9IGFbaV0gPz8gMDtcbiAgICBjb25zdCB5ID0gYltpXSA/PyAwO1xuICAgIGlmICh4ICE9PSB5KSByZXR1cm4geCA+IHk7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuIiwgImltcG9ydCBEeGZQYXJzZXIgZnJvbSBcImR4Zi1wYXJzZXJcIjtcbmltcG9ydCB0eXBlIHsgRHhmR2VvbWV0cnkgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgU2VnIHtcbiAgeDE6IG51bWJlcjtcbiAgeTE6IG51bWJlcjtcbiAgeDI6IG51bWJlcjtcbiAgeTI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENpcmNsZSB7XG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbn1cblxuY29uc3QgRVBTID0gMWUtNjtcblxuZnVuY3Rpb24gdW5pdHNTY2FsZShoZWFkZXI6IFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5kZWZpbmVkKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGhlYWRlcj8uW1wiJElOU1VOSVRTXCJdIGFzIG51bWJlciB8IHVuZGVmaW5lZDtcbiAgLy8gMC80L1x1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgXHUyMDE0IFx1MDQzQ1x1MDQzQzsgMSBcdTIwMTQgXHUwNDM0XHUwNDRFXHUwNDM5XHUwNDNDLCAyIFx1MjAxNCBcdTA0NDRcdTA0NDNcdTA0NDIsIDUgXHUyMDE0IFx1MDQ0MVx1MDQzQywgNiBcdTIwMTQgXHUwNDNDXG4gIHN3aXRjaCAodikge1xuICAgIGNhc2UgMTpcbiAgICAgIHJldHVybiAyNS40O1xuICAgIGNhc2UgMjpcbiAgICAgIHJldHVybiAzMDQuODtcbiAgICBjYXNlIDU6XG4gICAgICByZXR1cm4gMTA7XG4gICAgY2FzZSA2OlxuICAgICAgcmV0dXJuIDEwMDA7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiAxO1xuICB9XG59XG5cbi8qKiBcdTA0MTdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MDQzMiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NEIgXHUwNDM4IFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIChcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0M0JcdTA0MzAgXHUwNDQ4XHUwNDNEXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGKS4gKi9cbmZ1bmN0aW9uIGNoYWluTG9vcHMoc2VnczogU2VnW10pOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH1bXSB7XG4gIGNvbnN0IHJlbWFpbmluZyA9IFsuLi5zZWdzXTtcbiAgY29uc3QgbG9vcHM6IHsgYXJlYTogbnVtYmVyOyBwZXJpbWV0ZXI6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfVtdID0gW107XG5cbiAgd2hpbGUgKHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgbG9vcDogU2VnW10gPSBbcmVtYWluaW5nLnBvcCgpIV07XG4gICAgbGV0IGNsb3NlZCA9IGZhbHNlO1xuICAgIHdoaWxlICghY2xvc2VkICYmIHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCB0YWlsID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLngyO1xuICAgICAgY29uc3QgdGFpbFkgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV0ueTI7XG4gICAgICBsZXQgaWR4ID0gcmVtYWluaW5nLmZpbmRJbmRleChcbiAgICAgICAgKHMpID0+XG4gICAgICAgICAgKE1hdGguYWJzKHMueDEgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzLnkxIC0gdGFpbFkpIDwgRVBTKSB8fFxuICAgICAgICAgIChNYXRoLmFicyhzLngyIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MiAtIHRhaWxZKSA8IEVQUyksXG4gICAgICApO1xuICAgICAgaWYgKGlkeCA9PT0gLTEpIGJyZWFrO1xuICAgICAgY29uc3Qgc2VnID0gcmVtYWluaW5nLnNwbGljZShpZHgsIDEpWzBdO1xuICAgICAgaWYgKE1hdGguYWJzKHNlZy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHNlZy55MiAtIHRhaWxZKSA8IEVQUykge1xuICAgICAgICBsb29wLnB1c2goeyB4MTogc2VnLngyLCB5MTogc2VnLnkyLCB4Mjogc2VnLngxLCB5Mjogc2VnLnkxIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbG9vcC5wdXNoKHNlZyk7XG4gICAgICB9XG4gICAgICBjb25zdCBoZWFkID0gbG9vcFswXS54MTtcbiAgICAgIGNvbnN0IGhlYWRZID0gbG9vcFswXS55MTtcbiAgICAgIGNvbnN0IGxhc3QgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV07XG4gICAgICBpZiAoTWF0aC5hYnMobGFzdC54MiAtIGhlYWQpIDwgRVBTICYmIE1hdGguYWJzKGxhc3QueTIgLSBoZWFkWSkgPCBFUFMpIGNsb3NlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmICghY2xvc2VkKSBjb250aW51ZTsgLy8gXHUwNDNEXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDNDXHUwNDNBXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQ0M1x1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzXHUwNDRFXHUwNDQyIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1xuXG4gICAgbGV0IGFyZWEgPSAwO1xuICAgIGxldCBwZXJpbWV0ZXIgPSAwO1xuICAgIGxldCBtaW5YID0gSW5maW5pdHk7XG4gICAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IHMgb2YgbG9vcCkge1xuICAgICAgYXJlYSArPSBzLngxICogcy55MiAtIHMueDIgKiBzLnkxO1xuICAgICAgcGVyaW1ldGVyICs9IE1hdGguaHlwb3Qocy54MiAtIHMueDEsIHMueTIgLSBzLnkxKTtcbiAgICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBzLngxLCBzLngyKTtcbiAgICAgIG1pblkgPSBNYXRoLm1pbihtaW5ZLCBzLnkxLCBzLnkyKTtcbiAgICAgIG1heFggPSBNYXRoLm1heChtYXhYLCBzLngxLCBzLngyKTtcbiAgICAgIG1heFkgPSBNYXRoLm1heChtYXhZLCBzLnkxLCBzLnkyKTtcbiAgICB9XG4gICAgbG9vcHMucHVzaCh7IGFyZWE6IE1hdGguYWJzKGFyZWEpIC8gMiwgcGVyaW1ldGVyLCB3OiBtYXhYIC0gbWluWCwgaDogbWF4WSAtIG1pblkgfSk7XG4gIH1cbiAgcmV0dXJuIGxvb3BzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYW5hbHl6ZUR4Zih0ZXh0OiBzdHJpbmcpOiBEeGZHZW9tZXRyeSB7XG4gIGNvbnN0IHBhcnNlciA9IG5ldyBEeGZQYXJzZXIoKTtcbiAgbGV0IHBhcnNlZDogeyBlbnRpdGllcz86IHVua25vd25bXTsgaGVhZGVyPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfTtcbiAgdHJ5IHtcbiAgICBwYXJzZWQgPSBwYXJzZXIucGFyc2VTeW5jKHRleHQpIGFzIHR5cGVvZiBwYXJzZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIERYRi1cdTA0NDRcdTA0MzBcdTA0MzlcdTA0M0JcIik7XG4gIH1cbiAgY29uc3Qgc2NhbGUgPSB1bml0c1NjYWxlKHBhcnNlZD8uaGVhZGVyKTtcblxuICBjb25zdCBzZWdzOiBTZWdbXSA9IFtdO1xuICBjb25zdCBjaXJjbGVzOiBDaXJjbGVbXSA9IFtdO1xuICBjb25zdCBwcmV2aWV3U2VnczogbnVtYmVyW11bXSA9IFtdO1xuICBjb25zdCBhcmNQaWVjZXM6IHsgY3g6IG51bWJlcjsgY3k6IG51bWJlcjsgcjogbnVtYmVyOyBzd2VlcDogbnVtYmVyOyBjaG9yZFN0YXJ0OiBudW1iZXI7IGNob3JkRW5kOiBudW1iZXIgfVtdID0gW107XG4gIGxldCBtaW5YID0gSW5maW5pdHk7XG4gIGxldCBtaW5ZID0gSW5maW5pdHk7XG4gIGxldCBtYXhYID0gLUluZmluaXR5O1xuICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgbGV0IGN1dE0gPSAwO1xuXG4gIGNvbnN0IHRyYWNrID0gKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB7XG4gICAgaWYgKHggPCBtaW5YKSBtaW5YID0geDtcbiAgICBpZiAoeSA8IG1pblkpIG1pblkgPSB5O1xuICAgIGlmICh4ID4gbWF4WCkgbWF4WCA9IHg7XG4gICAgaWYgKHkgPiBtYXhZKSBtYXhZID0geTtcbiAgfTtcblxuICBmb3IgKGNvbnN0IGUgb2YgKHBhcnNlZD8uZW50aXRpZXMgPz8gW10pIGFzIFJlY29yZDxzdHJpbmcsIG5ldmVyPltdKSB7XG4gICAgY29uc3QgdHlwZSA9IGUudHlwZSBhcyBzdHJpbmc7XG4gICAgaWYgKHR5cGUgPT09IFwiTElORVwiKSB7XG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgdmVydGljZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdIH07XG4gICAgICBjb25zdCBbYSwgYl0gPSB2LnZlcnRpY2VzID8/IFtdO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLnggKiBzY2FsZSwgeTE6IGEueSAqIHNjYWxlLCB4MjogYi54ICogc2NhbGUsIHkyOiBiLnkgKiBzY2FsZSB9KTtcbiAgICAgIHRyYWNrKGEueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSk7XG4gICAgICB0cmFjayhiLnggKiBzY2FsZSwgYi55ICogc2NhbGUpO1xuICAgICAgcHJldmlld1NlZ3MucHVzaChbYS54ICogc2NhbGUsIGEueSAqIHNjYWxlLCBiLnggKiBzY2FsZSwgYi55ICogc2NhbGVdKTtcbiAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdCgoYi54IC0gYS54KSAqIHNjYWxlLCAoYi55IC0gYS55KSAqIHNjYWxlKSAvIDEwMDA7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkNJUkNMRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHsgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07IHJhZGl1czogbnVtYmVyIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3g6IGMuY2VudGVyLnggKiBzY2FsZSwgY3k6IGMuY2VudGVyLnkgKiBzY2FsZSwgciB9KTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSAtIHIsIGMuY2VudGVyLnkgKiBzY2FsZSAtIHIpO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlICsgciwgYy5jZW50ZXIueSAqIHNjYWxlICsgcik7XG4gICAgICBjdXRNICs9ICgyICogTWF0aC5QSSAqIHIpIC8gMTAwMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiTFdQT0xZTElORVwiIHx8IHR5cGUgPT09IFwiUE9MWUxJTkVcIikge1xuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IHZlcnRpY2VzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgc2hhcGU/OiBib29sZWFuOyBjbG9zZWQ/OiBib29sZWFuIH07XG4gICAgICBjb25zdCBwdHMgPSAodi52ZXJ0aWNlcyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNsb3NlZEZsYWcgPSB0eXBlID09PSBcIkxXUE9MWUxJTkVcIiA/IEJvb2xlYW4odi5zaGFwZSkgOiBCb29sZWFuKHYuY2xvc2VkKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICAgIGNvbnN0IGlzQ2xvc2luZyA9IGkgPT09IHB0cy5sZW5ndGggLSAxO1xuICAgICAgICBpZiAoaXNDbG9zaW5nICYmICFjbG9zZWRGbGFnKSBicmVhaztcbiAgICAgICAgY29uc3QgYiA9IHB0c1soaSArIDEpICUgcHRzLmxlbmd0aF07XG4gICAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLngsIHkxOiBhLnksIHgyOiBiLngsIHkyOiBiLnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCwgYS55LCBiLngsIGIueV0pO1xuICAgICAgICB0cmFjayhhLngsIGEueSk7XG4gICAgICAgIHRyYWNrKGIueCwgYi55KTtcbiAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KGIueCAtIGEueCwgYi55IC0gYS55KSAvIDEwMDA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkFSQ1wiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIHJhZGl1czogbnVtYmVyO1xuICAgICAgICBzdGFydEFuZ2xlPzogbnVtYmVyO1xuICAgICAgICBlbmRBbmdsZT86IG51bWJlcjtcbiAgICAgICAgYW5nbGVMZW5ndGg/OiBudW1iZXI7XG4gICAgICB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgYy5yYWRpdXMgPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gYy5yYWRpdXMgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN4ID0gYy5jZW50ZXIueCAqIHNjYWxlO1xuICAgICAgY29uc3QgY3kgPSBjLmNlbnRlci55ICogc2NhbGU7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZSA/PyAwO1xuICAgICAgY29uc3Qgc3dlZXAgPVxuICAgICAgICBjLmFuZ2xlTGVuZ3RoICE9IG51bGwgJiYgYy5hbmdsZUxlbmd0aCA+IDBcbiAgICAgICAgICA/IGMuYW5nbGVMZW5ndGhcbiAgICAgICAgICA6IChjLmVuZEFuZ2xlID8/IDApIC0gYTAgKyAoKGMuZW5kQW5nbGUgPz8gMCkgPD0gYTAgPyAyICogTWF0aC5QSSA6IDApO1xuICAgICAgY3V0TSArPSAociAqIHN3ZWVwKSAvIDEwMDA7XG4gICAgICAvLyBcdTA0MzRcdTA0NDNcdTA0MzNcdTA0MzAgXHUwNDMwXHUwNDNGXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0NVx1MDQzRVx1MDQ0MFx1MDQzNFx1MDQzMFx1MDQzQ1x1MDQzOCBcdTIwMTQgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQzOCwgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDMwXG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDYsIE1hdGguY2VpbCgoc3dlZXAgLyAoMiAqIE1hdGguUEkpKSAqIDMyKSk7XG4gICAgICBjb25zdCBjaG9yZFN0YXJ0ID0gc2Vncy5sZW5ndGg7XG4gICAgICBsZXQgcHJldiA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYTApLCB5OiBjeSArIHIgKiBNYXRoLnNpbihhMCkgfTtcbiAgICAgIHRyYWNrKHByZXYueCwgcHJldi55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gYTAgKyAoc3dlZXAgKiBpKSAvIHN0ZXBzO1xuICAgICAgICBjb25zdCBwdCA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYW5nKSwgeTogY3kgKyByICogTWF0aC5zaW4oYW5nKSB9O1xuICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgICBhcmNQaWVjZXMucHVzaCh7IGN4LCBjeSwgciwgc3dlZXAsIGNob3JkU3RhcnQsIGNob3JkRW5kOiBzZWdzLmxlbmd0aCB9KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiRUxMSVBTRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIG1ham9yQXhpc0VuZFBvaW50OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIGF4aXNSYXRpbz86IG51bWJlcjtcbiAgICAgICAgc3RhcnRBbmdsZURlZ3JlZXM/OiBudW1iZXI7XG4gICAgICAgIGVuZEFuZ2xlRGVncmVlcz86IG51bWJlcjtcbiAgICAgIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCAhYy5tYWpvckF4aXNFbmRQb2ludCkgY29udGludWU7XG4gICAgICBjb25zdCByeCA9IE1hdGguaHlwb3QoYy5tYWpvckF4aXNFbmRQb2ludC54LCBjLm1ham9yQXhpc0VuZFBvaW50LnkpICogc2NhbGU7XG4gICAgICBjb25zdCByeSA9IHJ4ICogKGMuYXhpc1JhdGlvID8/IDEpO1xuICAgICAgY29uc3Qgcm90ID0gTWF0aC5hdGFuMihjLm1ham9yQXhpc0VuZFBvaW50LnksIGMubWFqb3JBeGlzRW5kUG9pbnQueCk7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZURlZ3JlZXMgPz8gMDtcbiAgICAgIGNvbnN0IGExID0gYy5lbmRBbmdsZURlZ3JlZXMgPz8gMiAqIE1hdGguUEk7XG4gICAgICBsZXQgcHJldjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSA0ODsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSBhMCArICgoYTEgLSBhMCkgKiBpKSAvIDQ4O1xuICAgICAgICBjb25zdCBleCA9IHJ4ICogTWF0aC5jb3ModCk7XG4gICAgICAgIGNvbnN0IGV5ID0gcnkgKiBNYXRoLnNpbih0KTtcbiAgICAgICAgY29uc3QgcHQgPSB7XG4gICAgICAgICAgeDogYy5jZW50ZXIueCAqIHNjYWxlICsgZXggKiBNYXRoLmNvcyhyb3QpIC0gZXkgKiBNYXRoLnNpbihyb3QpLFxuICAgICAgICAgIHk6IGMuY2VudGVyLnkgKiBzY2FsZSArIGV4ICogTWF0aC5zaW4ocm90KSArIGV5ICogTWF0aC5jb3Mocm90KSxcbiAgICAgICAgfTtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIGlmIChwcmV2KSB7XG4gICAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KHB0LnggLSBwcmV2LngsIHB0LnkgLSBwcmV2LnkpIC8gMTAwMDtcbiAgICAgICAgfVxuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIlNQTElORVwiKSB7XG4gICAgICAvLyBcdTA0MzBcdTA0M0ZcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzBcdTA0NDZcdTA0MzhcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzRVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzQyBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzBcdTA0M0MgXHUyMDE0IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzQVx1MDQzRSBcdTA0M0EgXHUwNDQwXHUwNDM1XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzBcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyBjb250cm9sUG9pbnRzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgY2xvc2VkPzogYm9vbGVhbiB9O1xuICAgICAgY29uc3QgcHRzID0gKHYuY29udHJvbFBvaW50cyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGlmICh2LmNsb3NlZCAmJiBwdHMubGVuZ3RoID4gMikgcHRzLnB1c2gocHRzWzBdKTtcbiAgICAgIGxldCBwcmV2OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAoY29uc3QgcHQgb2YgcHRzKSB7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBpZiAocHJldikge1xuICAgICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KSAvIDEwMDA7XG4gICAgICAgIH1cbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIFx1MDQxNFx1MDQ0M1x1MDQzM1x1MDQzOCwgXHUwNDMyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQ1x1MDQzNSBcdTA0NDFcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0NEVcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAoXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQzOCBcdTA0NDJcdTA0M0UgXHUwNDM2XHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSkgXHUyMDE0IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzUsXG4gIC8vIFx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0MzhcdTA0NDUgXHUwNDQ1XHUwNDNFXHUwNDQwXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0NDBcdTA0MzVcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNBXHUwNDMwXHUwNDNBIENJUkNMRVxuICBjb25zdCBncm91cHMgPSBuZXcgTWFwPHN0cmluZywgdHlwZW9mIGFyY1BpZWNlcz4oKTtcbiAgZm9yIChjb25zdCBhIG9mIGFyY1BpZWNlcykge1xuICAgIGNvbnN0IGtleSA9IGAke2EuY3gudG9GaXhlZCgxKX18JHthLmN5LnRvRml4ZWQoMSl9fCR7YS5yLnRvRml4ZWQoMSl9YDtcbiAgICBjb25zdCBhcnIgPSBncm91cHMuZ2V0KGtleSkgPz8gW107XG4gICAgYXJyLnB1c2goYSk7XG4gICAgZ3JvdXBzLnNldChrZXksIGFycik7XG4gIH1cbiAgY29uc3QgcmVtb3ZlSWR4ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGNvbnN0IGRyb3BQcmV2aWV3ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgWywgYXJyXSBvZiBncm91cHMpIHtcbiAgICBjb25zdCBzd2VlcCA9IGFyci5yZWR1Y2UoKHMsIGEpID0+IHMgKyBNYXRoLmFicyhhLnN3ZWVwKSwgMCk7XG4gICAgaWYgKHN3ZWVwID49IDIgKiBNYXRoLlBJIC0gMC4wNSkge1xuICAgICAgY29uc3QgeyBjeCwgY3ksIHIgfSA9IGFyclswXTtcbiAgICAgIGNpcmNsZXMucHVzaCh7IGN4LCBjeSwgciB9KTtcbiAgICAgIGZvciAoY29uc3QgYSBvZiBhcnIpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IGEuY2hvcmRTdGFydDsgaSA8IGEuY2hvcmRFbmQ7IGkrKykge1xuICAgICAgICAgIHJlbW92ZUlkeC5hZGQoaSk7XG4gICAgICAgICAgZHJvcFByZXZpZXcuYWRkKGkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGlmIChyZW1vdmVJZHguc2l6ZSkge1xuICAgIGZvciAobGV0IGkgPSBzZWdzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBpZiAocmVtb3ZlSWR4LmhhcyhpKSkge1xuICAgICAgICBzZWdzLnNwbGljZShpLCAxKTtcbiAgICAgICAgcHJldmlld1NlZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxvb3BzID0gY2hhaW5Mb29wcyhzZWdzKTtcbiAgY29uc3QgdyA9IG1heFggPiBtaW5YID8gbWF4WCAtIG1pblggOiAwO1xuICBjb25zdCBoID0gbWF4WSA+IG1pblkgPyBtYXhZIC0gbWluWSA6IDA7XG5cbiAgLy8gXHUwNDEyXHUwNDNEXHUwNDM1XHUwNDQ4XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MCBcdTIwMTQgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDRGIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0MzhcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzVcdTA0MzkgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFOyBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDM4IFx1MjAxNCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzgvXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDRCXG4gIGxldCBvdXRlckFyZWEgPSAwO1xuICBsZXQgaG9sZXNBcmVhID0gMDtcbiAgY29uc3QgY3V0b3V0czogeyBhcmVhTTI6IG51bWJlcjsgd01tOiBudW1iZXI7IGhNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBjb25zdCBvdXRlcklkeCA9IGxvb3BzLnJlZHVjZSgobWksIGwsIGkpID0+IChsLmFyZWEgPiBsb29wc1ttaV0uYXJlYSA/IGkgOiBtaSksIDApO1xuICBsb29wcy5mb3JFYWNoKChsLCBpKSA9PiB7XG4gICAgaWYgKGkgPT09IG91dGVySWR4KSB7XG4gICAgICBvdXRlckFyZWEgPSBsLmFyZWE7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhvbGVzQXJlYSArPSBsLmFyZWE7XG4gICAgICBjdXRvdXRzLnB1c2goeyBhcmVhTTI6IHJvdW5kOShsLmFyZWEgLyAxZTYpLCB3TW06IHJvdW5kMShsLncpLCBoTW06IHJvdW5kMShsLmgpIH0pO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGhvbGVMaW1pdCA9IE1hdGgubWluKHcsIGgpIC8gMiB8fCBJbmZpbml0eTtcbiAgY29uc3QgaG9sZXNCeUQgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xuICBmb3IgKGNvbnN0IGMgb2YgY2lyY2xlcykge1xuICAgIGN1dE0gKz0gMDsgLy8gXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDQzXHUwNDQ3XHUwNDQyXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0NDBcdTA0MzUgXHUwNDQxXHUwNDQzXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDM5XG4gICAgaWYgKGMuciAqIDIgPCBob2xlTGltaXQpIHtcbiAgICAgIGhvbGVzQXJlYSArPSBNYXRoLlBJICogYy5yICoqIDI7XG4gICAgICBjb25zdCBkID0gcm91bmQxKGMuciAqIDIpO1xuICAgICAgaG9sZXNCeUQuc2V0KGQsIChob2xlc0J5RC5nZXQoZCkgPz8gMCkgKyAxKTtcbiAgICB9XG4gIH1cbiAgY29uc3QgaG9sZXMgPSBbLi4uaG9sZXNCeUQuZW50cmllcygpXS5tYXAoKFtkLCBuXSkgPT4gKHsgZCwgbiB9KSk7XG5cbiAgcmV0dXJuIHtcbiAgICBjdXRMZW5ndGhNOiByb3VuZDQoY3V0TSksXG4gICAgaG9sZXMsXG4gICAgYXJlYU0yOiByb3VuZDkob3V0ZXJBcmVhIC8gMWU2KSxcbiAgICBob2xlc0FyZWFNMjogcm91bmQ5KGhvbGVzQXJlYSAvIDFlNiksXG4gICAgYm91bmRzTW06IHsgdzogcm91bmQxKHcpLCBoOiByb3VuZDEoaCkgfSxcbiAgICBjb250b3VyczogbG9vcHMubGVuZ3RoICsgY2lyY2xlcy5sZW5ndGgsXG4gICAgcHJldmlldzoge1xuICAgICAgc2VnczogcHJldmlld1NlZ3MsXG4gICAgICBjaXJjbGVzOiBjaXJjbGVzLm1hcCgoYykgPT4gW2MuY3gsIGMuY3ksIGMucl0pLFxuICAgIH0sXG4gICAgY3V0b3V0cyxcbiAgfTtcbn1cblxuY29uc3Qgcm91bmQ0ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTAwMDApIC8gMTAwMDA7XG5jb25zdCByb3VuZDkgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxZTkpIC8gMWU5O1xuY29uc3Qgcm91bmQxID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTApIC8gMTA7XG4iLCAiaW1wb3J0IGZzIGZyb20gXCJub2RlOmZzXCI7XHJcbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIjtcclxuaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcyB9IGZyb20gXCIuL3R5cGVzXCI7XHJcbmltcG9ydCB7IGRlZmF1bHRUYXJpZmZzLCBkZWZhdWx0TWF0ZXJpYWxzLCBkZWZhdWx0U2hlZXQsIERFRkFVTFRfTU9ERUwgfSBmcm9tIFwiLi9kZWZhdWx0c1wiO1xyXG5pbXBvcnQgeyBlbmNyeXB0U2VjcmV0LCBkZWNyeXB0U2VjcmV0IH0gZnJvbSBcIi4vY3J5cHRvXCI7XHJcbmltcG9ydCB7IFNURF9MRUdTLCBTVERfVEhJQ0tORVNTRVMgfSBmcm9tIFwiLi9jYWxjXCI7XHJcblxyXG4vLyBcdTA0NDBcdTA0MzVcdTA0NERcdTA0M0FcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0NDIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0M0VcdTA0MzJcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzhcdTA0M0NcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggKFx1MDQ0Mlx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QilcclxuZXhwb3J0IHsgREVGQVVMVF9NT0RFTCB9O1xyXG5cclxuLyoqIFx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzAsIFx1MDQzQVx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDQ0XHUwNDM1XHUwNDM5XHUwNDQxIFx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDMwICovXHJcbmV4cG9ydCBjb25zdCBLRVlfTUFTSyA9IFwiXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXCI7XHJcblxyXG50eXBlIFJvdyA9IFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xyXG5cclxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzNSBcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0U6IG51bGwvdW5kZWZpbmVkL1x1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgXHUyMTkyIE5hTiAoTnVtYmVyKG51bGwpID09PSAwIFx1MDQzRFx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0M0JcdTA0MzZcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ1XHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzApICovXHJcbmZ1bmN0aW9uIHRvTnVtKHY6IHVua25vd24pOiBudW1iZXIge1xyXG4gIGlmICh0eXBlb2YgdiA9PT0gXCJudW1iZXJcIikgcmV0dXJuIHY7XHJcbiAgaWYgKHR5cGVvZiB2ID09PSBcInN0cmluZ1wiICYmIHYudHJpbSgpICE9PSBcIlwiKSByZXR1cm4gTnVtYmVyKHYpO1xyXG4gIHJldHVybiBOYU47XHJcbn1cclxuXHJcbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0NjogXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDRCIFx1MDBBQlx1MDQzNFx1MDQzRSBYIC8gXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIChcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzMgbWF4TW0sIFx1MDQ0MyBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgbGVnTW0gPSBcdTIyMUUvbnVsbCkgKi9cclxuZnVuY3Rpb24gaXNPbGRSYW5nZXMocm93czogdW5rbm93bltdLCBvbGRLZXk6IFwibWF4TW1cIiB8IFwibGVnTW1cIik6IGJvb2xlYW4ge1xyXG4gIGNvbnN0IHJlY3MgPSByb3dzLmZpbHRlcigocik6IHIgaXMgUm93ID0+ICEhciAmJiB0eXBlb2YgciA9PT0gXCJvYmplY3RcIik7XHJcbiAgaWYgKCFyZWNzLmxlbmd0aCkgcmV0dXJuIGZhbHNlO1xyXG4gIGlmIChvbGRLZXkgPT09IFwibWF4TW1cIikgcmV0dXJuIHJlY3Muc29tZSgocikgPT4gXCJtYXhNbVwiIGluIHIpO1xyXG4gIC8vIFx1MDQ0MyBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM5IFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0MiBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwNDM3XHUwNDMwXHUwNDNBXHUwNDMwXHUwNDNEXHUwNDQ3XHUwNDM4XHUwNDMyXHUwNDMwXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzOSBcdTAwQUJcdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgKEluZmluaXR5IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0MzggXHUwNDMyIEpTT04gXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDQxXHUwNDRGIG51bGwpXHJcbiAgcmV0dXJuIHJlY3Muc29tZSgocikgPT4gci5sZWdNbSA9PSBudWxsIHx8ICFOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKHIubGVnTW0pKSk7XHJcbn1cclxuXHJcbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDRCIFx1MjE5MiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QvXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyIChcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NEZcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYpICovXHJcbmZ1bmN0aW9uIGV4cGFuZE9sZFJhbmdlcyhcclxuICByb3dzOiBSb3dbXSxcclxuICBvbGRLZXk6IFwibWF4TW1cIiB8IFwibGVnTW1cIixcclxuICBuZXdLZXk6IFwidGhpY2tuZXNzTW1cIiB8IFwibGVnTW1cIixcclxuICB2YWx1ZUtleTogc3RyaW5nLFxyXG4gIHN0YW5kYXJkOiBudW1iZXJbXSxcclxuKTogUm93W10ge1xyXG4gIGNvbnN0IGxpbWl0cyA9IHJvd3MubWFwKChyKSA9PiAocltvbGRLZXldID09IG51bGwgPyBJbmZpbml0eSA6IE51bWJlcihyW29sZEtleV0pKSk7XHJcbiAgY29uc3QgZXh0cmEgPSBsaW1pdHMuZmlsdGVyKCh2KSA9PiBOdW1iZXIuaXNGaW5pdGUodikgJiYgdiA+IDApO1xyXG4gIGNvbnN0IGtleXMgPSBbLi4ubmV3IFNldChbLi4uc3RhbmRhcmQsIC4uLmV4dHJhXSldLnNvcnQoKGEsIGIpID0+IGEgLSBiKTtcclxuICBjb25zdCBvdXQ6IFJvd1tdID0gW107XHJcbiAgZm9yIChjb25zdCBrIG9mIGtleXMpIHtcclxuICAgIGxldCB2YWx1ZSA9IHRvTnVtKHJvd3Nbcm93cy5sZW5ndGggLSAxXT8uW3ZhbHVlS2V5XSk7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvd3MubGVuZ3RoOyBpKyspIHtcclxuICAgICAgaWYgKGsgPD0gbGltaXRzW2ldKSB7XHJcbiAgICAgICAgdmFsdWUgPSB0b051bShyb3dzW2ldW3ZhbHVlS2V5XSk7XHJcbiAgICAgICAgYnJlYWs7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUodmFsdWUpICYmIHZhbHVlID49IDApIG91dC5wdXNoKHsgW25ld0tleV06IGssIFt2YWx1ZUtleV06IHZhbHVlIH0pO1xyXG4gIH1cclxuICByZXR1cm4gb3V0O1xyXG59XHJcblxyXG4vKiogXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzA6IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQzQyBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzggXHUwNDQxIFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzQyBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0M0VcdTA0M0MgPiAwLCBcdTA0NDFcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSwgXHUwNDM0XHUwNDQzXHUwNDMxXHUwNDNCXHUwNDM4IFx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQzQyAqL1xyXG5mdW5jdGlvbiBub3JtYWxpemVFeGFjdFJvd3Mocm93czogdW5rbm93bltdIHwgdW5kZWZpbmVkLCBrZXk6IHN0cmluZywgdmFsdWVLZXk6IHN0cmluZyk6IFJvd1tdIHtcclxuICBjb25zdCBvdXQ6IFJvd1tdID0gW107XHJcbiAgZm9yIChjb25zdCByIG9mIHJvd3MgPz8gW10pIHtcclxuICAgIGlmICghciB8fCB0eXBlb2YgciAhPT0gXCJvYmplY3RcIikgY29udGludWU7XHJcbiAgICBjb25zdCByZWMgPSByIGFzIFJvdztcclxuICAgIGNvbnN0IGsgPSB0b051bShyZWNba2V5XSk7XHJcbiAgICBjb25zdCB2ID0gdG9OdW0ocmVjW3ZhbHVlS2V5XSk7XHJcbiAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGspICYmIGsgPiAwICYmIE51bWJlci5pc0Zpbml0ZSh2KSAmJiB2ID49IDApIHtcclxuICAgICAgb3V0LnB1c2goeyBba2V5XTogaywgW3ZhbHVlS2V5XTogdiB9KTtcclxuICAgIH1cclxuICB9XHJcbiAgb3V0LnNvcnQoKGEsIGIpID0+IChhW2tleV0gYXMgbnVtYmVyKSAtIChiW2tleV0gYXMgbnVtYmVyKSk7XHJcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8bnVtYmVyPigpO1xyXG4gIHJldHVybiBvdXQuZmlsdGVyKChyKSA9PiB7XHJcbiAgICBjb25zdCBrID0gcltrZXldIGFzIG51bWJlcjtcclxuICAgIGlmIChzZWVuLmhhcyhrKSkgcmV0dXJuIGZhbHNlO1xyXG4gICAgc2Vlbi5hZGQoayk7XHJcbiAgICByZXR1cm4gdHJ1ZTtcclxuICB9KTtcclxufVxyXG5cclxuLyoqIFx1MDQyMlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMC1cdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0JcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEI6IFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEL1x1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAqL1xyXG5mdW5jdGlvbiBzZWVkVGFibGUoc3RhbmRhcmQ6IG51bWJlcltdLCBrZXk6IHN0cmluZywgdmFsdWVLZXk6IHN0cmluZywgdmFsdWU6IG51bWJlcik6IFJvd1tdIHtcclxuICBjb25zdCB2ID0gdG9OdW0odmFsdWUpO1xyXG4gIGlmICghTnVtYmVyLmlzRmluaXRlKHYpIHx8IHYgPCAwKSByZXR1cm4gW107XHJcbiAgcmV0dXJuIHN0YW5kYXJkLm1hcCgoaykgPT4gKHsgW2tleV06IGssIFt2YWx1ZUtleV06IHYgfSkpO1xyXG59XHJcblxyXG4vKiogXHUwNDFGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQTogXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzNVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0RcdTA0MzVcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFLCBcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzUgbnVsbCAoXHUwNDMxXHUwNDM4XHUwNDQyXHUwNDMwXHUwNDRGIFx1MjE5MiBcdTA0MzRcdTA0MzVcdTA0NDRcdTA0M0VcdTA0M0JcdTA0NDJcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwKSAqL1xyXG5mdW5jdGlvbiBmbGF0UHJpY2UodjogdW5rbm93bik6IG51bWJlciB8IG51bGwge1xyXG4gIGNvbnN0IG4gPSB0b051bSh2KTtcclxuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pICYmIG4gPj0gMCA/IG4gOiBudWxsO1xyXG59XHJcblxyXG4vKiogXHUwNDIyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDBBQlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMC9cdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMTkyIFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQjogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYsIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEYgXHUyMTkyIFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0MiAqL1xyXG5mdW5jdGlvbiBtaWdyYXRlVGFibGUoXHJcbiAgc3RvcmVkOiB1bmtub3duLFxyXG4gIG9sZEtleTogXCJtYXhNbVwiIHwgXCJsZWdNbVwiLFxyXG4gIG5ld0tleTogXCJ0aGlja25lc3NNbVwiIHwgXCJsZWdNbVwiLFxyXG4gIHZhbHVlS2V5OiBzdHJpbmcsXHJcbiAgc3RhbmRhcmQ6IG51bWJlcltdLFxyXG4gIGZhbGxiYWNrOiBSb3dbXSxcclxuKTogUm93W10ge1xyXG4gIGlmICghQXJyYXkuaXNBcnJheShzdG9yZWQpIHx8ICFzdG9yZWQubGVuZ3RoKSByZXR1cm4gbm9ybWFsaXplRXhhY3RSb3dzKGZhbGxiYWNrLCBuZXdLZXksIHZhbHVlS2V5KTtcclxuICBjb25zdCByb3dzID0gaXNPbGRSYW5nZXMoc3RvcmVkLCBvbGRLZXkpXHJcbiAgICA/IGV4cGFuZE9sZFJhbmdlcyhzdG9yZWQgYXMgUm93W10sIG9sZEtleSwgbmV3S2V5LCB2YWx1ZUtleSwgc3RhbmRhcmQpXHJcbiAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyhzdG9yZWQsIG5ld0tleSwgdmFsdWVLZXkpO1xyXG4gIHJldHVybiByb3dzLmxlbmd0aCA/IHJvd3MgOiBub3JtYWxpemVFeGFjdFJvd3MoZmFsbGJhY2ssIG5ld0tleSwgdmFsdWVLZXkpO1xyXG59XHJcblxyXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1OiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDRCIFx1MDBBQlx1MDQzNFx1MDQzRS9cdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgXHUyMTkyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgKi9cclxuZnVuY3Rpb24gbWlncmF0ZU1hdGVyaWFscyhtYXRlcmlhbHM6IE1hdGVyaWFsW10pOiBNYXRlcmlhbFtdIHtcclxuICByZXR1cm4gbWF0ZXJpYWxzLm1hcCgobSkgPT4ge1xyXG4gICAgaWYgKCFtLnByaWNlVGllcnM/Lmxlbmd0aCkgcmV0dXJuIG07XHJcbiAgICBjb25zdCByYXcgPSBtLnByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXTtcclxuICAgIGNvbnN0IHJvd3MgPSBpc09sZFJhbmdlcyhyYXcsIFwibWF4TW1cIilcclxuICAgICAgPyBleHBhbmRPbGRSYW5nZXMocmF3LCBcIm1heE1tXCIsIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZVBlclRvblwiLCBTVERfVEhJQ0tORVNTRVMpXHJcbiAgICAgIDogbm9ybWFsaXplRXhhY3RSb3dzKHJhdywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyVG9uXCIpO1xyXG4gICAgaWYgKCFyb3dzLmxlbmd0aCkge1xyXG4gICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBtO1xyXG4gICAgICByZXR1cm4gcmVzdDtcclxuICAgIH1cclxuICAgIC8vIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDQyXHUwNDMwIFx1MDQzNlx1MDQzNSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QgXHUyMDE0IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwLCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzBcclxuICAgIGNvbnN0IHByaWNlcyA9IHJvd3MubWFwKChyKSA9PiBOdW1iZXIoci5wcmljZVBlclRvbikpO1xyXG4gICAgaWYgKHByaWNlcy5ldmVyeSgocCkgPT4gcCA9PT0gcHJpY2VzWzBdKSkge1xyXG4gICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBtO1xyXG4gICAgICByZXR1cm4geyAuLi5yZXN0LCBwcmljZVBlclRvbjogcHJpY2VzWzBdIH07XHJcbiAgICB9XHJcbiAgICByZXR1cm4geyAuLi5tLCBwcmljZVRpZXJzOiByb3dzIGFzIHVua25vd24gYXMgTWF0ZXJpYWxbXCJwcmljZVRpZXJzXCJdIH07XHJcbiAgfSk7XHJcbn1cclxuXHJcbi8qKiBcdTA0MjVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUyMDE0IEpTT04tXHUwNDQ0XHUwNDMwXHUwNDM5XHUwNDNCIFx1MDQzMiB1c2VyRGF0YSAoXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRFx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0NcdTA0M0VcdTA0MzRcdTA0NDNcdTA0M0JcdTA0MzVcdTA0MzksIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0OVx1MDQzNSBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0FcdTA0MzAgLmV4ZSkgKi9cclxuZXhwb3J0IHR5cGUgRGIgPSBzdHJpbmc7XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFNldHRpbmdzIHtcclxuICBhcGlLZXk6IHN0cmluZztcclxuICBtb2RlbDogc3RyaW5nO1xyXG4gIHRhcmlmZnM6IFRhcmlmZnM7XHJcbiAgbWF0ZXJpYWxzOiBNYXRlcmlhbFtdO1xyXG4gIC8qKiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKi9cclxuICBzaGVldDogeyB3OiBudW1iZXI7IGg6IG51bWJlcjsga2VyZjogbnVtYmVyIH07XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgQ2FsY3VsYXRpb24ge1xyXG4gIGlkOiBzdHJpbmc7XHJcbiAgdGl0bGU6IHN0cmluZztcclxuICBzdGF0dXM6IFwiZHJhZnRcIiB8IFwicmVhZHlcIjtcclxuICBjcmVhdGVkQXQ6IHN0cmluZztcclxuICB0b3RhbDogbnVtYmVyO1xyXG4gIHF0eTogbnVtYmVyO1xyXG4gIHBheWxvYWQ6IHN0cmluZztcclxufVxyXG5cclxuaW50ZXJmYWNlIFN0b3JlIHtcclxuICBzZXR0aW5ncz86IFNldHRpbmdzO1xyXG4gIGhpc3Rvcnk6IENhbGN1bGF0aW9uW107XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGxvYWQoZmlsZTogRGIpOiBTdG9yZSB7XHJcbiAgdHJ5IHtcclxuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdLCAuLi4oSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMoZmlsZSwgXCJ1dGY4XCIpKSBhcyBPbWl0PFN0b3JlLCBcImhpc3RvcnlcIj4gJiBQYXJ0aWFsPFN0b3JlPikgfTtcclxuICB9IGNhdGNoIHtcclxuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdIH07XHJcbiAgfVxyXG59XHJcblxyXG5mdW5jdGlvbiBwZXJzaXN0KGZpbGU6IERiLCBzdG9yZTogU3RvcmUpOiB2b2lkIHtcclxuICBmcy5ta2RpclN5bmMocGF0aC5kaXJuYW1lKGZpbGUpLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KTtcclxuICBmcy53cml0ZUZpbGVTeW5jKGZpbGUsIEpTT04uc3RyaW5naWZ5KHN0b3JlLCBudWxsLCAxKSwgXCJ1dGY4XCIpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlU2NoZW1hKGRiOiBEYik6IHZvaWQge1xyXG4gIHBlcnNpc3QoZGIsIGxvYWQoZGIpKTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGdldFNldHRpbmdzKGRiOiBEYiwgb3B0cz86IHsgbWFza0tleT86IGJvb2xlYW4gfSk6IFNldHRpbmdzIHtcclxuICBjb25zdCBkID0gZGVmYXVsdFRhcmlmZnMoKTtcclxuICBjb25zdCBzID1cclxuICAgIGxvYWQoZGIpLnNldHRpbmdzID8/IHtcclxuICAgICAgYXBpS2V5OiBcIlwiLFxyXG4gICAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcclxuICAgICAgdGFyaWZmczogZCxcclxuICAgICAgbWF0ZXJpYWxzOiBkZWZhdWx0TWF0ZXJpYWxzKCksXHJcbiAgICAgIHNoZWV0OiBkZWZhdWx0U2hlZXQoKSxcclxuICAgIH07XHJcbiAgY29uc3QgZnVsbDogU2V0dGluZ3MgPSB7XHJcbiAgICAuLi5zLFxyXG4gICAgLy8gXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzN1x1MDQzMFx1MDQ0NFx1MDQzOFx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMDogXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDNFXHUwNDQwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0RSBcdTA0M0RcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0M0RcclxuICAgIG1vZGVsOiBERUZBVUxUX01PREVMLFxyXG4gICAgc2hlZXQ6IHMuc2hlZXQgPz8gZGVmYXVsdFNoZWV0KCksXHJcbiAgICB0YXJpZmZzOiBtaWdyYXRlVGFyaWZmcyhzLnRhcmlmZnMsIGQpLFxyXG4gICAgbWF0ZXJpYWxzOiBtaWdyYXRlTWF0ZXJpYWxzKHMubWF0ZXJpYWxzID8/IGRlZmF1bHRNYXRlcmlhbHMoKSksXHJcbiAgfTtcclxuICBmdWxsLmFwaUtleSA9IGRlY3J5cHRTZWNyZXQoZnVsbC5hcGlLZXkpO1xyXG4gIGlmIChvcHRzPy5tYXNrS2V5ICYmIGZ1bGwuYXBpS2V5KSBmdWxsLmFwaUtleSA9IEtFWV9NQVNLO1xyXG4gIHJldHVybiBmdWxsO1xyXG59XHJcblxyXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzQVx1MDQzRVx1MDQ0RFx1MDQ0NFx1MDQ0NFx1MDQzOFx1MDQ0Nlx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0QiAoXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDBEN2ssIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMCBcdTAwRDdrKSBcdTA0MzggXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDRCIFx1MDBBQlx1MDQzNFx1MDQzRS9cdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgXHUyMTkyIFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQ0Qlx1MDQzNSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QvXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDMyICovXHJcbmZ1bmN0aW9uIG1pZ3JhdGVUYXJpZmZzKHN0b3JlZDogUGFydGlhbDxUYXJpZmZzPiB8IHVuZGVmaW5lZCwgZDogVGFyaWZmcyk6IFRhcmlmZnMge1xyXG4gIGNvbnN0IG9sZCA9IChzdG9yZWQgPz8ge30pIGFzIFBhcnRpYWw8VGFyaWZmcz4gJiB7XHJcbiAgICBjdXRUaGlja25lc3NLPzogeyBtYXhNbTogbnVtYmVyOyBrOiBudW1iZXIgfVtdO1xyXG4gICAgd2VsZExlZ0s/OiB7IGxlZ01tOiBudW1iZXI7IGs6IG51bWJlciB9W107XHJcbiAgfTtcclxuICBsZXQgY3V0UmF3OiB1bmtub3duID0gb2xkLmN1dFByaWNlVGllcnM7XHJcbiAgbGV0IHdlbGRSYXc6IHVua25vd24gPSBvbGQud2VsZFByaWNlVGllcnM7XHJcbiAgaWYgKCghQXJyYXkuaXNBcnJheShjdXRSYXcpIHx8ICFjdXRSYXcubGVuZ3RoKSAmJiBvbGQuY3V0VGhpY2tuZXNzSz8ubGVuZ3RoKSB7XHJcbiAgICBjdXRSYXcgPSBvbGQuY3V0VGhpY2tuZXNzSy5tYXAoKHIpID0+ICh7XHJcbiAgICAgIG1heE1tOiByLm1heE1tLFxyXG4gICAgICBwcmljZVBlck1ldGVyOiByb3VuZE0oci5rICogKHN0b3JlZD8uY3V0UGVyTWV0ZXIgPz8gZC5jdXRQZXJNZXRlcikpLFxyXG4gICAgfSkpO1xyXG4gIH1cclxuICBpZiAoKCFBcnJheS5pc0FycmF5KHdlbGRSYXcpIHx8ICF3ZWxkUmF3Lmxlbmd0aCkgJiYgb2xkLndlbGRMZWdLPy5sZW5ndGgpIHtcclxuICAgIHdlbGRSYXcgPSBvbGQud2VsZExlZ0subWFwKChyKSA9PiAoe1xyXG4gICAgICBsZWdNbTogci5sZWdNbSxcclxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LndlbGRQZXJNZXRlciA/PyBkLndlbGRQZXJNZXRlcikpLFxyXG4gICAgfSkpO1xyXG4gIH1cclxuICAvLyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyIFx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzQiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzUgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIChcdTIwQkQvXHUwNDNDLCBcdTIwQkQvXHUwNDMzXHUwNDM4XHUwNDMxKSBcdTIwMTQgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QiBcdTA0M0RcdTA0MzVcdTA0NDIsIFx1MDQzN1x1MDQzMFx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0MzVcdTA0NTEgXHUwNDREXHUwNDQyXHUwNDM4XHUwNDNDXHUwNDM4IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMFx1MDQzQ1x1MDQzOCwgXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0MzRcdTA0MzVcdTA0NDRcdTA0M0VcdTA0M0JcdTA0NDJcdTA0M0VcdTA0M0M7XHJcbiAgLy8gXHUwNDMxXHUwNDM4XHUwNDQyXHUwNDMwXHUwNDRGIChcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0MzBcdTA0NEYvbnVsbCkgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTIxOTIgXHUwNDM0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMFxyXG4gIGNvbnN0IGN1dEZsYXQgPSBmbGF0UHJpY2Uoc3RvcmVkPy5jdXRQZXJNZXRlcik7XHJcbiAgY29uc3Qgd2VsZEZsYXQgPSBmbGF0UHJpY2Uoc3RvcmVkPy53ZWxkUGVyTWV0ZXIpO1xyXG4gIGNvbnN0IGJlbmRGbGF0ID0gZmxhdFByaWNlKHN0b3JlZD8uYmVuZEVhY2gpO1xyXG4gIGNvbnN0IGN1dEZhbGxiYWNrID1cclxuICAgIGN1dEZsYXQgIT09IG51bGxcclxuICAgICAgPyBzZWVkVGFibGUoU1REX1RISUNLTkVTU0VTLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJNZXRlclwiLCBjdXRGbGF0KVxyXG4gICAgICA6IChkLmN1dFByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSk7XHJcbiAgY29uc3Qgd2VsZEZhbGxiYWNrID1cclxuICAgIHdlbGRGbGF0ICE9PSBudWxsXHJcbiAgICAgID8gc2VlZFRhYmxlKFNURF9MRUdTLCBcImxlZ01tXCIsIFwicHJpY2VQZXJNZXRlclwiLCB3ZWxkRmxhdClcclxuICAgICAgOiAoZC53ZWxkUHJpY2VUaWVycyBhcyB1bmtub3duIGFzIFJvd1tdKTtcclxuICAvLyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4OiBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzQiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0NDNcdTA0NEUgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDQzIFx1MjAxNCBcdTA0NDFcdTA0M0VcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0NEZcdTA0MzVcdTA0M0MgXHUwNDM1XHUwNDUxIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEOyBcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzUgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMFx1MDQzQ1xyXG4gIGNvbnN0IGJlbmRGYWxsYmFjayA9XHJcbiAgICBiZW5kRmxhdCAhPT0gbnVsbCAmJiBiZW5kRmxhdCAhPT0gZC5iZW5kRWFjaFxyXG4gICAgICA/IHNlZWRUYWJsZShTVERfVEhJQ0tORVNTRVMsIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZUVhY2hcIiwgYmVuZEZsYXQpXHJcbiAgICAgIDogKGQuYmVuZFByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSk7XHJcblxyXG4gIGNvbnN0IG91dDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7XHJcbiAgICAuLi5kLFxyXG4gICAgLi4uc3RvcmVkLFxyXG4gICAgcGllcmNlRWFjaDogc3RvcmVkPy5waWVyY2VFYWNoID8/IGQucGllcmNlRWFjaCxcclxuICAgIGJlbmRFYWNoOiBzdG9yZWQ/LmJlbmRFYWNoID8/IGQuYmVuZEVhY2gsXHJcbiAgICBnYXBCeVRoaWNrbmVzczogbWlncmF0ZVRhYmxlKFxyXG4gICAgICBzdG9yZWQ/LmdhcEJ5VGhpY2tuZXNzLFxyXG4gICAgICBcIm1heE1tXCIsXHJcbiAgICAgIFwidGhpY2tuZXNzTW1cIixcclxuICAgICAgXCJnYXBNbVwiLFxyXG4gICAgICBTVERfVEhJQ0tORVNTRVMsXHJcbiAgICAgIGQuZ2FwQnlUaGlja25lc3MgYXMgdW5rbm93biBhcyBSb3dbXSxcclxuICAgICksXHJcbiAgICBjdXRQcmljZVRpZXJzOiBtaWdyYXRlVGFibGUoXHJcbiAgICAgIGN1dFJhdyxcclxuICAgICAgXCJtYXhNbVwiLFxyXG4gICAgICBcInRoaWNrbmVzc01tXCIsXHJcbiAgICAgIFwicHJpY2VQZXJNZXRlclwiLFxyXG4gICAgICBTVERfVEhJQ0tORVNTRVMsXHJcbiAgICAgIGN1dEZhbGxiYWNrLFxyXG4gICAgKSxcclxuICAgIGJlbmRQcmljZVRpZXJzOiBtaWdyYXRlVGFibGUoXHJcbiAgICAgIHN0b3JlZD8uYmVuZFByaWNlVGllcnMsXHJcbiAgICAgIFwibWF4TW1cIixcclxuICAgICAgXCJ0aGlja25lc3NNbVwiLFxyXG4gICAgICBcInByaWNlRWFjaFwiLFxyXG4gICAgICBTVERfVEhJQ0tORVNTRVMsXHJcbiAgICAgIGJlbmRGYWxsYmFjayxcclxuICAgICksXHJcbiAgICB3ZWxkUHJpY2VUaWVyczogbWlncmF0ZVRhYmxlKFxyXG4gICAgICB3ZWxkUmF3LFxyXG4gICAgICBcImxlZ01tXCIsXHJcbiAgICAgIFwibGVnTW1cIixcclxuICAgICAgXCJwcmljZVBlck1ldGVyXCIsXHJcbiAgICAgIFNURF9MRUdTLFxyXG4gICAgICB3ZWxkRmFsbGJhY2ssXHJcbiAgICApLFxyXG4gIH07XHJcbiAgZGVsZXRlIG91dC5jdXRUaGlja25lc3NLO1xyXG4gIGRlbGV0ZSBvdXQud2VsZExlZ0s7XHJcbiAgcmV0dXJuIG91dCBhcyB1bmtub3duIGFzIFRhcmlmZnM7XHJcbn1cclxuXHJcbmNvbnN0IHJvdW5kTSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwMCkgLyAxMDA7XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZWQ6IFNldHRpbmdzID1cclxuICAgIHMuYXBpS2V5ID09PSBLRVlfTUFTS1xyXG4gICAgICA/IHsgLi4ucywgYXBpS2V5OiBnZXRTZXR0aW5ncyhkYikuYXBpS2V5IH0gLy8gXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MjAxNCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDNEXHUwNDM1IFx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQzNVx1MDQzQ1xyXG4gICAgICA6IHM7XHJcbiAgY29uc3Qgb3V0OiBTZXR0aW5ncyA9IHtcclxuICAgIC4uLnN0b3JlZCxcclxuICAgIG1vZGVsOiBERUZBVUxUX01PREVMLFxyXG4gICAgYXBpS2V5OiBzdG9yZWQuYXBpS2V5ID8gZW5jcnlwdFNlY3JldChzdG9yZWQuYXBpS2V5KSA6IFwiXCIsXHJcbiAgfTtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLnNldHRpbmdzID0gb3V0O1xyXG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGxpc3RIaXN0b3J5KGRiOiBEYik6IENhbGN1bGF0aW9uW10ge1xyXG4gIHJldHVybiBsb2FkKGRiKS5oaXN0b3J5O1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2F2ZUNhbGN1bGF0aW9uKGRiOiBEYiwgYzogQ2FsY3VsYXRpb24pOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLmhpc3RvcnkucHVzaChjKTtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XHJcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcclxuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5tYXAoKHgpID0+ICh4LmlkID09PSBjLmlkID8gYyA6IHgpKTtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBkZWxldGVDYWxjdWxhdGlvbihkYjogRGIsIGlkOiBzdHJpbmcpOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLmhpc3RvcnkgPSBzdG9yZS5oaXN0b3J5LmZpbHRlcigoeCkgPT4geC5pZCAhPT0gaWQpO1xyXG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcclxufVxyXG4iLCAiaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcyB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbi8qKiBcdTA0MUNcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDE4XHUwNDE4IFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKFx1MDQzMVx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0RiwgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzgpICovXG5leHBvcnQgY29uc3QgREVGQVVMVF9NT0RFTCA9IFwiZ3B0LTYtbHVuYVwiO1xuXG4vKipcbiAqIFx1MDQxNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0NEIgXHUyMDE0IFx1MDQ0MFx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0VcdTA0NDBcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NEIgKFx1MDQzNFx1MDQzNVx1MDQzQVx1MDQzMFx1MDQzMVx1MDQ0MFx1MDQ0QyAyMDI2KSwgXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzBcdTA0NDUuXG4gKiBcdTA0MjZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDRCIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEIChcdTA0M0NcdTA0M0MpIFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDJcdTA0M0VcdTA0MzIgKFx1MDQzQ1x1MDQzQykgXHUyMDE0IFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0M0VcdTA0MzIgXHUwMEFCXHUwNDM0XHUwNDNFXHUwMEJCL1x1MDBBQlx1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNVx1MDBCQi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRUYXJpZmZzKCk6IFRhcmlmZnMge1xuICByZXR1cm4ge1xuICAgIHdhc3RlUmF0ZTogMC4xNSxcbiAgICBiZW5kRWFjaDogNDAsXG4gICAgemluY1BlclRvbjogMzYwMDAsXG4gICAgbWFya3VwUGN0OiAwLFxuICAgIHBpZXJjZUVhY2g6IDEwLFxuICAgIGdhcEJ5VGhpY2tuZXNzOiBbXG4gICAgICB7IHRoaWNrbmVzc01tOiAxLCBnYXBNbTogMyB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMS41LCBnYXBNbTogMyB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMiwgZ2FwTW06IDMgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDMsIGdhcE1tOiA1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA0LCBnYXBNbTogNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNSwgZ2FwTW06IDUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDYsIGdhcE1tOiA1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA4LCBnYXBNbTogNiB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTAsIGdhcE1tOiA2IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxMiwgZ2FwTW06IDYgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDE2LCBnYXBNbTogOCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMjAsIGdhcE1tOiA4IH0sXG4gICAgXSxcbiAgICBjdXRQZXJNZXRlcjogMzUsXG4gICAgY3V0UHJpY2VUaWVyczogW1xuICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyTWV0ZXI6IDI4IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VQZXJNZXRlcjogMzUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlUGVyTWV0ZXI6IDM1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VQZXJNZXRlcjogNDkgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEwLCBwcmljZVBlck1ldGVyOiA0OSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTIsIHByaWNlUGVyTWV0ZXI6IDQ5IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxNiwgcHJpY2VQZXJNZXRlcjogNzAgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDIwLCBwcmljZVBlck1ldGVyOiA3MCB9LFxuICAgIF0sXG4gICAgYmVuZFByaWNlVGllcnM6IFtcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEsIHByaWNlRWFjaDogMjUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VFYWNoOiAyOCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMiwgcHJpY2VFYWNoOiAzMCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMywgcHJpY2VFYWNoOiA0MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VFYWNoOiA1MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNSwgcHJpY2VFYWNoOiA2MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNiwgcHJpY2VFYWNoOiA3MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VFYWNoOiA5MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTAsIHByaWNlRWFjaDogMTIwIH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxMiwgcHJpY2VFYWNoOiAxNTAgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDE2LCBwcmljZUVhY2g6IDIwMCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMjAsIHByaWNlRWFjaDogMjYwIH0sXG4gICAgXSxcbiAgICB3ZWxkUGVyTWV0ZXI6IDgwMCxcbiAgICB3ZWxkUHJpY2VUaWVyczogW1xuICAgICAgeyBsZWdNbTogMywgcHJpY2VQZXJNZXRlcjogNjQwIH0sXG4gICAgICB7IGxlZ01tOiA0LCBwcmljZVBlck1ldGVyOiA4MDAgfSxcbiAgICAgIHsgbGVnTW06IDUsIHByaWNlUGVyTWV0ZXI6IDEwNDAgfSxcbiAgICAgIHsgbGVnTW06IDYsIHByaWNlUGVyTWV0ZXI6IDEzNjAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE1hdGVyaWFscygpOiBNYXRlcmlhbFtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogXCJzdDNcIixcbiAgICAgIG5hbWU6IFwiXHUwNDIxXHUwNDQyMyAoXHUwNDQ3XHUwNDUxXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGKVwiLFxuICAgICAgZGVuc2l0eTogNzg1MCxcbiAgICAgIHByaWNlUGVyVG9uOiA3NTAwMCxcbiAgICAgIHByaWNlVGllcnM6IFtcbiAgICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyVG9uOiA4MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZVBlclRvbjogNzUwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VQZXJUb246IDc1MDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlUGVyVG9uOiA3MjAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZVBlclRvbjogNzIwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VQZXJUb246IDcyMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEwLCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogMTIsIHByaWNlUGVyVG9uOiA3MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAxNiwgcHJpY2VQZXJUb246IDcwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDIwLCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgIF0sXG4gICAgICBub1ppbmM6IGZhbHNlLFxuICAgIH0sXG4gICAgeyBpZDogXCIwOWcyc1wiLCBuYW1lOiBcIjA5XHUwNDEzMlx1MDQyMSAoXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGKVwiLCBkZW5zaXR5OiA3ODUwLCBwcmljZVBlclRvbjogODIwMDAsIG5vWmluYzogZmFsc2UgfSxcbiAgICB7IGlkOiBcImlub3hcIiwgbmFtZTogXCJcdTA0MURcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzBcdTA0MzJcdTA0MzVcdTA0MzlcdTA0M0FcdTA0MzAgQUlTSSAzMDRcIiwgZGVuc2l0eTogNzkwMCwgcHJpY2VQZXJUb246IDI2MDAwMCwgbm9aaW5jOiB0cnVlIH0sXG4gICAgeyBpZDogXCJhbHVcIiwgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NEVcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDEwXHUwNDFDXHUwNDMzXCIsIGRlbnNpdHk6IDI3MDAsIHByaWNlUGVyVG9uOiAzMjAwMDAsIG5vWmluYzogdHJ1ZSB9LFxuICBdO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFLCBcdTA0M0NcdTA0M0MgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0U2hlZXQoKSB7XG4gIHJldHVybiB7IHc6IDEyNTAsIGg6IDI1MDAsIGtlcmY6IDMgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVDaXBoZXJpdiwgY3JlYXRlRGVjaXBoZXJpdiwgcmFuZG9tQnl0ZXMsIGNyZWF0ZUhhc2ggfSBmcm9tIFwibm9kZTpjcnlwdG9cIjtcblxuY29uc3QgU0VDUkVUID0gXCJyYXNjaGV0LWFwcDo6b2Mtc2s6OnYxXCI7XG5cbmZ1bmN0aW9uIGtleUJ5dGVzKCk6IEJ1ZmZlciB7XG4gIHJldHVybiBjcmVhdGVIYXNoKFwic2hhMjU2XCIpLnVwZGF0ZShTRUNSRVQpLmRpZ2VzdCgpO1xufVxuXG4vKiogXHUwNDI4XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0M0FcdTA0MzU6IFx1MDBBQmVuYzpcdTAwQkIgKyBiYXNlNjQoaXYgKyBjaXBoZXJ0ZXh0KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGVuY3J5cHRTZWNyZXQocGxhaW46IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGl2ID0gcmFuZG9tQnl0ZXMoMTIpO1xuICBjb25zdCBjaXBoZXIgPSBjcmVhdGVDaXBoZXJpdihcImFlcy0yNTYtZ2NtXCIsIGtleUJ5dGVzKCksIGl2KTtcbiAgY29uc3QgZW5jID0gQnVmZmVyLmNvbmNhdChbY2lwaGVyLnVwZGF0ZShwbGFpbiwgXCJ1dGY4XCIpLCBjaXBoZXIuZmluYWwoKV0pO1xuICBjb25zdCB0YWcgPSBjaXBoZXIuZ2V0QXV0aFRhZygpO1xuICByZXR1cm4gYGVuYzoke0J1ZmZlci5jb25jYXQoW2l2LCB0YWcsIGVuY10pLnRvU3RyaW5nKFwiYmFzZTY0XCIpfWA7XG59XG5cbi8qKiBcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDhcdTA0MzhcdTA0NDRcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwMEFCZW5jOlx1MjAyNlx1MDBCQjsgXHUwNDNFXHUwNDMxXHUwNDRCXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlY3J5cHRTZWNyZXQoc3RvcmVkOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAoIXN0b3JlZC5zdGFydHNXaXRoKFwiZW5jOlwiKSkgcmV0dXJuIHN0b3JlZDtcbiAgY29uc3QgYnVmID0gQnVmZmVyLmZyb20oc3RvcmVkLnNsaWNlKDQpLCBcImJhc2U2NFwiKTtcbiAgY29uc3QgaXYgPSBidWYuc3ViYXJyYXkoMCwgMTIpO1xuICBjb25zdCB0YWcgPSBidWYuc3ViYXJyYXkoMTIsIDI4KTtcbiAgY29uc3QgZW5jID0gYnVmLnN1YmFycmF5KDI4KTtcbiAgY29uc3QgZGVjaXBoZXIgPSBjcmVhdGVEZWNpcGhlcml2KFwiYWVzLTI1Ni1nY21cIiwga2V5Qnl0ZXMoKSwgaXYpO1xuICBkZWNpcGhlci5zZXRBdXRoVGFnKHRhZyk7XG4gIHJldHVybiBCdWZmZXIuY29uY2F0KFtkZWNpcGhlci51cGRhdGUoZW5jKSwgZGVjaXBoZXIuZmluYWwoKV0pLnRvU3RyaW5nKFwidXRmOFwiKTtcbn1cbiIsICJpbXBvcnQgeyByb3VuZDIsIHR5cGUgTWF0ZXJpYWwsIHR5cGUgTWV0YWxJbmZvLCB0eXBlIE9wZXJhdGlvbktleSwgdHlwZSBTbWV0YUlucHV0LCB0eXBlIFNtZXRhUmVzdWx0LCB0eXBlIFNtZXRhUm93LCB0eXBlIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQ0QiBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAsIFx1MDQzQ1x1MDQzQyBcdTIwMTQgXHUwNDQ4XHUwNDMwXHUwNDMzIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0NDUgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0NiBcdTA0NDZcdTA0MzVcdTA0M0QgKi9cbmV4cG9ydCBjb25zdCBTVERfVEhJQ0tORVNTRVMgPSBbMSwgMS41LCAyLCAzLCA0LCA1LCA2LCA4LCAxMCwgMTIsIDE2LCAyMF07XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyXHUwNDRCIFx1MDQ0OFx1MDQzMlx1MDQzMCwgXHUwNDNDXHUwNDNDIFx1MjAxNCBcdTA0NDhcdTA0MzBcdTA0MzMgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQ0NSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0EgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCAqL1xuZXhwb3J0IGNvbnN0IFNURF9MRUdTID0gWzMsIDQsIDUsIDYsIDgsIDEwXTtcblxuLyoqXG4gKiBcdTA0MTdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QiBcdTAwQUJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAvXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MjE5MiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzBcdTAwQkI6IFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzNSBcdTA0NDFcdTA0M0VcdTA0MzJcdTA0M0ZcdTA0MzBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUsXG4gKiBcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzUgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDMwXHUwNDM5XHUwNDQ4XHUwNDM1XHUwNDM1IFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSAoXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzNVx1MDQzRFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzNSBcdTIwMTQgXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1XHUwNDM1LCBcdTA0NDIuXHUwNDM1LiBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQxXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQikuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBsb29rdXBCeUtleTxUPihyb3dzOiBUW10gfCB1bmRlZmluZWQsIGtleToga2V5b2YgVCwgdmFsdWU6IG51bWJlcik6IFQgfCBudWxsIHtcbiAgaWYgKCFyb3dzPy5sZW5ndGgpIHJldHVybiBudWxsO1xuICBsZXQgYmVzdDogVCB8IG51bGwgPSBudWxsO1xuICBsZXQgYmVzdEtleSA9IDA7XG4gIGxldCBiZXN0RGlmZiA9IEluZmluaXR5O1xuICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xuICAgIGNvbnN0IGsgPSBOdW1iZXIocltrZXldKTtcbiAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShrKSkgY29udGludWU7XG4gICAgY29uc3QgZGlmZiA9IE1hdGguYWJzKGsgLSB2YWx1ZSk7XG4gICAgaWYgKGRpZmYgPCBiZXN0RGlmZiAtIDFlLTkgfHwgKE1hdGguYWJzKGRpZmYgLSBiZXN0RGlmZikgPD0gMWUtOSAmJiBrID4gYmVzdEtleSkpIHtcbiAgICAgIGJlc3QgPSByO1xuICAgICAgYmVzdEtleSA9IGs7XG4gICAgICBiZXN0RGlmZiA9IGRpZmY7XG4gICAgfVxuICB9XG4gIHJldHVybiBiZXN0O1xufVxuXG4vKiogXHUwNDE3XHUwNDMwXHUwNDM3XHUwNDNFXHUwNDQwIFx1MDQzQ1x1MDQzNVx1MDQzNlx1MDQzNFx1MDQ0MyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEZcdTA0M0NcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QgKi9cbmV4cG9ydCBmdW5jdGlvbiBnYXBGb3IodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLmdhcEJ5VGhpY2tuZXNzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKT8uZ2FwTW0gPz8gMztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBOZXN0UG9zaXRpb24ge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgTmVzdFJlc3VsdCB7XG4gIGNvdW50OiBudW1iZXI7XG4gIHBvc2l0aW9uczogTmVzdFBvc2l0aW9uW107XG59XG5cbi8qKlxuICogXHUwNDFBXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzRFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzRFx1MDQzMyBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEJcdTA0NDUgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM5OiBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0NEIgXHUwNDQxIFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzQyBcdTA0M0VcdTA0NDBcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzgsXG4gKiBcdTA0M0VcdTA0NDJcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0YgXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQ0MFx1MDQzMFx1MDQ0RiBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzN1x1MDQzRVx1MDQ0MCBcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRGXHUwNDNDXHUwNDM4IFx1MjAxNCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0UuIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG5lc3RPblNoZWV0KFxuICBzaGVldFc6IG51bWJlcixcbiAgc2hlZXRIOiBudW1iZXIsXG4gIGJ3OiBudW1iZXIsXG4gIGJoOiBudW1iZXIsXG4gIG1hcmdpbjogbnVtYmVyLFxuICBnYXA6IG51bWJlcixcbik6IE5lc3RSZXN1bHQge1xuICBjb25zdCBwb3NpdGlvbnM6IE5lc3RQb3NpdGlvbltdID0gW107XG4gIGlmICghKHNoZWV0VyA+IDAgJiYgc2hlZXRIID4gMCAmJiBidyA+IDAgJiYgYmggPiAwKSkgcmV0dXJuIHsgY291bnQ6IDAsIHBvc2l0aW9ucyB9O1xuICBjb25zdCBmcmVlVyA9IHNoZWV0VyAtIDIgKiBtYXJnaW47XG4gIGNvbnN0IGZyZWVIID0gc2hlZXRIIC0gMiAqIG1hcmdpbjtcbiAgaWYgKGZyZWVXIDw9IDAgfHwgZnJlZUggPD0gMCkgcmV0dXJuIHsgY291bnQ6IDAsIHBvc2l0aW9ucyB9O1xuXG4gIGNvbnN0IG9yaWVudGF0aW9uczogW251bWJlciwgbnVtYmVyXVtdID0gW1xuICAgIFtidywgYmhdLFxuICAgIFtiaCwgYnddLFxuICBdO1xuXG4gIGxldCB5ID0gbWFyZ2luO1xuICAvLyBcdTA0MzdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0MzAgXHUwNDNFXHUwNDQyIFx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzNVx1MDQ0N1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDZcdTA0MzhcdTA0M0FcdTA0M0JcdTA0MzA6IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QywgXHUwNDNEXHUwNDM1IFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzMFx1MDQ0RVx1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0UgXHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDM1IFx1MDQzRFx1MDQzOCBcdTA0MzIgXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOFxuICBjb25zdCBtaW5IID0gTWF0aC5taW4oYncsIGJoKTtcbiAgd2hpbGUgKGZyZWVIIC0gKHkgLSBtYXJnaW4pID49IG1pbkgpIHtcbiAgICAvLyBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0M0VcdTA0NDAgXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzMDogXHUwNDMzXHUwNDM0XHUwNDM1IFx1MDQzMiBcdTA0NDBcdTA0NEZcdTA0MzQgXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzVcdTA0MzlcbiAgICBsZXQgYmVzdDogeyBuOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICBmb3IgKGNvbnN0IFtwdywgcGhdIG9mIG9yaWVudGF0aW9ucykge1xuICAgICAgaWYgKHB3ID4gZnJlZVcgfHwgcGggPiBmcmVlSCAtICh5IC0gbWFyZ2luKSkgY29udGludWU7XG4gICAgICBjb25zdCBuID0gTWF0aC5mbG9vcigoZnJlZVcgKyBnYXApIC8gKHB3ICsgZ2FwKSk7XG4gICAgICBpZiAobiA+IDAgJiYgKCFiZXN0IHx8IG4gPiBiZXN0Lm4pKSBiZXN0ID0geyBuLCB3OiBwdywgaDogcGggfTtcbiAgICB9XG4gICAgaWYgKCFiZXN0KSBicmVhaztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJlc3QubjsgaSsrKSB7XG4gICAgICBwb3NpdGlvbnMucHVzaCh7IHg6IG1hcmdpbiArIGkgKiAoYmVzdC53ICsgZ2FwKSwgeSwgdzogYmVzdC53LCBoOiBiZXN0LmggfSk7XG4gICAgfVxuICAgIHkgKz0gYmVzdC5oICsgZ2FwO1xuICB9XG5cbiAgcmV0dXJuIHsgY291bnQ6IHBvc2l0aW9ucy5sZW5ndGgsIHBvc2l0aW9ucyB9O1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMCBcdTIwQkQvXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwICovXG5leHBvcnQgZnVuY3Rpb24gbWF0ZXJpYWxQcmljZShtYXRlcmlhbDogTWF0ZXJpYWwsIHRoaWNrbmVzc01tOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gbG9va3VwQnlLZXkobWF0ZXJpYWwucHJpY2VUaWVycywgXCJ0aGlja25lc3NNbVwiLCB0aGlja25lc3NNbSk/LnByaWNlUGVyVG9uID8/IG1hdGVyaWFsLnByaWNlUGVyVG9uO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwICovXG5leHBvcnQgZnVuY3Rpb24gY3V0UHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLmN1dFByaWNlVGllcnMsIFwidGhpY2tuZXNzTW1cIiwgdGhpY2tuZXNzTW0pPy5wcmljZVBlck1ldGVyID8/IHRhcmlmZnMuY3V0UGVyTWV0ZXI7XG59XG5cbi8qKiBcdTA0MjZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0MzNcdTA0MzhcdTA0MzEgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAgKi9cbmV4cG9ydCBmdW5jdGlvbiBiZW5kUHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLmJlbmRQcmljZVRpZXJzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKT8ucHJpY2VFYWNoID8/IHRhcmlmZnMuYmVuZEVhY2g7XG59XG5cbi8qKiBcdTA0MjZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0MyBcdTA0NDhcdTA0MzJcdTA0MzAgKi9cbmV4cG9ydCBmdW5jdGlvbiB3ZWxkUHJpY2UodGFyaWZmczogVGFyaWZmcywgbGVnTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLndlbGRQcmljZVRpZXJzLCBcImxlZ01tXCIsIGxlZ01tKT8ucHJpY2VQZXJNZXRlciA/PyB0YXJpZmZzLndlbGRQZXJNZXRlcjtcbn1cblxuLyoqIFx1MDQyMVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzNVx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCOiBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0MzBcdTA0MzlcdTA0NDhcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0OFx1MDQzMFx1MDQzMyBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFICovXG5leHBvcnQgZnVuY3Rpb24gbmV4dFJvd1ZhbHVlKGV4aXN0aW5nOiBudW1iZXJbXSwgc3RhbmRhcmQ6IG51bWJlcltdKTogbnVtYmVyIHtcbiAgY29uc3QgbWF4ID0gZXhpc3RpbmcubGVuZ3RoID8gTWF0aC5tYXgoLi4uZXhpc3RpbmcpIDogMDtcbiAgcmV0dXJuIHN0YW5kYXJkLmZpbmQoKHYpID0+IHYgPiBtYXgpID8/IE1hdGgucm91bmQoKG1heCArIDEpICogMTApIC8gMTA7XG59XG5cbi8qKiBcdTA0MURcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QiBcdTAwQUJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAvXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MjE5MiBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzVcdTAwQkI6IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzNVx1MDQzNSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1LCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQ0MyBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzVcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDM4ICovXG5leHBvcnQgZnVuY3Rpb24gYWRkVGllclJvdzxUIGV4dGVuZHMgb2JqZWN0Pihyb3dzOiBUW10sIGtleToga2V5b2YgVCwgc3RhbmRhcmQ6IG51bWJlcltdKTogVFtdIHtcbiAgaWYgKCFyb3dzLmxlbmd0aCkgcmV0dXJuIHJvd3M7XG4gIGNvbnN0IGxhc3QgPSByb3dzW3Jvd3MubGVuZ3RoIC0gMV07XG4gIHJldHVybiBbLi4ucm93cywgeyAuLi5sYXN0LCBba2V5XTogbmV4dFJvd1ZhbHVlKHJvd3MubWFwKChyKSA9PiBOdW1iZXIocltrZXldKSksIHN0YW5kYXJkKSB9IGFzIFRdO1xufVxuXG4vKiogXHUwNDIzXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEI7IFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQ0RVx1MDQ0RSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDMgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDM1XHUwNDNDICovXG5leHBvcnQgZnVuY3Rpb24gcmVtb3ZlVGllclJvdzxUPihyb3dzOiBUW10sIGk6IG51bWJlcik6IFRbXSB7XG4gIHJldHVybiByb3dzLmxlbmd0aCA8PSAxID8gcm93cyA6IHJvd3MuZmlsdGVyKChfLCBpZHgpID0+IGlkeCAhPT0gaSk7XG59XG5cbi8qKiBcdTA0MTRcdTA0M0VcdTA0MzFcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0MzVcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQzMiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NDMgXHUwNDQ2XHUwNDM1XHUwNDNEIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMDogXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBcdTIwMTQgMiBcdTA0M0NcdTA0M0MsIFx1MDQzNFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNSBcdTIwMTQgXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRQcmljZVRpZXIoXG4gIHRpZXJzOiB7IHRoaWNrbmVzc01tOiBudW1iZXI7IHByaWNlUGVyVG9uOiBudW1iZXIgfVtdIHwgdW5kZWZpbmVkLFxuICBiYXNlUHJpY2VQZXJUb246IG51bWJlcixcbik6IHsgdGhpY2tuZXNzTW06IG51bWJlcjsgcHJpY2VQZXJUb246IG51bWJlciB9W10ge1xuICBpZiAoIXRpZXJzPy5sZW5ndGgpIHtcbiAgICByZXR1cm4gW3sgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyVG9uOiBiYXNlUHJpY2VQZXJUb24gfV07XG4gIH1cbiAgY29uc3QgbGFzdCA9IHRpZXJzW3RpZXJzLmxlbmd0aCAtIDFdO1xuICByZXR1cm4gWy4uLnRpZXJzLCB7IC4uLmxhc3QsIHRoaWNrbmVzc01tOiBuZXh0Um93VmFsdWUodGllcnMubWFwKCh0KSA9PiB0LnRoaWNrbmVzc01tKSwgU1REX1RISUNLTkVTU0VTKSB9XTtcbn1cblxuLyoqIFx1MDQxMlx1MDQzNVx1MDQ0MSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzgsIFx1MDQzQVx1MDQzMzogXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQzMlx1MDQzMlx1MDQzRVx1MDQzNCwgXHUwNDNCXHUwNDM4XHUwNDMxXHUwNDNFIChcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMgXHUyMjEyIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0RikgXHUwMEQ3IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTAwRDcgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQyXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDICovXG5leHBvcnQgZnVuY3Rpb24gcGFydFdlaWdodEtnKGlucHV0OiBTbWV0YUlucHV0KTogbnVtYmVyIHtcbiAgaWYgKGlucHV0Lm1hbnVhbFdlaWdodEtnICE9IG51bGwgJiYgaW5wdXQubWFudWFsV2VpZ2h0S2cgPiAwKSByZXR1cm4gaW5wdXQubWFudWFsV2VpZ2h0S2c7XG4gIGNvbnN0IHsgYXJlYU0yLCBob2xlc0FyZWFNMiwgdGhpY2tuZXNzTW0sIG1hdGVyaWFsIH0gPSBpbnB1dDtcbiAgaWYgKCFtYXRlcmlhbCkgcmV0dXJuIDA7XG4gIHJldHVybiAoYXJlYU0yIC0gaG9sZXNBcmVhTTIpICogKHRoaWNrbmVzc01tIC8gMTAwMCkgKiBtYXRlcmlhbC5kZW5zaXR5O1xufVxuXG5jb25zdCBsYWJlbHM6IFJlY29yZDxPcGVyYXRpb25LZXkgfCBcIm1ldGFsXCIsIHN0cmluZz4gPSB7XG4gIG1ldGFsOiBcIlx1MDQxQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlwiLFxuICBjdXQ6IFwiXHUwNDFCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMFwiLFxuICBiZW5kOiBcIlx1MDQxM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMFwiLFxuICB3ZWxkOiBcIlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMFwiLFxuICB6aW5jOiBcIlx1MDQyNlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNVwiLFxufTtcblxuLyoqXG4gKiBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyIFx1MDQ0MVx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0MzIgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDM1IDEgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4LlxuICogcXR5ID4gMSBcdTA0NDNcdTA0M0NcdTA0M0RcdTA0M0VcdTA0MzZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzODsgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDMwIFx1MjAxNCAlIFx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMzXHUwNDQzIChcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0NEIgKyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNtZXRhKGlucHV0OiBTbWV0YUlucHV0LCB0YXJpZmZzOiBUYXJpZmZzLCBtYXJrdXBQY3Q6IG51bWJlcik6IFNtZXRhUmVzdWx0IHtcbiAgY29uc3QgcXR5ID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChpbnB1dC5xdHkpIHx8IDEpO1xuICBjb25zdCB3ZWlnaHRLZyA9IHBhcnRXZWlnaHRLZyhpbnB1dCk7XG4gIGNvbnN0IHdlaWdodFRvbiA9IHdlaWdodEtnIC8gMTAwMDtcbiAgY29uc3Qgb3BzID0gbmV3IFNldDxPcGVyYXRpb25LZXk+KGlucHV0Lm9wZXJhdGlvbnMpO1xuICBpZiAoaW5wdXQubWF0ZXJpYWw/Lm5vWmluYykgb3BzLmRlbGV0ZShcInppbmNcIik7XG5cbiAgY29uc3Qgcm93czogU21ldGFSb3dbXSA9IFtdO1xuXG4gIGxldCBtZXRhbEluZm86IE1ldGFsSW5mbyB8IG51bGwgPSBudWxsO1xuICAvLyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0MzNcdTA0MzRcdTA0MzAgXHUwNDNDXHUwNDRCIFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzOCBcdTA0NDBcdTA0MzVcdTA0MzZcdTA0MzVcdTA0M0MgKFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzApIFx1MDQzOCBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDNEXHUwNDM1IFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOVxuICBpZiAoIWlucHV0LmN1c3RvbWVyTWV0YWwgJiYgb3BzLmhhcyhcImN1dFwiKSkge1xuICAgIGNvbnN0IHByaWNlUGVyVG9uID0gbWF0ZXJpYWxQcmljZShpbnB1dC5tYXRlcmlhbCEsIGlucHV0LnRoaWNrbmVzc01tKTtcbiAgICBsZXQgbWV0YWxBbW91bnQ6IG51bWJlcjtcbiAgICBpZiAoaW5wdXQucGFydHNQZXJTaGVldCA+IDAgJiYgaW5wdXQuc2hlZXQpIHtcbiAgICAgIC8vIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0M0ZcdTA0M0UgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNDOiBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5LCBcdTA0M0VcdTA0NDJcdTA0NDVcdTA0M0VcdTA0MzQgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlxuICAgICAgY29uc3Qgc2hlZXRNMiA9IChpbnB1dC5zaGVldC53ICogaW5wdXQuc2hlZXQuaCkgLyAxZTY7XG4gICAgICBjb25zdCBzaGVldFdlaWdodEtnID0gc2hlZXRNMiAqIChpbnB1dC50aGlja25lc3NNbSAvIDEwMDApICogaW5wdXQubWF0ZXJpYWwhLmRlbnNpdHk7XG4gICAgICBjb25zdCBzaGVldENvc3QgPSByb3VuZDIoKHNoZWV0V2VpZ2h0S2cgLyAxMDAwKSAqIHByaWNlUGVyVG9uKTtcbiAgICAgIGNvbnN0IHNoZWV0cyA9IE1hdGguY2VpbChxdHkgLyBpbnB1dC5wYXJ0c1BlclNoZWV0KTtcbiAgICAgIG1ldGFsQW1vdW50ID0gcm91bmQyKChzaGVldHMgKiBzaGVldENvc3QpIC8gcXR5KTtcbiAgICAgIG1ldGFsSW5mbyA9IHtcbiAgICAgICAgc2hlZXRzLFxuICAgICAgICBwYXJ0c1BlclNoZWV0OiBpbnB1dC5wYXJ0c1BlclNoZWV0LFxuICAgICAgICBzaGVldFdlaWdodEtnOiByb3VuZDIoc2hlZXRXZWlnaHRLZyksXG4gICAgICAgIHNoZWV0Q29zdCxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIG1ldGFsQW1vdW50ID0gcm91bmQyKHdlaWdodFRvbiAqIHByaWNlUGVyVG9uICogKDEgKyB0YXJpZmZzLndhc3RlUmF0ZSkpO1xuICAgIH1cbiAgICByb3dzLnB1c2goeyBrZXk6IFwibWV0YWxcIiwgbGFiZWw6IGxhYmVscy5tZXRhbCwgYW1vdW50OiBtZXRhbEFtb3VudCB9KTtcbiAgfVxuXG4gIGlmIChvcHMuaGFzKFwiY3V0XCIpKSB7XG4gICAgY29uc3QgcGllcmNlQ29zdCA9IGlucHV0LnBpZXJjaW5ncyAqIHRhcmlmZnMucGllcmNlRWFjaDtcbiAgICByb3dzLnB1c2goe1xuICAgICAga2V5OiBcImN1dFwiLFxuICAgICAgbGFiZWw6IGxhYmVscy5jdXQsXG4gICAgICBhbW91bnQ6IHJvdW5kMihcbiAgICAgICAgaW5wdXQuY3V0TGVuZ3RoTSAqIGN1dFByaWNlKHRhcmlmZnMsIGlucHV0LnRoaWNrbmVzc01tKSArIHBpZXJjZUNvc3QsXG4gICAgICApLFxuICAgIH0pO1xuICB9XG4gIGlmIChvcHMuaGFzKFwiYmVuZFwiKSkge1xuICAgIHJvd3MucHVzaCh7XG4gICAgICBrZXk6IFwiYmVuZFwiLFxuICAgICAgbGFiZWw6IGxhYmVscy5iZW5kLFxuICAgICAgYW1vdW50OiByb3VuZDIoaW5wdXQuYmVuZHMgKiBiZW5kUHJpY2UodGFyaWZmcywgaW5wdXQudGhpY2tuZXNzTW0pKSxcbiAgICB9KTtcbiAgfVxuICBpZiAob3BzLmhhcyhcIndlbGRcIikpIHtcbiAgICBjb25zdCB3ZWxkU3VtID0gaW5wdXQud2VsZHMucmVkdWNlKFxuICAgICAgKHN1bSwgdykgPT4gc3VtICsgdy5sZW5ndGhNICogd2VsZFByaWNlKHRhcmlmZnMsIHcubGVnTW0pLFxuICAgICAgMCxcbiAgICApO1xuICAgIHJvd3MucHVzaCh7IGtleTogXCJ3ZWxkXCIsIGxhYmVsOiBsYWJlbHMud2VsZCwgYW1vdW50OiByb3VuZDIod2VsZFN1bSkgfSk7XG4gIH1cbiAgaWYgKG9wcy5oYXMoXCJ6aW5jXCIpKSB7XG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleTogXCJ6aW5jXCIsXG4gICAgICBsYWJlbDogbGFiZWxzLnppbmMsXG4gICAgICBhbW91bnQ6IHJvdW5kMih3ZWlnaHRUb24gKiB0YXJpZmZzLnppbmNQZXJUb24pLFxuICAgIH0pO1xuICB9XG5cbiAgY29uc3QgdW5pdFRvdGFsID0gcm91bmQyKHJvd3MucmVkdWNlKChzLCByKSA9PiBzICsgci5hbW91bnQsIDApKTtcbiAgY29uc3QgdG90YWwgPSByb3VuZDIodW5pdFRvdGFsICogcXR5ICogKDEgKyBtYXJrdXBQY3QgLyAxMDApKTtcbiAgcmV0dXJuIHsgcm93cywgdG90YWwsIHVuaXRUb3RhbCwgd2VpZ2h0S2c6IHJvdW5kMih3ZWlnaHRLZyksIG1ldGFsSW5mbyB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVJbnB1dChpbnB1dDogU21ldGFJbnB1dCk6IHN0cmluZ1tdIHtcbiAgY29uc3QgZXJyb3JzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCBvcHMgPSBuZXcgU2V0KGlucHV0Lm9wZXJhdGlvbnMpO1xuXG4gIC8vIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NDNcdTA0MzVcdTA0NDIgRFhGLVx1MDQzM1x1MDQzNVx1MDQzRVx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0RSAoXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwKVxuICBpZiAob3BzLmhhcyhcImN1dFwiKSAmJiAhKGlucHV0LmN1dExlbmd0aE0gPiAwKSkge1xuICAgIGVycm9ycy5wdXNoKFwiXHUwNDE0XHUwNDNCXHUwNDRGIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0MzhcdTA0NDJcdTA0MzUgRFhGIFx1MDQ0MSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0MgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4XCIpO1xuICB9XG5cbiAgLy8gXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCIFx1MDQzOCBcdTA0NDZcdTA0MzhcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDMxXHUwNDQzXHUwNDRFXHUwNDQyIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQiBcdTA0MzggXHUwNDMyXHUwNDM1XHUwNDQxXG4gIGlmIChvcHMuaGFzKFwiemluY1wiKSB8fCAoIWlucHV0LmN1c3RvbWVyTWV0YWwgJiYgb3BzLmhhcyhcImN1dFwiKSkpIHtcbiAgICBpZiAoIWlucHV0Lm1hdGVyaWFsKSBlcnJvcnMucHVzaChcIlx1MDQxMlx1MDQ0Qlx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcIik7XG4gICAgY29uc3QgdyA9IHBhcnRXZWlnaHRLZyhpbnB1dCk7XG4gICAgaWYgKCEodyA+IDApKSBlcnJvcnMucHVzaChcIlx1MDQyM1x1MDQzQVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzJcdTA0MzVcdTA0NDEgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RVwiKTtcbiAgfVxuXG4gIC8vIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM1IFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzUgKFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDFcdTA0MzhcdTA0NDIgXHUwNDNFXHUwNDQyIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQ0QiBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzApXG4gIGlmICgob3BzLmhhcyhcImN1dFwiKSB8fCBvcHMuaGFzKFwiYmVuZFwiKSkgJiYgIShpbnB1dC50aGlja25lc3NNbSA+IDApKSB7XG4gICAgZXJyb3JzLnB1c2goXCJcdTA0MjNcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgMFwiKTtcbiAgfVxuXG4gIHJldHVybiBlcnJvcnM7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQSwrQ0FBQUEsVUFBQUMsU0FBQTtBQUFBLE1BQUMsU0FBUyxHQUFFLEdBQUU7QUFBQyxrQkFBVSxPQUFPRCxZQUFTLFlBQVUsT0FBT0MsVUFBT0EsUUFBTyxVQUFRLEVBQUUsSUFBRSxjQUFZLE9BQU8sVUFBUSxPQUFPLE1BQUksT0FBTyxDQUFDLEdBQUUsQ0FBQyxJQUFFLFlBQVUsT0FBT0QsV0FBUUEsU0FBUSxZQUFVLEVBQUUsSUFBRSxFQUFFLFlBQVUsRUFBRTtBQUFBLElBQUMsR0FBRSxlQUFhLE9BQU8sT0FBSyxPQUFLQSxXQUFNLFdBQVU7QUFBQyxjQUFPLE1BQUk7QUFBQyxZQUFJLElBQUUsRUFBQyxJQUFHLFNBQVNFLElBQUVDLElBQUVDLElBQUU7QUFBQyxjQUFJQyxJQUFFO0FBQUUsWUFBQyxTQUFTLEdBQUUsR0FBRTtBQUFDO0FBQWEsd0JBQVUsSUFBRSxjQUFZLFFBQU9BLEtBQUUsV0FBVTtBQUFDLGtCQUFJSCxLQUFFLFdBQVU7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QUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE9BQUksU0FBU0EsSUFBRTtBQUFDLGtCQUFHLFFBQU1BLEdBQUUsUUFBTTtBQUFHLGtCQUFHLFFBQU1BLEdBQUUsUUFBTTtBQUFHLG9CQUFNLFVBQVUsYUFBV0EsS0FBRSxrQ0FBa0M7QUFBQSxZQUFDLEdBQUVDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksV0FBV0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsT0FBSyxRQUFNQSxNQUFHQSxNQUFHLE9BQUtBLE1BQUcsT0FBS0MsS0FBRUQsTUFBRyxRQUFNQSxNQUFHLE9BQUssV0FBV0MsRUFBQyxJQUFFRCxNQUFHLFFBQU1BLE1BQUcsT0FBSyxTQUFTQyxFQUFDLEtBQUcsUUFBUSxJQUFJLHdEQUF1RCxFQUFDLE1BQUtELElBQUUsT0FBTUMsR0FBQyxDQUFDLEdBQUVBO0FBQUEsVUFBRTtBQUFDLGdCQUFNLElBQUUsQ0FBQyxHQUFFLFVBQVMsVUFBUyxPQUFNLE9BQU0sS0FBSSxVQUFTLFVBQVMsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxNQUFLLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLElBQUcsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNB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LFlBQU0sT0FBTztBQUFBLFFBQ1gsZ0NBQWdDLG1CQUFtQixRQUFRLElBQUksQ0FBQztBQUFBLE1BQ2xFO0FBQ0EsWUFBTSxNQUFNLE1BQU0sT0FBTyxZQUFZLFdBQVcsRUFBRSxpQkFBaUIsTUFBTSxVQUFVLEtBQUssQ0FBQztBQUN6RixzQkFBQUMsUUFBRyxjQUFjLFVBQVUsT0FBTyxLQUFLLEdBQUcsQ0FBQztBQUMzQyxhQUFPLEVBQUUsTUFBTSxTQUFTO0FBQUEsSUFDMUIsVUFBRTtBQUNBLGFBQU8sUUFBUTtBQUFBLElBQ2pCO0FBQUEsRUFDRixDQUFDO0FBQ0g7QUFFQSxTQUFTLGVBQWU7QUFDdEIsUUFBTSxJQUFJLCtCQUFjO0FBQUEsSUFDdEIsT0FBTztBQUFBLElBQ1AsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsaUJBQWlCO0FBQUEsSUFDakIsaUJBQWlCO0FBQUEsSUFDakIsZ0JBQWdCO0FBQUEsTUFDZCxTQUFTLGtCQUFBRCxRQUFLLEtBQUssV0FBVyxhQUFhO0FBQUEsTUFDM0Msa0JBQWtCO0FBQUEsTUFDbEIsaUJBQWlCO0FBQUEsSUFDbkI7QUFBQSxFQUNGLENBQUM7QUFFRCxNQUFJLE9BQU87QUFDVCxRQUFJLFFBQVEsdUJBQXVCO0FBQ25DLFFBQUksWUFBWSxhQUFhLEVBQUUsTUFBTSxTQUFTLENBQUM7QUFBQSxFQUNqRCxPQUFPO0FBQ0wsUUFBSSxTQUFTLGtCQUFBQSxRQUFLLEtBQUssV0FBVyxNQUFNLFFBQVEsWUFBWSxDQUFDO0FBQUEsRUFDL0Q7QUFDRjtBQUVBLHFCQUFJLFVBQVUsRUFBRSxLQUFLLE1BQU07QUFDekIsY0FBWTtBQUNaLGNBQVk7QUFDWixlQUFhO0FBQ2IsdUJBQUksR0FBRyxZQUFZLE1BQU07QUFDdkIsUUFBSSwrQkFBYyxjQUFjLEVBQUUsV0FBVyxFQUFHLGNBQWE7QUFBQSxFQUMvRCxDQUFDO0FBQ0gsQ0FBQztBQUVELHFCQUFJLEdBQUcscUJBQXFCLE1BQU07QUFDaEMsTUFBSSxRQUFRLGFBQWEsU0FBVSxzQkFBSSxLQUFLO0FBQzlDLENBQUM7IiwKICAibmFtZXMiOiBbImV4cG9ydHMiLCAibW9kdWxlIiwgImUiLCAiYSIsICJ0IiwgInIiLCAibiIsICJzIiwgIm8iLCAibCIsICJ1IiwgImQiLCAiYyIsICJpIiwgImgiLCAieCIsICJrIiwgInYiLCAiZiIsICJwIiwgImIiLCAiaW1wb3J0X2VsZWN0cm9uIiwgImltcG9ydF9ub2RlX3BhdGgiLCAiaW1wb3J0X25vZGVfZnMiLCAiRHhmUGFyc2VyIiwgImZzIiwgInBhdGgiLCAiZGIiLCAicGF0aCIsICJmcyJdCn0K
