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
var import_electron = require("electron");
var import_node_path = __toESM(require("node:path"), 1);
var import_node_fs = __toESM(require("node:fs"), 1);
var import_better_sqlite3 = __toESM(require("better-sqlite3"), 1);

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
async function call(url, init) {
  let res;
  try {
    res = await fetch(url, init);
  } catch {
    throw new Error("\u041D\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443 \u0418\u0418. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442.");
  }
  if (res.status === 401 || res.status === 403) {
    throw new Error("API-\u043A\u043B\u044E\u0447 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u043B\u044E\u0447 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445.");
  }
  if (!res.ok) {
    throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0418\u0418 (HTTP ${res.status})`);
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
      if (typeof w === "object" && w !== null && typeof w.lengthM === "number" && w.lengthM > 0 && typeof w.legMm === "number" && w.legMm > 0) {
        welds.push({
          lengthM: w.lengthM,
          legMm: w.legMm
        });
      }
    }
  }
  return { bends, welds };
}
var PROMPT = `\u0422\u044B \u2014 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433-\u0440\u0430\u0441\u0447\u0451\u0442\u0447\u0438\u043A. \u041F\u0435\u0440\u0435\u0434 \u0442\u043E\u0431\u043E\u0439 \u0447\u0435\u0440\u0442\u0451\u0436 \u0434\u0435\u0442\u0430\u043B\u0438 (PDF).
\u041D\u0430\u0439\u0434\u0438 \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435:
1. \u041B\u0438\u043D\u0438\u0438 \u0433\u0438\u0431\u0430 \u2014 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043B\u0438\u043D\u0438\u0439 \u0441\u0433\u0438\u0431\u0430 \u0434\u0435\u0442\u0430\u043B\u0438.
2. \u0421\u0432\u0430\u0440\u043D\u044B\u0435 \u0448\u0432\u044B \u2014 \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0448\u0432\u0430: \u0434\u043B\u0438\u043D\u0430 \u0432 \u043C\u0435\u0442\u0440\u0430\u0445 (\u0441\u0443\u043C\u043C\u0438\u0440\u0443\u0439 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043A\u0438 \u0432 \u043E\u0434\u0438\u043D \u0448\u043E\u0432) \u0438 \u043A\u0430\u0442\u0435\u0442 \u0448\u0432\u0430 \u0432 \u043C\u043C (\u043E\u0431\u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u043A \u041A3, \u041A4, \u041A5 \u0438 \u0442.\u043F. \u2014 \u0446\u0438\u0444\u0440\u0430 \u0438 \u0435\u0441\u0442\u044C \u043A\u0430\u0442\u0435\u0442).
\u0415\u0441\u043B\u0438 \u0448\u0432\u043E\u0432 \u0438\u043B\u0438 \u0433\u0438\u0431\u043E\u0432 \u043D\u0435\u0442 \u2014 \u0432\u0435\u0440\u043D\u0438 \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u043F\u0438\u0441\u043E\u043A/\u043D\u043E\u043B\u044C.
\u041E\u0442\u0432\u0435\u0442\u044C \u0421\u0422\u0420\u041E\u0413\u041E \u043E\u0434\u043D\u0438\u043C JSON-\u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C \u0431\u0435\u0437 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0439:
{"bends": <\u0447\u0438\u0441\u043B\u043E>, "welds": [{"lengthM": <\u043C\u0435\u0442\u0440\u044B>, "legMm": <\u043C\u043C>}]}
\u0414\u0440\u043E\u0431\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u2014 \u0447\u0435\u0440\u0435\u0437 \u0442\u043E\u0447\u043A\u0443. \u0415\u0441\u043B\u0438 \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435 \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043A\u0430\u0442\u0435\u0442\u0435, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 4.`;
async function analyzeDrawing(args) {
  const { key, model, pdfBase64, filename = "drawing.pdf" } = args;
  const body = {
    model,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PROMPT },
          {
            type: "file",
            file: { filename, file_data: `data:application/pdf;base64,${pdfBase64}` }
          }
        ]
      }
    ]
  };
  const data = await call(
    `${BASE_URL}/chat/completions`,
    { method: "POST", headers: headers(key), body: JSON.stringify(body) }
  );
  const raw = data.choices?.[0]?.message?.content ?? "";
  const parsed = parseDrawingData(raw);
  if (!parsed) {
    throw new Error("\u0418\u0418 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0447\u0435\u0440\u0442\u0451\u0436. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0433\u0438\u0431\u044B \u0438 \u0448\u0432\u044B \u0432\u0440\u0443\u0447\u043D\u0443\u044E.");
  }
  return parsed;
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
    for (const s of loop) {
      area += s.x1 * s.y2 - s.x2 * s.y1;
      perimeter += Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
    }
    loops.push({ area: Math.abs(area) / 2, perimeter });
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
      cutM += Math.hypot((b.x - a.x) * scale, (b.y - a.y) * scale) / 1e3;
      previewSegs.push([a.x * scale, a.y * scale, b.x * scale, b.y * scale]);
    } else if (type === "CIRCLE") {
      const c = e;
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      circles.push({ cx: c.center.x * scale, cy: c.center.y * scale, r });
      track(c.center.x * scale - r, c.center.y * scale - r);
      track(c.center.x * scale + r, c.center.y * scale + r);
      cutM += 2 * Math.PI * r / 1e3;
    }
  }
  const loops = chainLoops(segs);
  const w = maxX > minX ? maxX - minX : 0;
  const h = maxY > minY ? maxY - minY : 0;
  let outerArea = 0;
  let holesArea = 0;
  for (const l of loops) {
    if (l.area > outerArea) {
      holesArea += outerArea;
      outerArea = l.area;
    } else {
      holesArea += l.area;
    }
  }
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
    preview: {
      segs: previewSegs,
      circles: circles.map((c) => [c.cx, c.cy, c.r])
    }
  };
}
var round4 = (x) => Math.round(x * 1e4) / 1e4;
var round9 = (x) => Math.round(x * 1e9) / 1e9;
var round1 = (x) => Math.round(x * 10) / 10;

// src/core/defaults.ts
function defaultTariffs() {
  return {
    wasteRate: 0.15,
    cutPerMeter: 35,
    bendEach: 40,
    weldPerMeter: 800,
    zincPerTon: 36e3,
    markupPct: 0,
    cutThicknessK: [
      { maxMm: 2, k: 0.8 },
      { maxMm: 6, k: 1 },
      { maxMm: 12, k: 1.4 },
      { maxMm: Infinity, k: 2 }
    ],
    weldLegK: [
      { legMm: 3, k: 0.8 },
      { legMm: 4, k: 1 },
      { legMm: 5, k: 1.3 },
      { legMm: Infinity, k: 1.7 }
    ]
  };
}
function defaultMaterials() {
  return [
    { id: "st3", name: "\u0421\u04423 (\u0447\u0451\u0440\u043D\u0430\u044F)", density: 7850, pricePerTon: 75e3, noZinc: false },
    { id: "09g2s", name: "09\u04132\u0421 (\u043D\u0438\u0437\u043A\u043E\u043B\u0435\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F)", density: 7850, pricePerTon: 82e3, noZinc: false },
    { id: "inox", name: "\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u0439\u043A\u0430 AISI 304", density: 7900, pricePerTon: 26e4, noZinc: true },
    { id: "alu", name: "\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439 \u0410\u041C\u0433", density: 2700, pricePerTon: 32e4, noZinc: true }
  ];
}

// src/core/store.ts
function createSchema(db2) {
  db2.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS history (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      status TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      total REAL NOT NULL,
      qty INTEGER NOT NULL,
      payload TEXT NOT NULL
    );
  `);
}
function getSettings(db2) {
  const row = db2.prepare("SELECT value FROM settings WHERE key = 'app'").get();
  if (!row) {
    return { apiKey: "", model: "subq-savant-1.4-free", tariffs: defaultTariffs(), materials: defaultMaterials() };
  }
  return JSON.parse(row.value);
}
function saveSettings(db2, s) {
  db2.prepare(
    "INSERT INTO settings (key, value) VALUES ('app', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).run(JSON.stringify(s));
}
var rowToCalc = (r) => ({
  ...r,
  status: r.status
});
function listHistory(db2) {
  return db2.prepare("SELECT * FROM history ORDER BY createdAt DESC").all().map(rowToCalc);
}
function saveCalculation(db2, c) {
  db2.prepare(
    "INSERT INTO history (id, title, status, createdAt, total, qty, payload) VALUES (@id, @title, @status, @createdAt, @total, @qty, @payload)"
  ).run(c);
}
function updateCalculation(db2, c) {
  db2.prepare(
    "UPDATE history SET title = @title, status = @status, total = @total, qty = @qty, payload = @payload WHERE id = @id"
  ).run(c);
}
function deleteCalculation(db2, id) {
  db2.prepare("DELETE FROM history WHERE id = ?").run(id);
}

// electron/main.ts
var isDev = !!process.env.VITE_DEV;
var db = null;
var win = null;
function openDb() {
  if (db) return db;
  const file = import_node_path.default.join(import_electron.app.getPath("userData"), "raschet.db");
  db = new import_better_sqlite3.default(file);
  db.pragma("journal_mode = WAL");
  createSchema(db);
  return db;
}
function registerIpc() {
  import_electron.ipcMain.handle("settings:get", () => getSettings(openDb()));
  import_electron.ipcMain.handle("settings:set", (_e, s) => {
    saveSettings(openDb(), s);
    return true;
  });
  import_electron.ipcMain.handle("history:list", () => listHistory(openDb()));
  import_electron.ipcMain.handle("history:save", (_e, c) => {
    saveCalculation(openDb(), c);
    return true;
  });
  import_electron.ipcMain.handle("history:update", (_e, c) => {
    updateCalculation(openDb(), c);
    return true;
  });
  import_electron.ipcMain.handle("history:delete", (_e, id) => {
    deleteCalculation(openDb(), id);
    return true;
  });
  import_electron.ipcMain.handle("ai:models", async (_e, key) => {
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: err.message };
    }
  });
  import_electron.ipcMain.handle("ai:analyze", async (_e, payload) => {
    const s = getSettings(openDb());
    try {
      return await analyzeDrawing({
        key: s.apiKey,
        model: s.model,
        pdfBase64: payload.pdfBase64,
        filename: payload.filename
      });
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron.ipcMain.handle("dxf:metrics", (_e, text) => {
    try {
      return analyzeDxf(text);
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron.ipcMain.handle("export:pdf", async (_e, payload) => {
    if (!win) throw new Error("\u041E\u043A\u043D\u043E \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E");
    const res = await win.webContents.printToPDF({
      printBackground: true,
      pageSize: "A4"
    });
    const dir = import_electron.app.getPath("documents");
    const file = import_node_path.default.join(dir, payload.suggestedName);
    import_node_fs.default.writeFileSync(file, Buffer.from(res));
    return { path: file };
  });
}
function createWindow() {
  win = new import_electron.BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1e3,
    minHeight: 640,
    backgroundColor: "#17231E",
    autoHideMenuBar: true,
    webPreferences: {
      preload: import_node_path.default.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  if (isDev) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(import_node_path.default.join(__dirname, "..", "dist", "index.html"));
  }
}
import_electron.app.whenReady().then(() => {
  registerIpc();
  createWindow();
  import_electron.app.on("activate", () => {
    if (import_electron.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
import_electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron.app.quit();
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerIpc
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiIWZ1bmN0aW9uKGUsYSl7XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHMmJlwib2JqZWN0XCI9PXR5cGVvZiBtb2R1bGU/bW9kdWxlLmV4cG9ydHM9YSgpOlwiZnVuY3Rpb25cIj09dHlwZW9mIGRlZmluZSYmZGVmaW5lLmFtZD9kZWZpbmUoW10sYSk6XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHM/ZXhwb3J0cy5EeGZQYXJzZXI9YSgpOmUuRHhmUGFyc2VyPWEoKX0oXCJ1bmRlZmluZWRcIiE9dHlwZW9mIHNlbGY/c2VsZjp0aGlzLChmdW5jdGlvbigpe3JldHVybigoKT0+e3ZhciBlPXs0MzpmdW5jdGlvbihlLGEsdCl7dmFyIHIsbjshZnVuY3Rpb24ocyxvKXtcInVzZSBzdHJpY3RcIjt2b2lkIDA9PT0obj1cImZ1bmN0aW9uXCI9PXR5cGVvZihyPWZ1bmN0aW9uKCl7dmFyIGU9ZnVuY3Rpb24oKXt9LGE9XCJ1bmRlZmluZWRcIix0PXR5cGVvZiB3aW5kb3chPT1hJiZ0eXBlb2Ygd2luZG93Lm5hdmlnYXRvciE9PWEmJi9UcmlkZW50XFwvfE1TSUUgLy50ZXN0KHdpbmRvdy5uYXZpZ2F0b3IudXNlckFnZW50KSxyPVtcInRyYWNlXCIsXCJkZWJ1Z1wiLFwiaW5mb1wiLFwid2FyblwiLFwiZXJyb3JcIl07ZnVuY3Rpb24gbihlLGEpe3ZhciB0PWVbYV07aWYoXCJmdW5jdGlvblwiPT10eXBlb2YgdC5iaW5kKXJldHVybiB0LmJpbmQoZSk7dHJ5e3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYmluZC5jYWxsKHQsZSl9Y2F0Y2goYSl7cmV0dXJuIGZ1bmN0aW9uKCl7cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseSh0LFtlLGFyZ3VtZW50c10pfX19ZnVuY3Rpb24gcygpe2NvbnNvbGUubG9nJiYoY29uc29sZS5sb2cuYXBwbHk/Y29uc29sZS5sb2cuYXBwbHkoY29uc29sZSxhcmd1bWVudHMpOkZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseShjb25zb2xlLmxvZyxbY29uc29sZSxhcmd1bWVudHNdKSksY29uc29sZS50cmFjZSYmY29uc29sZS50cmFjZSgpfWZ1bmN0aW9uIG8ocil7cmV0dXJuXCJkZWJ1Z1wiPT09ciYmKHI9XCJsb2dcIiksdHlwZW9mIGNvbnNvbGUhPT1hJiYoXCJ0cmFjZVwiPT09ciYmdD9zOnZvaWQgMCE9PWNvbnNvbGVbcl0/bihjb25zb2xlLHIpOnZvaWQgMCE9PWNvbnNvbGUubG9nP24oY29uc29sZSxcImxvZ1wiKTplKX1mdW5jdGlvbiBjKGEsdCl7Zm9yKHZhciBuPTA7bjxyLmxlbmd0aDtuKyspe3ZhciBzPXJbbl07dGhpc1tzXT1uPGE/ZTp0aGlzLm1ldGhvZEZhY3RvcnkocyxhLHQpfXRoaXMubG9nPXRoaXMuZGVidWd9ZnVuY3Rpb24gbChlLHQscil7cmV0dXJuIGZ1bmN0aW9uKCl7dHlwZW9mIGNvbnNvbGUhPT1hJiYoYy5jYWxsKHRoaXMsdCxyKSx0aGlzW2VdLmFwcGx5KHRoaXMsYXJndW1lbnRzKSl9fWZ1bmN0aW9uIGkoZSxhLHQpe3JldHVybiBvKGUpfHxsLmFwcGx5KHRoaXMsYXJndW1lbnRzKX1mdW5jdGlvbiB1KGUsdCxuKXt2YXIgcyxvPXRoaXMsbD1cImxvZ2xldmVsXCI7ZnVuY3Rpb24gdSgpe3ZhciBlO2lmKHR5cGVvZiB3aW5kb3chPT1hJiZsKXt0cnl7ZT13aW5kb3cubG9jYWxTdG9yYWdlW2xdfWNhdGNoKGUpe31pZih0eXBlb2YgZT09PWEpdHJ5e3ZhciB0PXdpbmRvdy5kb2N1bWVudC5jb29raWUscj10LmluZGV4T2YoZW5jb2RlVVJJQ29tcG9uZW50KGwpK1wiPVwiKTstMSE9PXImJihlPS9eKFteO10rKS8uZXhlYyh0LnNsaWNlKHIpKVsxXSl9Y2F0Y2goZSl7fXJldHVybiB2b2lkIDA9PT1vLmxldmVsc1tlXSYmKGU9dm9pZCAwKSxlfX1cInN0cmluZ1wiPT10eXBlb2YgZT9sKz1cIjpcIitlOlwic3ltYm9sXCI9PXR5cGVvZiBlJiYobD12b2lkIDApLG8ubmFtZT1lLG8ubGV2ZWxzPXtUUkFDRTowLERFQlVHOjEsSU5GTzoyLFdBUk46MyxFUlJPUjo0LFNJTEVOVDo1fSxvLm1ldGhvZEZhY3Rvcnk9bnx8aSxvLmdldExldmVsPWZ1bmN0aW9uKCl7cmV0dXJuIHN9LG8uc2V0TGV2ZWw9ZnVuY3Rpb24odCxuKXtpZihcInN0cmluZ1wiPT10eXBlb2YgdCYmdm9pZCAwIT09by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSYmKHQ9by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSksIShcIm51bWJlclwiPT10eXBlb2YgdCYmdD49MCYmdDw9by5sZXZlbHMuU0lMRU5UKSl0aHJvd1wibG9nLnNldExldmVsKCkgY2FsbGVkIHdpdGggaW52YWxpZCBsZXZlbDogXCIrdDtpZihzPXQsITEhPT1uJiZmdW5jdGlvbihlKXt2YXIgdD0ocltlXXx8XCJzaWxlbnRcIikudG9VcHBlckNhc2UoKTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e3JldHVybiB2b2lkKHdpbmRvdy5sb2NhbFN0b3JhZ2VbbF09dCl9Y2F0Y2goZSl7fXRyeXt3aW5kb3cuZG9jdW1lbnQuY29va2llPWVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIit0K1wiO1wifWNhdGNoKGUpe319fSh0KSxjLmNhbGwobyx0LGUpLHR5cGVvZiBjb25zb2xlPT09YSYmdDxvLmxldmVscy5TSUxFTlQpcmV0dXJuXCJObyBjb25zb2xlIGF2YWlsYWJsZSBmb3IgbG9nZ2luZ1wifSxvLnNldERlZmF1bHRMZXZlbD1mdW5jdGlvbihlKXt1KCl8fG8uc2V0TGV2ZWwoZSwhMSl9LG8uZW5hYmxlQWxsPWZ1bmN0aW9uKGUpe28uc2V0TGV2ZWwoby5sZXZlbHMuVFJBQ0UsZSl9LG8uZGlzYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlNJTEVOVCxlKX07dmFyIGQ9dSgpO251bGw9PWQmJihkPW51bGw9PXQ/XCJXQVJOXCI6dCksby5zZXRMZXZlbChkLCExKX12YXIgZD1uZXcgdSx2PXt9O2QuZ2V0TG9nZ2VyPWZ1bmN0aW9uKGUpe2lmKFwic3ltYm9sXCIhPXR5cGVvZiBlJiZcInN0cmluZ1wiIT10eXBlb2YgZXx8XCJcIj09PWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcIllvdSBtdXN0IHN1cHBseSBhIG5hbWUgd2hlbiBjcmVhdGluZyBhIGxvZ2dlci5cIik7dmFyIGE9dltlXTtyZXR1cm4gYXx8KGE9dltlXT1uZXcgdShlLGQuZ2V0TGV2ZWwoKSxkLm1ldGhvZEZhY3RvcnkpKSxhfTt2YXIgYj10eXBlb2Ygd2luZG93IT09YT93aW5kb3cubG9nOnZvaWQgMDtyZXR1cm4gZC5ub0NvbmZsaWN0PWZ1bmN0aW9uKCl7cmV0dXJuIHR5cGVvZiB3aW5kb3chPT1hJiZ3aW5kb3cubG9nPT09ZCYmKHdpbmRvdy5sb2c9YiksZH0sZC5nZXRMb2dnZXJzPWZ1bmN0aW9uKCl7cmV0dXJuIHZ9LGQuZGVmYXVsdD1kLGR9KT9yLmNhbGwoYSx0LGEsZSk6cil8fChlLmV4cG9ydHM9bil9KCl9fSxhPXt9O2Z1bmN0aW9uIHQocil7dmFyIG49YVtyXTtpZih2b2lkIDAhPT1uKXJldHVybiBuLmV4cG9ydHM7dmFyIHM9YVtyXT17ZXhwb3J0czp7fX07cmV0dXJuIGVbcl0uY2FsbChzLmV4cG9ydHMscyxzLmV4cG9ydHMsdCkscy5leHBvcnRzfXQubj1lPT57dmFyIGE9ZSYmZS5fX2VzTW9kdWxlPygpPT5lLmRlZmF1bHQ6KCk9PmU7cmV0dXJuIHQuZChhLHthfSksYX0sdC5kPShlLGEpPT57Zm9yKHZhciByIGluIGEpdC5vKGEscikmJiF0Lm8oZSxyKSYmT2JqZWN0LmRlZmluZVByb3BlcnR5KGUscix7ZW51bWVyYWJsZTohMCxnZXQ6YVtyXX0pfSx0Lm89KGUsYSk9Pk9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChlLGEpO3ZhciByPXt9O3JldHVybigoKT0+e1widXNlIHN0cmljdFwiO3QuZChyLHtEeGZQYXJzZXI6KCk9PlR9KTtjbGFzcyBle2NvbnN0cnVjdG9yKGUpe3RoaXMuX3BvaW50ZXI9MCx0aGlzLl9lb2Y9ITEsdGhpcy5fZGF0YT1lfW5leHQoKXtpZighdGhpcy5oYXNOZXh0KCkpdGhyb3cgdGhpcy5fZW9mP25ldyBFcnJvcihcIkNhbm5vdCBjYWxsICduZXh0JyBhZnRlciBFT0YgZ3JvdXAgaGFzIGJlZW4gcmVhZFwiKTpuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBpbnB1dDogRU9GIGdyb3VwIG5vdCByZWFkIGJlZm9yZSBlbmQgb2YgZmlsZS4gRW5kZWQgb24gY29kZSBcIit0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKTtjb25zdCBlPXtjb2RlOnBhcnNlSW50KHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pfTtyZXR1cm4gdGhpcy5fcG9pbnRlcisrLGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXS50cmltKCkpLHRoaXMuX3BvaW50ZXIrKywwPT09ZS5jb2RlJiZcIkVPRlwiPT09ZS52YWx1ZSYmKHRoaXMuX2VvZj0hMCksdGhpcy5sYXN0UmVhZEdyb3VwPWUsZX1wZWVrKCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyKzFdLnRyaW0oKSksZX1yZXdpbmQoZT0xKXt0aGlzLl9wb2ludGVyPXRoaXMuX3BvaW50ZXItMiplfWhhc05leHQoKXtyZXR1cm4hKHRoaXMuX2VvZnx8dGhpcy5fcG9pbnRlcj50aGlzLl9kYXRhLmxlbmd0aC0yKX1pc0VPRigpe3JldHVybiB0aGlzLl9lb2Z9fWZ1bmN0aW9uIGEoZSxhKXtyZXR1cm4gZTw9OT9hOmU+PTEwJiZlPD01OT9wYXJzZUZsb2F0KGEpOmU+PTYwJiZlPD05OT9wYXJzZUludChhKTplPj0xMDAmJmU8PTEwOT9hOmU+PTExMCYmZTw9MTQ5P3BhcnNlRmxvYXQoYSk6ZT49MTYwJiZlPD0xNzk/cGFyc2VJbnQoYSk6ZT49MjEwJiZlPD0yMzk/cGFyc2VGbG9hdChhKTplPj0yNzAmJmU8PTI4OT9wYXJzZUludChhKTplPj0yOTAmJmU8PTI5OT9mdW5jdGlvbihlKXtpZihcIjBcIj09PWUpcmV0dXJuITE7aWYoXCIxXCI9PT1lKXJldHVybiEwO3Rocm93IFR5cGVFcnJvcihcIlN0cmluZyAnXCIrZStcIicgY2Fubm90IGJlIGNhc3QgdG8gQm9vbGVhbiB0eXBlXCIpfShhKTplPj0zMDAmJmU8PTM2OT9hOmU+PTM3MCYmZTw9Mzg5P3BhcnNlSW50KGEpOmU+PTM5MCYmZTw9Mzk5P2E6ZT49NDAwJiZlPD00MDk/cGFyc2VJbnQoYSk6ZT49NDEwJiZlPD00MTk/YTplPj00MjAmJmU8PTQyOT9wYXJzZUludChhKTplPj00MzAmJmU8PTQzOT9hOmU+PTQ0MCYmZTw9NDU5P3BhcnNlSW50KGEpOmU+PTQ2MCYmZTw9NDY5P3BhcnNlRmxvYXQoYSk6ZT49NDcwJiZlPD00ODF8fDk5OT09PWV8fGU+PTFlMyYmZTw9MTAwOT9hOmU+PTEwMTAmJmU8PTEwNTk/cGFyc2VGbG9hdChhKTplPj0xMDYwJiZlPD0xMDcxP3BhcnNlSW50KGEpOihjb25zb2xlLmxvZyhcIldBUk5JTkc6IEdyb3VwIGNvZGUgZG9lcyBub3QgaGF2ZSBhIGRlZmluZWQgdHlwZTogJWpcIix7Y29kZTplLHZhbHVlOmF9KSxhKX1jb25zdCBuPVswLDE2NzExNjgwLDE2Nzc2OTYwLDY1MjgwLDY1NTM1LDI1NSwxNjcxMTkzNSwxNjc3NzIxNSw4NDIxNTA0LDEyNjMyMjU2LDE2NzExNjgwLDE2NzQ0MzE5LDEzMzY5MzQ0LDEzMzk1NTU4LDEwMDI3MDA4LDEwMDQ2NTQwLDgzMjMwNzIsODMzOTI2Myw0OTgwNzM2LDQ5OTA1MDIsMTY3Mjc4MDgsMTY3NTI1MTEsMTMzODI0MDAsMTM0MDE5NTgsMTAwMzY3MzYsMTAwNTE0MDQsODMzMTAwOCw4MzQzMzU5LDQ5ODU2MDAsNDk5MjgwNiwxNjc0NDE5MiwxNjc2MDcwMywxMzM5NTQ1NiwxMzQwODYxNCwxMDA0NjQ2NCwxMDA1NjI2OCw4MzM5MjAwLDgzNDc0NTUsNDk5MDQ2NCw0OTk1MzY2LDE2NzYwNTc2LDE2NzY4ODk1LDEzNDA4NTEyLDEzNDE1MDE0LDEwMDU2MTkyLDEwMDYxMTMyLDgzNDczOTIsODM1MTU1MSw0OTk1MzI4LDQ5OTc2NzAsMTY3NzY5NjAsMTY3NzcwODcsMTM0MjE1NjgsMTM0MjE2NzAsMTAwMDAzODQsMTAwMDA0NjAsODM1NTU4NCw4MzU1NjQ3LDUwMDAxOTIsNTAwMDIzMCwxMjU4MjY1NiwxNDY3OTkzNSwxMDA3OTIzMiwxMTcxNzczNCw3NTEwMDE2LDg3NTUyNzYsNjI1ODQzMiw3MzA3MDcxLDM3NTUwMDgsNDM0NDg3MCw4Mzg4MzUyLDEyNTgyNzgzLDY3MzY4OTYsMTAwNzkzMzQsNTAxOTY0OCw3NTEwMDkyLDQxNjEyODAsNjI1ODQ5NSwyNTA5ODI0LDM3NTUwNDYsNDE5NDA0OCwxMDQ4NTYzMSwzMzk0NTYwLDgzNzUzOTgsMjUyOTI4MCw2MjY0OTA4LDIwNjQxMjgsNTIwOTkxOSwxMjY0NjQwLDMwOTk2ODYsNjUyODAsODM4ODQ3OSw1MjIyNCw2NzM2OTk4LDM4OTEyLDUwMTk3MjQsMzI1MTIsNDE2MTM0MywxOTQ1NiwyNTA5ODYyLDY1MzQzLDgzODg1MTEsNTIyNzUsNjczNzAyMywzODk1MCw1MDE5NzQzLDMyNTQzLDQxNjEzNTksMTk0NzUsMjUwOTg3MSw2NTQwNyw4Mzg4NTQzLDUyMzI2LDY3MzcwNDksMzg5ODgsNTAxOTc2MiwzMjU3NSw0MTYxMzc1LDE5NDk0LDI1MDk4ODEsNjU0NzEsODM4ODU3NSw1MjM3Nyw2NzM3MDc0LDM5MDI2LDUwMTk3ODEsMzI2MDcsNDE2MTM5MSwxOTUxMywyNTA5ODkwLDY1NTM1LDgzODg2MDcsNTI0MjgsNjczNzEwMCwzOTA2NCw1MDE5ODAwLDMyNjM5LDQxNjE0MDcsMTk1MzIsMjUwOTkwMCw0OTE1MSw4MzgwNDE1LDM5MzcyLDY3MzA0NDQsMjkzMzYsNTAxNDkzNiwyNDQ0Nyw0MTU3MzExLDE0NjY4LDI1MDczNDAsMzI3NjcsODM3MjIyMywyNjMxNiw2NzI0MDQ0LDE5NjA4LDUwMTAwNzIsMTYyNTUsNDE1MzIxNSw5ODA0LDI1MDUwMzYsMTYzODMsODM2NDAzMSwxMzI2MCw2NzE3Mzg4LDk4ODAsNTAwNTIwOCw4MDYzLDQxNDkxMTksNDk0MCwyNTAyNDc2LDI1NSw4MzU1ODM5LDIwNCw2NzEwOTg4LDE1Miw1MDAwMzQ0LDEyNyw0MTQ1MDIzLDc2LDI1MDAxNzIsNDEyOTAyMywxMDQ1Mjk5MSwzMzQyNTQwLDgzNDkzODgsMjQ5MDUyMCw2MjQ1NTI4LDIwMzE3NDMsNTE5MzU5OSwxMjQ1MjYwLDMwODk5OTYsODMyMzMyNywxMjU1MDE0Myw2Njg0ODc2LDEwMDUzMzI0LDQ5ODA4ODgsNzQ5MDcxMiw0MTI4ODk1LDYyNDIxNzUsMjQ5MDQ0NCwzNzQ1MzU2LDEyNTE3NjMxLDE0NjQ3Mjk1LDEwMDI3MjEyLDExNjkxNzI0LDc0NzEyNTYsODczNTg5Niw2MjI2MDQ3LDcyOTA3NTEsMzczNTYyOCw0MzM1MTgwLDE2NzExOTM1LDE2NzQ0NDQ3LDEzMzY5NTQ4LDEzMzk1NjYwLDk5NjE2MjQsOTk4MTA4MCw4MzIzMTk5LDgzMzkzMjcsNDk4MDgxMiw0OTkwNTQwLDE2NzExODcxLDE2NzQ0NDE1LDEzMzY5NDk3LDEzMzk1NjM0LDk5NjE1ODYsOTk4MTA2MSw4MzIzMTY3LDgzMzkzMTEsNDk4MDc5Myw0OTkwNTMwLDE2NzExODA3LDE2NzQ0MzgzLDEzMzY5NDQ2LDEzMzk1NjA5LDk5NjE1NDgsOTk4MTA0Miw4MzIzMTM1LDgzMzkyOTUsNDk4MDc3NCw0OTkwNTIxLDE2NzExNzQzLDE2NzQ0MzUxLDEzMzY5Mzk1LDEzMzk1NTgzLDk5NjE1MTAsOTk4MTAyMyw4MzIzMTAzLDgzMzkyNzksNDk4MDc1NSw0OTkwNTExLDMzNTU0NDMsNTk4NzE2Myw4Njg0Njc2LDExMzgyMTg5LDE0MDc5NzAyLDE2Nzc3MjE1XTtmdW5jdGlvbiBzKGUpe2NvbnN0IGE9e307ZS5yZXdpbmQoKTtsZXQgdD1lLm5leHQoKSxyPXQuY29kZTtpZihhLng9dC52YWx1ZSxyKz0xMCx0PWUubmV4dCgpLHQuY29kZSE9cil0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIityK1wiIGJ1dCBnb3QgXCIrdC5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXI/KGUucmV3aW5kKCksYSk6KGEuej10LnZhbHVlLGEpfWZ1bmN0aW9uIG8oZSxhLHQpe3N3aXRjaChhLmNvZGUpe2Nhc2UgMDplLnR5cGU9YS52YWx1ZTticmVhaztjYXNlIDU6ZS5oYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDY6ZS5saW5lVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgODplLmxheWVyPWEudmFsdWU7YnJlYWs7Y2FzZSA0ODplLmxpbmVUeXBlU2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDYwOmUudmlzaWJsZT0wPT09YS52YWx1ZTticmVhaztjYXNlIDYyOmUuY29sb3JJbmRleD1hLnZhbHVlLGUuY29sb3I9KHI9TWF0aC5hYnMoYS52YWx1ZSksbltyXSk7YnJlYWs7Y2FzZSA2NzplLmluUGFwZXJTcGFjZT0wIT09YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDEwMTpmb3IoOzAhPWEuY29kZTspYT10Lm5leHQoKTt0LnJld2luZCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDM0NzplLm1hdGVyaWFsT2JqZWN0SGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNzA6ZS5saW5ld2VpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MjA6ZS5jb2xvcj1hLnZhbHVlO2JyZWFrO2Nhc2UgMWUzOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzPWUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3N8fFtdLGUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3MucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDEwMDE6ZS5leHRlbmRlZERhdGE9ZS5leHRlbmRlZERhdGF8fHt9LGUuZXh0ZW5kZWREYXRhLmFwcGxpY2F0aW9uTmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6cmV0dXJuITF9dmFyIHI7cmV0dXJuITB9Y2xhc3MgY3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIjNERkFDRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPWwoZSxhKSxhPWUubGFzdFJlYWRHcm91cDticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIGwoZSxhKXt2YXIgdD1bXSxyPSExLG49ITE7Zm9yKGxldCBvPTA7bzw9NDtvKyspe2Zvcih2YXIgcz17fTshZS5pc0VPRigpJiYwIT09YS5jb2RlJiYhbjspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6Y2FzZSAxMTpjYXNlIDEyOmNhc2UgMTM6aWYocil7bj0hMDtjb250aW51ZX1zLng9YS52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6Y2FzZSAyMTpjYXNlIDIyOmNhc2UgMjM6cy55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDpjYXNlIDMxOmNhc2UgMzI6Y2FzZSAzMzpzLno9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiB0fWE9ZS5uZXh0KCl9dC5wdXNoKHMpLHI9ITEsbj0hMX1yZXR1cm4gZS5yZXdpbmQoKSx0fWNsYXNzIGl7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBUkNcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOnQuZW5kQW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZSx0LmFuZ2xlTGVuZ3RoPXQuZW5kQW5nbGUtdC5zdGFydEFuZ2xlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgdXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkFUVERFRlwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZSxzY2FsZToxLHRleHRTdHlsZTpcIlNUQU5EQVJEXCJ9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQudGFnPWEudmFsdWU7YnJlYWs7Y2FzZSAzOnQucHJvbXB0PWEudmFsdWU7YnJlYWs7Y2FzZSA3OnQudGV4dFN0eWxlPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnN0YXJ0UG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQuZW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDUxOnQub2JsaXF1ZUFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LmludmlzaWJsZT0hISgxJmEudmFsdWUpLHQuY29uc3RhbnQ9ISEoMiZhLnZhbHVlKSx0LnZlcmlmaWNhdGlvblJlcXVpcmVkPSEhKDQmYS52YWx1ZSksdC5wcmVzZXQ9ISEoOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOnQuYmFja3dhcmRzPSEhKDImYS52YWx1ZSksdC5taXJyb3JlZD0hISg0JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzI6dC5ob3Jpem9udGFsSnVzdGlmaWNhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5maWVsZExlbmd0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC52ZXJ0aWNhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGR7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJDSVJDTEVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOmNvbnN0IHI9TWF0aC5QSS8xODAqYS52YWx1ZTtyPHQuc3RhcnRBbmdsZT90LmFuZ2xlTGVuZ3RoPXIrMipNYXRoLlBJLXQuc3RhcnRBbmdsZTp0LmFuZ2xlTGVuZ3RoPXItdC5zdGFydEFuZ2xlLHQuZW5kQW5nbGU9cjticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJESU1FTlNJT05cIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0LmJsb2NrPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LmFuY2hvclBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1pZGRsZU9mVGV4dD1zKGUpO2JyZWFrO2Nhc2UgMTI6dC5pbnNlcnRpb25Qb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5saW5lYXJPckFuZ3VsYXJQb2ludDE9cyhlKTticmVhaztjYXNlIDE0OnQubGluZWFyT3JBbmd1bGFyUG9pbnQyPXMoZSk7YnJlYWs7Y2FzZSAxNTp0LmRpYW1ldGVyT3JSYWRpdXNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTY6dC5hcmNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNzA6dC5kaW1lbnNpb25UeXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5hY3R1YWxNZWFzdXJlbWVudD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuYW5nbGU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGJ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJFTExJUFNFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1ham9yQXhpc0VuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmF4aXNSYXRpbz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC5zdGFydEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LmVuZEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgcHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIklOU0VSVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC54U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDQyOnQueVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mzp0LnpTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5jb2x1bW5Db3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5yb3dDb3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDQ6dC5jb2x1bW5TcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSA0NTp0LnJvd1NwYWNpbmc9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC52ZXJ0aWNlcy51bnNoaWZ0KHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC52ZXJ0aWNlcy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBre2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTFdQT0xZTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtsZXQgcj0wO2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDM4OnQuZWxldmF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAzOTp0LmRlcHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA5MDpyPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPXgocixlKTticmVhaztjYXNlIDQzOjAhPT1hLnZhbHVlJiYodC53aWR0aD1hLnZhbHVlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIHgoZSxhKXtpZighZXx8ZTw9MCl0aHJvdyBFcnJvcihcIm4gbXVzdCBiZSBncmVhdGVyIHRoYW4gMCB2ZXJ0aWNpZXNcIik7Y29uc3QgdD1bXTtsZXQgcj0hMSxuPSExLHM9YS5sYXN0UmVhZEdyb3VwO2ZvcihsZXQgbz0wO288ZTtvKyspe2NvbnN0IGU9e307Zm9yKDshYS5pc0VPRigpJiYwIT09cy5jb2RlJiYhbjspe3N3aXRjaChzLmNvZGUpe2Nhc2UgMTA6aWYocil7bj0hMDtjb250aW51ZX1lLng9cy52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6ZS55PXMudmFsdWU7YnJlYWs7Y2FzZSAzMDplLno9cy52YWx1ZTticmVhaztjYXNlIDQwOmUuc3RhcnRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDE6ZS5lbmRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDI6MCE9cy52YWx1ZSYmKGUuYnVsZ2U9cy52YWx1ZSk7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gYS5yZXdpbmQoKSxyJiZ0LnB1c2goZSksYS5yZXdpbmQoKSx0fXM9YS5uZXh0KCl9dC5wdXNoKGUpLHI9ITEsbj0hMX1yZXR1cm4gYS5yZXdpbmQoKSx0fWNsYXNzIGh7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJNVEVYVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzOmNhc2UgMTp0LnRleHQ/dC50ZXh0Kz1hLnZhbHVlOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5kaXJlY3Rpb25WZWN0b3I9cyhlKTticmVhaztjYXNlIDQwOnQuaGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LndpZHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5kcmF3aW5nRGlyZWN0aW9uPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB5e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9JTlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZ3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlZFUlRFWFwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC54PWEudmFsdWU7YnJlYWs7Y2FzZSAyMDp0Lnk9YS52YWx1ZTticmVhaztjYXNlIDMwOnQuej1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDQyOjAhPWEudmFsdWUmJih0LmJ1bGdlPWEudmFsdWUpO2JyZWFrO2Nhc2UgNzA6dC5jdXJ2ZUZpdHRpbmdWZXJ0ZXg9MCE9KDEmYS52YWx1ZSksdC5jdXJ2ZUZpdFRhbmdlbnQ9MCE9KDImYS52YWx1ZSksdC5zcGxpbmVWZXJ0ZXg9MCE9KDgmYS52YWx1ZSksdC5zcGxpbmVDb250cm9sUG9pbnQ9MCE9KDE2JmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVWZXJ0ZXg9MCE9KDMyJmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVNZXNoPTAhPSg2NCZhLnZhbHVlKSx0LnBvbHlmYWNlTWVzaFZlcnRleD0wIT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNTA6YnJlYWs7Y2FzZSA3MTp0LmZhY2VBPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmZhY2VCPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LmZhY2VDPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0LmZhY2VEPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBFe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMjA6Y2FzZSAzMDpicmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDpjYXNlIDQxOmJyZWFrO2Nhc2UgNzA6dC5zaGFwZT0wIT0oMSZhLnZhbHVlKSx0LmluY2x1ZGVzQ3VydmVGaXRWZXJ0aWNlcz0wIT0oMiZhLnZhbHVlKSx0LmluY2x1ZGVzU3BsaW5lRml0VmVydGljZXM9MCE9KDQmYS52YWx1ZSksdC5pczNkUG9seWxpbmU9MCE9KDgmYS52YWx1ZSksdC5pczNkUG9seWdvbk1lc2g9MCE9KDE2JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoQ2xvc2VkPTAhPSgzMiZhLnZhbHVlKSx0LmlzUG9seWZhY2VNZXNoPTAhPSg2NCZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOmNhc2UgNzI6Y2FzZSA3MzpjYXNlIDc0OmNhc2UgNzU6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHQudmVydGljZXM9ZnVuY3Rpb24oZSxhKXtjb25zdCB0PW5ldyBnLHI9W107Zm9yKDshZS5pc0VPRigpOylpZigwPT09YS5jb2RlKWlmKFwiVkVSVEVYXCI9PT1hLnZhbHVlKXIucHVzaCh0LnBhcnNlRW50aXR5KGUsYSkpLGE9ZS5sYXN0UmVhZEdyb3VwO2Vsc2UgaWYoXCJTRVFFTkRcIj09PWEudmFsdWUpe3coZSxhKTticmVha31yZXR1cm4gcn0oZSxhKSx0fX1mdW5jdGlvbiB3KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT1hLmNvZGU7KW8odCxhLGUpLGE9ZS5uZXh0KCk7cmV0dXJuIHR9Y2xhc3MgbXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNPTElEXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUscG9pbnRzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnBvaW50c1swXT1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5wb2ludHNbMV09cyhlKTticmVhaztjYXNlIDEyOnQucG9pbnRzWzJdPXMoZSk7YnJlYWs7Y2FzZSAxMzp0LnBvaW50c1szXT1zKGUpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBGe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiU1BMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY29udHJvbFBvaW50c3x8KHQuY29udHJvbFBvaW50cz1bXSksdC5jb250cm9sUG9pbnRzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAxMTp0LmZpdFBvaW50c3x8KHQuZml0UG9pbnRzPVtdKSx0LmZpdFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTI6dC5zdGFydFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDEzOnQuZW5kVGFuZ2VudD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5rbm90VmFsdWVzfHwodC5rbm90VmFsdWVzPVtdKSx0Lmtub3RWYWx1ZXMucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDcwOjAhPSgxJmEudmFsdWUpJiYodC5jbG9zZWQ9ITApLDAhPSgyJmEudmFsdWUpJiYodC5wZXJpb2RpYz0hMCksMCE9KDQmYS52YWx1ZSkmJih0LnJhdGlvbmFsPSEwKSwwIT0oOCZhLnZhbHVlKSYmKHQucGxhbmFyPSEwKSwwIT0oMTYmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCx0LmxpbmVhcj0hMCk7YnJlYWs7Y2FzZSA3MTp0LmRlZ3JlZU9mU3BsaW5lQ3VydmU9YS52YWx1ZTticmVhaztjYXNlIDcyOnQubnVtYmVyT2ZLbm90cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5udW1iZXJPZkNvbnRyb2xQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDc0OnQubnVtYmVyT2ZGaXRQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0Lm5vcm1hbFZlY3Rvcj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgUHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5oYWxpZ249YS52YWx1ZTticmVhaztjYXNlIDczOnQudmFsaWduPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX12YXIgTj10KDQzKSxPPXQubihOKTtPKCkuc2V0TGV2ZWwoXCJlcnJvclwiKTtjbGFzcyBUe2NvbnN0cnVjdG9yKCl7dmFyIGU7dGhpcy5fZW50aXR5SGFuZGxlcnM9e30sKGU9dGhpcykucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGMpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGQpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGIpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHApLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGspLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGgpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKG0pLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKFApfXBhcnNlKGUpe3JldHVyblwic3RyaW5nXCI9PXR5cGVvZiBlP3RoaXMuX3BhcnNlKGUpOihjb25zb2xlLmVycm9yKFwiQ2Fubm90IHJlYWQgZHhmIHNvdXJjZSBvZiB0eXBlIGBcIit0eXBlb2YgZSksbnVsbCl9cmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGUpe2NvbnN0IGE9bmV3IGU7dGhpcy5fZW50aXR5SGFuZGxlcnNbYS5Gb3JFbnRpdHlOYW1lXT1hfXBhcnNlU3luYyhlKXtyZXR1cm4gdGhpcy5wYXJzZShlKX1wYXJzZVN0cmVhbShlKXtsZXQgYT1cIlwiO2NvbnN0IHQ9dGhpcztyZXR1cm4gbmV3IFByb21pc2UoKChyLG4pPT57ZS5vbihcImRhdGFcIiwoZT0+e2ErPWV9KSksZS5vbihcImVuZFwiLCgoKT0+e3RyeXtyKHQuX3BhcnNlKGEpKX1jYXRjaChlKXtuKGUpfX0pKSxlLm9uKFwiZXJyb3JcIiwoZT0+e24oZSl9KSl9KSl9X3BhcnNlKGEpe2NvbnN0IHQ9e307bGV0IHI9MDtjb25zdCBzPWEuc3BsaXQoL1xcclxcbnxcXHJ8XFxuL2cpLG89bmV3IGUocyk7aWYoIW8uaGFzTmV4dCgpKXRocm93IEVycm9yKFwiRW1wdHkgZmlsZVwiKTtjb25zdCBjPXRoaXM7bGV0IGw7ZnVuY3Rpb24gaSgpe2xldCBlPW51bGwsYT1udWxsO2NvbnN0IHQ9e307Zm9yKGw9by5uZXh0KCk7Oyl7aWYoTChsLDAsXCJFTkRTRUNcIikpe2UmJih0W2VdPWEpO2JyZWFrfTk9PT1sLmNvZGU/KGUmJih0W2VdPWEpLGU9bC52YWx1ZSk6MTA9PT1sLmNvZGU/YT17eDpsLnZhbHVlfToyMD09PWwuY29kZT9hLnk9bC52YWx1ZTozMD09PWwuY29kZT9hLno9bC52YWx1ZTphPWwudmFsdWUsbD1vLm5leHQoKX1yZXR1cm4gbD1vLm5leHQoKSx0fWZ1bmN0aW9uIHUoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KWlmKEwobCwwLFwiQkxPQ0tcIikpe08oKS5kZWJ1ZyhcImJsb2NrIHtcIik7Y29uc3QgYT1kKCk7TygpLmRlYnVnKFwifVwiKSxoKGEpLGEubmFtZT9lW2EubmFtZV09YTpPKCkuZXJyb3IoJ2Jsb2NrIHdpdGggaGFuZGxlIFwiJythLmhhbmRsZSsnXCIgaXMgbWlzc2luZyBhIG5hbWUuJyl9ZWxzZSBTKGwpLGw9by5uZXh0KCk7cmV0dXJuIGV9ZnVuY3Rpb24gZCgpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWU7KXtzd2l0Y2gobC5jb2RlKXtjYXNlIDE6ZS54cmVmUGF0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyOmUubmFtZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOmUubmFtZTI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTplLmhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA4OmUubGF5ZXI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6ZS5wb3NpdGlvbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2NzplLnBhcGVyU3BhY2U9ISghbC52YWx1ZXx8MSE9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOjAhPWwudmFsdWUmJihlLnR5cGU9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDppZihcIkVOREJMS1wiPT1sLnZhbHVlKWJyZWFrO2UuZW50aXRpZXM9ayghMCk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9aWYoTChsLDAsXCJFTkRCTEtcIikpe2w9by5uZXh0KCk7YnJlYWt9fXJldHVybiBlfWZ1bmN0aW9uIHYoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KUwobCwwLFwiVEFCTEVcIik/KGw9by5uZXh0KCksZltsLnZhbHVlXT8oTygpLmRlYnVnKGwudmFsdWUrXCIgVGFibGUge1wiKSxlW2ZbbC52YWx1ZV0udGFibGVOYW1lXT1wKGwpLE8oKS5kZWJ1ZyhcIn1cIikpOk8oKS5kZWJ1ZyhcIlVuaGFuZGxlZCBUYWJsZSBcIitsLnZhbHVlKSk6bD1vLm5leHQoKTtyZXR1cm4gbD1vLm5leHQoKSxlfWNvbnN0IGI9XCJFTkRUQUJcIjtmdW5jdGlvbiBwKGUpe2NvbnN0IGE9ZltlLnZhbHVlXSx0PXt9O2xldCByPTA7Zm9yKGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDU6dC5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOnQub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTAwOlwiQWNEYlN5bWJvbFRhYmxlXCI9PT1sLnZhbHVlfHxTKGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDpyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6bC52YWx1ZT09PWEuZHhmU3ltYm9sTmFtZT90W2EudGFibGVSZWNvcmRzUHJvcGVydHldPWEucGFyc2VUYWJsZVJlY29yZHMoKTooUyhsKSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1jb25zdCBuPXRbYS50YWJsZVJlY29yZHNQcm9wZXJ0eV07aWYobil7bGV0IGU9bi5jb25zdHJ1Y3Rvcj09PUFycmF5P24ubGVuZ3RoOlwib2JqZWN0XCI9PXR5cGVvZiBuP09iamVjdC5rZXlzKG4pLmxlbmd0aDp2b2lkIDA7ciE9PWUmJk8oKS53YXJuKFwiUGFyc2VkIFwiK2UrXCIgXCIrYS5keGZTeW1ib2xOYW1lK1wiJ3MgYnV0IGV4cGVjdGVkIFwiK3IpfXJldHVybiBsPW8ubmV4dCgpLHR9Y29uc3QgZj17VlBPUlQ6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5Olwidmlld1BvcnRzXCIsdGFibGVOYW1lOlwidmlld1BvcnRcIixkeGZTeW1ib2xOYW1lOlwiVlBPUlRcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9W107bGV0IGE9e307Zm9yKE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksbD1vLm5leHQoKTshTChsLDAsYik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjphLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6YS5sb3dlckxlZnRDb3JuZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTE6YS51cHBlclJpZ2h0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEyOmEuY2VudGVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEzOmEuc25hcEJhc2VQb2ludD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNDphLnNuYXBTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE1OmEuZ3JpZFNwYWNpbmc9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTY6YS52aWV3RGlyZWN0aW9uRnJvbVRhcmdldD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNzphLnZpZXdUYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDI6YS5sZW5zTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQzOmEuZnJvbnRDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ0OmEuYmFja0NsaXBwaW5nUGxhbmU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDU6YS52aWV3SGVpZ2h0PWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUwOmEuc25hcFJvdGF0aW9uQW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTE6YS52aWV3VHdpc3RBbmdsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3OTphLm9ydGhvZ3JhcGhpY1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEwOmEudWNzT3JpZ2luPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMTphLnVjc1hBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMjphLnVjc1lBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5yZW5kZXJNb2RlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI4MTphLmRlZmF1bHRMaWdodGluZ1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjkyOmEuZGVmYXVsdExpZ2h0aW5nT249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmEub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjM6Y2FzZSA0MjE6Y2FzZSA0MzE6YS5hbWJpZW50Q29sb3I9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIlZQT1JUXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksTygpLmRlYnVnKFwiVmlld1BvcnQge1wiKSxhPXt9LGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGUucHVzaChhKSxlfX0sTFRZUEU6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGluZVR5cGVzXCIsdGFibGVOYW1lOlwibGluZVR5cGVcIixkeGZTeW1ib2xOYW1lOlwiTFRZUEVcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fSxyPTA7Zm9yKE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTshTChsLDAsXCJFTkRUQUJcIik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9bC52YWx1ZSxhPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDM6dC5kZXNjcmlwdGlvbj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MzpyPWwudmFsdWUscj4wJiYodC5wYXR0ZXJuPVtdKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDA6dC5wYXR0ZXJuTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ5OnQucGF0dGVybi5wdXNoKGwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOk8oKS5kZWJ1ZyhcIn1cIikscj4wJiZyIT09dC5wYXR0ZXJuLmxlbmd0aCYmTygpLndhcm4oXCJsZW5ndGhzIGRvIG5vdCBtYXRjaCBvbiBMVFlQRSBwYXR0ZXJuXCIpLGVbYV09dCx0PXt9LE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTticmVhaztkZWZhdWx0Omw9by5uZXh0KCl9cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LGV9fSxMQVlFUjp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJsYXllcnNcIix0YWJsZU5hbWU6XCJsYXllclwiLGR4ZlN5bWJvbE5hbWU6XCJMQVlFUlwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT17fTtsZXQgYSx0PXt9O2ZvcihPKCkuZGVidWcoXCJMYXllciB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2Mjp0LnZpc2libGU9bC52YWx1ZT49MCx0LmNvbG9ySW5kZXg9TWF0aC5hYnMobC52YWx1ZSksdC5jb2xvcj0ocj10LmNvbG9ySW5kZXgsbltyXSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOnQuZnJvemVuPTAhPSgxJmwudmFsdWUpfHwwIT0oMiZsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIkxBWUVSXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsTygpLmRlYnVnKFwiTGF5ZXIge1wiKSx0PXt9LGE9dm9pZCAwLGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXZhciByO3JldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX19O2Z1bmN0aW9uIGsoZSl7Y29uc3QgYT1bXSx0PWU/XCJFTkRCTEtcIjpcIkVORFNFQ1wiO2ZvcihlfHwobD1vLm5leHQoKSk7OylpZigwPT09bC5jb2RlKXtpZihsLnZhbHVlPT09dClicmVhaztjb25zdCBlPWMuX2VudGl0eUhhbmRsZXJzW2wudmFsdWVdO2lmKG51bGw9PWUpe08oKS53YXJuKFwiVW5oYW5kbGVkIGVudGl0eSBcIitsLnZhbHVlKSxsPW8ubmV4dCgpO2NvbnRpbnVlfXtPKCkuZGVidWcobC52YWx1ZStcIiB7XCIpO2NvbnN0IHQ9ZS5wYXJzZUVudGl0eShvLGwpO2w9by5sYXN0UmVhZEdyb3VwLE8oKS5kZWJ1ZyhcIn1cIiksaCh0KSxhLnB1c2godCl9fWVsc2UgbD1vLm5leHQoKTtyZXR1cm5cIkVORFNFQ1wiPT10JiYobD1vLm5leHQoKSksYX1mdW5jdGlvbiB4KGUpe2NvbnN0IGE9e307bGV0IHQ9ZS5jb2RlO2lmKGEueD1lLnZhbHVlLHQrPTEwLChlPW8ubmV4dCgpKS5jb2RlIT10KXRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGNvZGUgZm9yIHBvaW50IHZhbHVlIHRvIGJlIFwiK3QrXCIgYnV0IGdvdCBcIitlLmNvZGUrXCIuXCIpO3JldHVybiBhLnk9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dD8oby5yZXdpbmQoKSxhKTooYS56PWUudmFsdWUsYSl9ZnVuY3Rpb24gaChlKXtpZighZSl0aHJvdyBuZXcgVHlwZUVycm9yKFwiZW50aXR5IGNhbm5vdCBiZSB1bmRlZmluZWQgb3IgbnVsbFwiKTtlLmhhbmRsZXx8KGUuaGFuZGxlPXIrKyl9cmV0dXJuIGZ1bmN0aW9uKCl7Zm9yKGw9by5uZXh0KCk7IW8uaXNFT0YoKTspaWYoMD09PWwuY29kZSYmXCJTRUNUSU9OXCI9PT1sLnZhbHVlKXtpZihsPW8ubmV4dCgpLDIhPT1sLmNvZGUpe2NvbnNvbGUuZXJyb3IoXCJVbmV4cGVjdGVkIGNvZGUgJXMgYWZ0ZXIgMDpTRUNUSU9OXCIsRChsKSksbD1vLm5leHQoKTtjb250aW51ZX1cIkhFQURFUlwiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBIRUFERVJcIiksdC5oZWFkZXI9aSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiQkxPQ0tTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEJMT0NLU1wiKSx0LmJsb2Nrcz11KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFTlRJVElFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBFTlRJVElFU1wiKSx0LmVudGl0aWVzPWsoITEpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiVEFCTEVTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IFRBQkxFU1wiKSx0LnRhYmxlcz12KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFT0ZcIj09PWwudmFsdWU/TygpLmRlYnVnKFwiRU9GXCIpOk8oKS53YXJuKFwiU2tpcHBpbmcgc2VjdGlvbiAnJXMnXCIsbC52YWx1ZSl9ZWxzZSBsPW8ubmV4dCgpfSgpLHR9fWZ1bmN0aW9uIEwoZSxhLHQpe3JldHVybiBlLmNvZGU9PT1hJiZlLnZhbHVlPT09dH1mdW5jdGlvbiBTKGUpe08oKS5kZWJ1ZyhcInVuaGFuZGxlZCBncm91cCBcIitEKGUpKX1mdW5jdGlvbiBEKGUpe3JldHVybiBlLmNvZGUrXCI6XCIrZS52YWx1ZX19KSgpLHIuRHhmUGFyc2VyfSkoKX0pKTsiLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBpcGNNYWluIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcbmltcG9ydCBEYXRhYmFzZSBmcm9tIFwiYmV0dGVyLXNxbGl0ZTNcIjtcbmltcG9ydCB7IGFuYWx5emVEcmF3aW5nLCBsaXN0TW9kZWxzIH0gZnJvbSBcIi4vemVuXCI7XG5pbXBvcnQgeyBhbmFseXplRHhmIH0gZnJvbSBcIi4uL3NyYy9jb3JlL2R4ZlwiO1xuaW1wb3J0IHtcbiAgY3JlYXRlU2NoZW1hLFxuICBnZXRTZXR0aW5ncyxcbiAgc2F2ZVNldHRpbmdzLFxuICBsaXN0SGlzdG9yeSxcbiAgc2F2ZUNhbGN1bGF0aW9uLFxuICB1cGRhdGVDYWxjdWxhdGlvbixcbiAgZGVsZXRlQ2FsY3VsYXRpb24sXG4gIHR5cGUgRGIsXG59IGZyb20gXCIuLi9zcmMvY29yZS9zdG9yZVwiO1xuXG5jb25zdCBpc0RldiA9ICEhcHJvY2Vzcy5lbnYuVklURV9ERVY7XG5cbmxldCBkYjogRGIgfCBudWxsID0gbnVsbDtcbmxldCB3aW46IEJyb3dzZXJXaW5kb3cgfCBudWxsID0gbnVsbDtcblxuZnVuY3Rpb24gb3BlbkRiKCk6IERiIHtcbiAgaWYgKGRiKSByZXR1cm4gZGI7XG4gIGNvbnN0IGZpbGUgPSBwYXRoLmpvaW4oYXBwLmdldFBhdGgoXCJ1c2VyRGF0YVwiKSwgXCJyYXNjaGV0LmRiXCIpO1xuICBkYiA9IG5ldyBEYXRhYmFzZShmaWxlKSBhcyB1bmtub3duIGFzIERiO1xuICBkYi5wcmFnbWEoXCJqb3VybmFsX21vZGUgPSBXQUxcIik7XG4gIGNyZWF0ZVNjaGVtYShkYik7XG4gIHJldHVybiBkYjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVySXBjKCk6IHZvaWQge1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOmdldFwiLCAoKSA9PiBnZXRTZXR0aW5ncyhvcGVuRGIoKSkpO1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOnNldFwiLCAoX2UsIHMpID0+IHtcbiAgICBzYXZlU2V0dGluZ3Mob3BlbkRiKCksIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5Omxpc3RcIiwgKCkgPT4gbGlzdEhpc3Rvcnkob3BlbkRiKCkpKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnNhdmVcIiwgKF9lLCBjKSA9PiB7XG4gICAgc2F2ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBjKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTp1cGRhdGVcIiwgKF9lLCBjKSA9PiB7XG4gICAgdXBkYXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OmRlbGV0ZVwiLCAoX2UsIGlkKSA9PiB7XG4gICAgZGVsZXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGlkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6bW9kZWxzXCIsIGFzeW5jIChfZSwga2V5OiBzdHJpbmcpID0+IHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBhd2FpdCBsaXN0TW9kZWxzKGtleSksIGVycm9yOiBudWxsIH07XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZXR1cm4geyBtb2RlbHM6IFtdLCBlcnJvcjogKGVyciBhcyBFcnJvcikubWVzc2FnZSB9O1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6YW5hbHl6ZVwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgcGRmQmFzZTY0OiBzdHJpbmc7IGZpbGVuYW1lPzogc3RyaW5nIH0pID0+IHtcbiAgICBjb25zdCBzID0gZ2V0U2V0dGluZ3Mob3BlbkRiKCkpO1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgYW5hbHl6ZURyYXdpbmcoe1xuICAgICAgICBrZXk6IHMuYXBpS2V5LFxuICAgICAgICBtb2RlbDogcy5tb2RlbCxcbiAgICAgICAgcGRmQmFzZTY0OiBwYXlsb2FkLnBkZkJhc2U2NCxcbiAgICAgICAgZmlsZW5hbWU6IHBheWxvYWQuZmlsZW5hbWUsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImR4ZjptZXRyaWNzXCIsIChfZSwgdGV4dDogc3RyaW5nKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhbmFseXplRHhmKHRleHQpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiZXhwb3J0OnBkZlwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgaHRtbDogc3RyaW5nOyBzdWdnZXN0ZWROYW1lOiBzdHJpbmcgfSkgPT4ge1xuICAgIGlmICghd2luKSB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MUVcdTA0M0FcdTA0M0RcdTA0M0UgXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQzRVwiKTtcbiAgICBjb25zdCByZXMgPSBhd2FpdCB3aW4ud2ViQ29udGVudHMucHJpbnRUb1BERih7XG4gICAgICBwcmludEJhY2tncm91bmQ6IHRydWUsXG4gICAgICBwYWdlU2l6ZTogXCJBNFwiLFxuICAgIH0pO1xuICAgIGNvbnN0IGRpciA9IGFwcC5nZXRQYXRoKFwiZG9jdW1lbnRzXCIpO1xuICAgIGNvbnN0IGZpbGUgPSBwYXRoLmpvaW4oZGlyLCBwYXlsb2FkLnN1Z2dlc3RlZE5hbWUpO1xuICAgIGZzLndyaXRlRmlsZVN5bmMoZmlsZSwgQnVmZmVyLmZyb20ocmVzKSk7XG4gICAgcmV0dXJuIHsgcGF0aDogZmlsZSB9O1xuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlV2luZG93KCkge1xuICB3aW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgd2lkdGg6IDEyODAsXG4gICAgaGVpZ2h0OiA4MDAsXG4gICAgbWluV2lkdGg6IDEwMDAsXG4gICAgbWluSGVpZ2h0OiA2NDAsXG4gICAgYmFja2dyb3VuZENvbG9yOiBcIiMxNzIzMUVcIixcbiAgICBhdXRvSGlkZU1lbnVCYXI6IHRydWUsXG4gICAgd2ViUHJlZmVyZW5jZXM6IHtcbiAgICAgIHByZWxvYWQ6IHBhdGguam9pbihfX2Rpcm5hbWUsIFwicHJlbG9hZC5janNcIiksXG4gICAgICBjb250ZXh0SXNvbGF0aW9uOiB0cnVlLFxuICAgICAgbm9kZUludGVncmF0aW9uOiBmYWxzZSxcbiAgICB9LFxuICB9KTtcblxuICBpZiAoaXNEZXYpIHtcbiAgICB3aW4ubG9hZFVSTChcImh0dHA6Ly9sb2NhbGhvc3Q6NTE3M1wiKTtcbiAgICB3aW4ud2ViQ29udGVudHMub3BlbkRldlRvb2xzKHsgbW9kZTogXCJkZXRhY2hcIiB9KTtcbiAgfSBlbHNlIHtcbiAgICB3aW4ubG9hZEZpbGUocGF0aC5qb2luKF9fZGlybmFtZSwgXCIuLlwiLCBcImRpc3RcIiwgXCJpbmRleC5odG1sXCIpKTtcbiAgfVxufVxuXG5hcHAud2hlblJlYWR5KCkudGhlbigoKSA9PiB7XG4gIHJlZ2lzdGVySXBjKCk7XG4gIGNyZWF0ZVdpbmRvdygpO1xuICBhcHAub24oXCJhY3RpdmF0ZVwiLCAoKSA9PiB7XG4gICAgaWYgKEJyb3dzZXJXaW5kb3cuZ2V0QWxsV2luZG93cygpLmxlbmd0aCA9PT0gMCkgY3JlYXRlV2luZG93KCk7XG4gIH0pO1xufSk7XG5cbmFwcC5vbihcIndpbmRvdy1hbGwtY2xvc2VkXCIsICgpID0+IHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09IFwiZGFyd2luXCIpIGFwcC5xdWl0KCk7XG59KTtcbiIsICJpbXBvcnQgdHlwZSB7IERyYXdpbmdEYXRhIH0gZnJvbSBcIi4uL3NyYy9jb3JlL3R5cGVzXCI7XG5cbmNvbnN0IEJBU0VfVVJMID0gXCJodHRwczovL29wZW5jb2RlLmFpL3plbi9nby92MVwiO1xuY29uc3QgU0VTU0lPTl9JRCA9IFwicmFzY2hldC1hcHBcIjtcblxuZnVuY3Rpb24gaGVhZGVycyhrZXk6IHN0cmluZyk6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICByZXR1cm4ge1xuICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHtrZXl9YCxcbiAgICBcIngtb3BlbmNvZGUtc2Vzc2lvblwiOiBTRVNTSU9OX0lELFxuICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBjYWxsPFQ+KHVybDogc3RyaW5nLCBpbml0OiBSZXF1ZXN0SW5pdCk6IFByb21pc2U8VD4ge1xuICBsZXQgcmVzOiBSZXNwb25zZTtcbiAgdHJ5IHtcbiAgICByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIGluaXQpO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQSBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDMgXHUwNDE4XHUwNDE4LiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDM1XHUwNDQyLlwiKTtcbiAgfVxuICBpZiAocmVzLnN0YXR1cyA9PT0gNDAxIHx8IHJlcy5zdGF0dXMgPT09IDQwMykge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkFQSS1cdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDNCXHUwNDNFXHUwNDNEXHUwNDUxXHUwNDNELiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3IFx1MDQzMiBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzBcdTA0NDUuXCIpO1xuICB9XG4gIGlmICghcmVzLm9rKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBcdTA0MUVcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDMwIFx1MDQxOFx1MDQxOCAoSFRUUCAke3Jlcy5zdGF0dXN9KWApO1xuICB9XG4gIHJldHVybiAoYXdhaXQgcmVzLmpzb24oKSkgYXMgVDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3RNb2RlbHMoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHsgaWQ6IHN0cmluZzsgbmFtZTogc3RyaW5nIH1bXT4ge1xuICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbDx7IGRhdGE6IHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9W10gfT4oYCR7QkFTRV9VUkx9L21vZGVsc2AsIHtcbiAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gIH0pO1xuICByZXR1cm4gKGRhdGEuZGF0YSA/PyBbXSkubWFwKChtKSA9PiAoeyBpZDogbS5pZCwgbmFtZTogbS5uYW1lID8/IG0uaWQgfSkpO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IFx1MjE5MiBEcmF3aW5nRGF0YSB8IG51bGwgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURyYXdpbmdEYXRhKHJhdzogc3RyaW5nKTogRHJhd2luZ0RhdGEgfCBudWxsIHtcbiAgY29uc3QgbWF0Y2ggPSByYXcubWF0Y2goL1xce1tcXHNcXFNdKlxcfS8pO1xuICBpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcbiAgbGV0IG9iajogdW5rbm93bjtcbiAgdHJ5IHtcbiAgICBvYmogPSBKU09OLnBhcnNlKG1hdGNoWzBdKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgaWYgKHR5cGVvZiBvYmogIT09IFwib2JqZWN0XCIgfHwgb2JqID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgbyA9IG9iaiBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3QgYmVuZHMgPSB0eXBlb2Ygby5iZW5kcyA9PT0gXCJudW1iZXJcIiAmJiBvLmJlbmRzID49IDAgPyBNYXRoLnJvdW5kKG8uYmVuZHMpIDogbnVsbDtcbiAgaWYgKGJlbmRzID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgd2VsZHM6IHsgbGVuZ3RoTTogbnVtYmVyOyBsZWdNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShvLndlbGRzKSkge1xuICAgIGZvciAoY29uc3QgdyBvZiBvLndlbGRzKSB7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiB3ID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIHcgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mICh3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KS5sZW5ndGhNID09PSBcIm51bWJlclwiICYmXG4gICAgICAgICh3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KS5sZW5ndGhNID4gMCAmJlxuICAgICAgICB0eXBlb2YgKHcgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pLmxlZ01tID09PSBcIm51bWJlclwiICYmXG4gICAgICAgICh3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KS5sZWdNbSA+IDBcbiAgICAgICkge1xuICAgICAgICB3ZWxkcy5wdXNoKHtcbiAgICAgICAgICBsZW5ndGhNOiAodyBhcyB7IGxlbmd0aE06IG51bWJlciB9KS5sZW5ndGhNLFxuICAgICAgICAgIGxlZ01tOiAodyBhcyB7IGxlZ01tOiBudW1iZXIgfSkubGVnTW0sXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4geyBiZW5kcywgd2VsZHMgfTtcbn1cblxuY29uc3QgUFJPTVBUID0gYFx1MDQyMlx1MDQ0QiBcdTIwMTQgXHUwNDQyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMzLVx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mlx1MDQ0N1x1MDQzOFx1MDQzQS4gXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0IFx1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IChQREYpLlxuXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzU6XG4xLiBcdTA0MUJcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MjAxNCBcdTA0M0FcdTA0M0VcdTA0M0JcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzJcdTA0M0UgXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQ0MVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzguXG4yLiBcdTA0MjFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0OFx1MDQzMlx1MDQzMDogXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NDUgKFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQ1x1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzOSBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDQzXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDQyXHUwNDNBXHUwNDM4IFx1MDQzMiBcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0QgXHUwNDQ4XHUwNDNFXHUwNDMyKSBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzIgXHUwNDNDXHUwNDNDIChcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQxQTMsIFx1MDQxQTQsIFx1MDQxQTUgXHUwNDM4IFx1MDQ0Mi5cdTA0M0YuIFx1MjAxNCBcdTA0NDZcdTA0MzhcdTA0NDRcdTA0NDBcdTA0MzAgXHUwNDM4IFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIpLlxuXHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDM4IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0M0VcdTA0M0EvXHUwNDNEXHUwNDNFXHUwNDNCXHUwNDRDLlxuXHUwNDFFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRDIFx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxRVx1MDQxM1x1MDQxRSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0MgSlNPTi1cdTA0M0VcdTA0MzFcdTA0NEFcdTA0MzVcdTA0M0FcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQ0MVx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOTpcbntcImJlbmRzXCI6IDxcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0U+LCBcIndlbGRzXCI6IFt7XCJsZW5ndGhNXCI6IDxcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NEI+LCBcImxlZ01tXCI6IDxcdTA0M0NcdTA0M0M+fV19XG5cdTA0MTRcdTA0NDBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzRSBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDJcdTA0MzUsIFx1MDQzOFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQ0M1x1MDQzOSA0LmA7XG5cbmludGVyZmFjZSBBbmFseXplQXJncyB7XG4gIGtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICBwZGZCYXNlNjQ6IHN0cmluZztcbiAgZmlsZW5hbWU/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhbmFseXplRHJhd2luZyhhcmdzOiBBbmFseXplQXJncyk6IFByb21pc2U8RHJhd2luZ0RhdGE+IHtcbiAgY29uc3QgeyBrZXksIG1vZGVsLCBwZGZCYXNlNjQsIGZpbGVuYW1lID0gXCJkcmF3aW5nLnBkZlwiIH0gPSBhcmdzO1xuICBjb25zdCBib2R5ID0ge1xuICAgIG1vZGVsLFxuICAgIG1lc3NhZ2VzOiBbXG4gICAgICB7XG4gICAgICAgIHJvbGU6IFwidXNlclwiLFxuICAgICAgICBjb250ZW50OiBbXG4gICAgICAgICAgeyB0eXBlOiBcInRleHRcIiwgdGV4dDogUFJPTVBUIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogXCJmaWxlXCIsXG4gICAgICAgICAgICBmaWxlOiB7IGZpbGVuYW1lLCBmaWxlX2RhdGE6IGBkYXRhOmFwcGxpY2F0aW9uL3BkZjtiYXNlNjQsJHtwZGZCYXNlNjR9YCB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH07XG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsPHsgY2hvaWNlczogeyBtZXNzYWdlOiB7IGNvbnRlbnQ6IHN0cmluZyB9IH1bXSB9PihcbiAgICBgJHtCQVNFX1VSTH0vY2hhdC9jb21wbGV0aW9uc2AsXG4gICAgeyBtZXRob2Q6IFwiUE9TVFwiLCBoZWFkZXJzOiBoZWFkZXJzKGtleSksIGJvZHk6IEpTT04uc3RyaW5naWZ5KGJvZHkpIH0sXG4gICk7XG4gIGNvbnN0IHJhdyA9IGRhdGEuY2hvaWNlcz8uWzBdPy5tZXNzYWdlPy5jb250ZW50ID8/IFwiXCI7XG4gIGNvbnN0IHBhcnNlZCA9IHBhcnNlRHJhd2luZ0RhdGEocmF3KTtcbiAgaWYgKCFwYXJzZWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MThcdTA0MTggXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQzMyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2LiBcdTA0MTJcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDRCIFx1MDQzOCBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDMyXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDQzXHUwNDRFLlwiKTtcbiAgfVxuICByZXR1cm4gcGFyc2VkO1xufVxuIiwgImltcG9ydCBEeGZQYXJzZXIgZnJvbSBcImR4Zi1wYXJzZXJcIjtcbmltcG9ydCB0eXBlIHsgRHhmR2VvbWV0cnkgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgU2VnIHtcbiAgeDE6IG51bWJlcjtcbiAgeTE6IG51bWJlcjtcbiAgeDI6IG51bWJlcjtcbiAgeTI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENpcmNsZSB7XG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbn1cblxuY29uc3QgRVBTID0gMWUtNjtcblxuZnVuY3Rpb24gdW5pdHNTY2FsZShoZWFkZXI6IFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5kZWZpbmVkKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGhlYWRlcj8uW1wiJElOU1VOSVRTXCJdIGFzIG51bWJlciB8IHVuZGVmaW5lZDtcbiAgLy8gMC80L1x1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgXHUyMDE0IFx1MDQzQ1x1MDQzQzsgMSBcdTIwMTQgXHUwNDM0XHUwNDRFXHUwNDM5XHUwNDNDLCAyIFx1MjAxNCBcdTA0NDRcdTA0NDNcdTA0NDIsIDUgXHUyMDE0IFx1MDQ0MVx1MDQzQywgNiBcdTIwMTQgXHUwNDNDXG4gIHN3aXRjaCAodikge1xuICAgIGNhc2UgMTpcbiAgICAgIHJldHVybiAyNS40O1xuICAgIGNhc2UgMjpcbiAgICAgIHJldHVybiAzMDQuODtcbiAgICBjYXNlIDU6XG4gICAgICByZXR1cm4gMTA7XG4gICAgY2FzZSA2OlxuICAgICAgcmV0dXJuIDEwMDA7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiAxO1xuICB9XG59XG5cbi8qKiBcdTA0MTdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MDQzMiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NEIgXHUwNDM4IFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIChcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0M0JcdTA0MzAgXHUwNDQ4XHUwNDNEXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGKS4gKi9cbmZ1bmN0aW9uIGNoYWluTG9vcHMoc2VnczogU2VnW10pOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXIgfVtdIHtcbiAgY29uc3QgcmVtYWluaW5nID0gWy4uLnNlZ3NdO1xuICBjb25zdCBsb29wczogeyBhcmVhOiBudW1iZXI7IHBlcmltZXRlcjogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIHdoaWxlIChyZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGxvb3A6IFNlZ1tdID0gW3JlbWFpbmluZy5wb3AoKSFdO1xuICAgIGxldCBjbG9zZWQgPSBmYWxzZTtcbiAgICB3aGlsZSAoIWNsb3NlZCAmJiByZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgdGFpbCA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXS54MjtcbiAgICAgIGNvbnN0IHRhaWxZID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLnkyO1xuICAgICAgbGV0IGlkeCA9IHJlbWFpbmluZy5maW5kSW5kZXgoXG4gICAgICAgIChzKSA9PlxuICAgICAgICAgIChNYXRoLmFicyhzLngxIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MSAtIHRhaWxZKSA8IEVQUykgfHxcbiAgICAgICAgICAoTWF0aC5hYnMocy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHMueTIgLSB0YWlsWSkgPCBFUFMpLFxuICAgICAgKTtcbiAgICAgIGlmIChpZHggPT09IC0xKSBicmVhaztcbiAgICAgIGNvbnN0IHNlZyA9IHJlbWFpbmluZy5zcGxpY2UoaWR4LCAxKVswXTtcbiAgICAgIGlmIChNYXRoLmFicyhzZWcueDIgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzZWcueTIgLSB0YWlsWSkgPCBFUFMpIHtcbiAgICAgICAgbG9vcC5wdXNoKHsgeDE6IHNlZy54MiwgeTE6IHNlZy55MiwgeDI6IHNlZy54MSwgeTI6IHNlZy55MSB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxvb3AucHVzaChzZWcpO1xuICAgICAgfVxuICAgICAgY29uc3QgaGVhZCA9IGxvb3BbMF0ueDE7XG4gICAgICBjb25zdCBoZWFkWSA9IGxvb3BbMF0ueTE7XG4gICAgICBjb25zdCBsYXN0ID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdO1xuICAgICAgaWYgKE1hdGguYWJzKGxhc3QueDIgLSBoZWFkKSA8IEVQUyAmJiBNYXRoLmFicyhsYXN0LnkyIC0gaGVhZFkpIDwgRVBTKSBjbG9zZWQgPSB0cnVlO1xuICAgIH1cbiAgICBpZiAoIWNsb3NlZCkgY29udGludWU7IC8vIFx1MDQzRFx1MDQzNVx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzQVx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0M1x1MDQ0RVx1MDQ0MiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcblxuICAgIGxldCBhcmVhID0gMDtcbiAgICBsZXQgcGVyaW1ldGVyID0gMDtcbiAgICBmb3IgKGNvbnN0IHMgb2YgbG9vcCkge1xuICAgICAgYXJlYSArPSBzLngxICogcy55MiAtIHMueDIgKiBzLnkxO1xuICAgICAgcGVyaW1ldGVyICs9IE1hdGguaHlwb3Qocy54MiAtIHMueDEsIHMueTIgLSBzLnkxKTtcbiAgICB9XG4gICAgbG9vcHMucHVzaCh7IGFyZWE6IE1hdGguYWJzKGFyZWEpIC8gMiwgcGVyaW1ldGVyIH0pO1xuICB9XG4gIHJldHVybiBsb29wcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFuYWx5emVEeGYodGV4dDogc3RyaW5nKTogRHhmR2VvbWV0cnkge1xuICBjb25zdCBwYXJzZXIgPSBuZXcgRHhmUGFyc2VyKCk7XG4gIGxldCBwYXJzZWQ6IHsgZW50aXRpZXM/OiB1bmtub3duW107IGhlYWRlcj86IFJlY29yZDxzdHJpbmcsIHVua25vd24+IH07XG4gIHRyeSB7XG4gICAgcGFyc2VkID0gcGFyc2VyLnBhcnNlU3luYyh0ZXh0KSBhcyB0eXBlb2YgcGFyc2VkO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzUgXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBEWEYtXHUwNDQ0XHUwNDMwXHUwNDM5XHUwNDNCXCIpO1xuICB9XG4gIGNvbnN0IHNjYWxlID0gdW5pdHNTY2FsZShwYXJzZWQ/LmhlYWRlcik7XG5cbiAgY29uc3Qgc2VnczogU2VnW10gPSBbXTtcbiAgY29uc3QgY2lyY2xlczogQ2lyY2xlW10gPSBbXTtcbiAgY29uc3QgcHJldmlld1NlZ3M6IG51bWJlcltdW10gPSBbXTtcbiAgbGV0IG1pblggPSBJbmZpbml0eTtcbiAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgbGV0IG1heFggPSAtSW5maW5pdHk7XG4gIGxldCBtYXhZID0gLUluZmluaXR5O1xuICBsZXQgY3V0TSA9IDA7XG5cbiAgY29uc3QgdHJhY2sgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcbiAgICBpZiAoeCA8IG1pblgpIG1pblggPSB4O1xuICAgIGlmICh5IDwgbWluWSkgbWluWSA9IHk7XG4gICAgaWYgKHggPiBtYXhYKSBtYXhYID0geDtcbiAgICBpZiAoeSA+IG1heFkpIG1heFkgPSB5O1xuICB9O1xuXG4gIGZvciAoY29uc3QgZSBvZiAocGFyc2VkPy5lbnRpdGllcyA/PyBbXSkgYXMgUmVjb3JkPHN0cmluZywgbmV2ZXI+W10pIHtcbiAgICBjb25zdCB0eXBlID0gZS50eXBlIGFzIHN0cmluZztcbiAgICBpZiAodHlwZSA9PT0gXCJMSU5FXCIpIHtcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyB2ZXJ0aWNlczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gfTtcbiAgICAgIGNvbnN0IFthLCBiXSA9IHYudmVydGljZXMgPz8gW107XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuICAgICAgc2Vncy5wdXNoKHsgeDE6IGEueCAqIHNjYWxlLCB5MTogYS55ICogc2NhbGUsIHgyOiBiLnggKiBzY2FsZSwgeTI6IGIueSAqIHNjYWxlIH0pO1xuICAgICAgdHJhY2soYS54ICogc2NhbGUsIGEueSAqIHNjYWxlKTtcbiAgICAgIHRyYWNrKGIueCAqIHNjYWxlLCBiLnkgKiBzY2FsZSk7XG4gICAgICBjdXRNICs9IE1hdGguaHlwb3QoKGIueCAtIGEueCkgKiBzY2FsZSwgKGIueSAtIGEueSkgKiBzY2FsZSkgLyAxMDAwO1xuICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSwgYi54ICogc2NhbGUsIGIueSAqIHNjYWxlXSk7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkNJUkNMRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHsgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07IHJhZGl1czogbnVtYmVyIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3g6IGMuY2VudGVyLnggKiBzY2FsZSwgY3k6IGMuY2VudGVyLnkgKiBzY2FsZSwgciB9KTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSAtIHIsIGMuY2VudGVyLnkgKiBzY2FsZSAtIHIpO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlICsgciwgYy5jZW50ZXIueSAqIHNjYWxlICsgcik7XG4gICAgICBjdXRNICs9ICgyICogTWF0aC5QSSAqIHIpIC8gMTAwMDtcbiAgICB9XG4gIH1cblxuICBjb25zdCBsb29wcyA9IGNoYWluTG9vcHMoc2Vncyk7XG4gIGNvbnN0IHcgPSBtYXhYID4gbWluWCA/IG1heFggLSBtaW5YIDogMDtcbiAgY29uc3QgaCA9IG1heFkgPiBtaW5ZID8gbWF4WSAtIG1pblkgOiAwO1xuXG4gIC8vIFx1MDQxMlx1MDQzRFx1MDQzNVx1MDQ0OFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDAgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQzOFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0UgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDM4IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQ0RjsgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQzOCBcdTA0MzggXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MjAxNCBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NEZcbiAgbGV0IG91dGVyQXJlYSA9IDA7XG4gIGxldCBob2xlc0FyZWEgPSAwO1xuICBmb3IgKGNvbnN0IGwgb2YgbG9vcHMpIHtcbiAgICBpZiAobC5hcmVhID4gb3V0ZXJBcmVhKSB7XG4gICAgICBob2xlc0FyZWEgKz0gb3V0ZXJBcmVhO1xuICAgICAgb3V0ZXJBcmVhID0gbC5hcmVhO1xuICAgIH0gZWxzZSB7XG4gICAgICBob2xlc0FyZWEgKz0gbC5hcmVhO1xuICAgIH1cbiAgfVxuICBjb25zdCBob2xlTGltaXQgPSBNYXRoLm1pbih3LCBoKSAvIDIgfHwgSW5maW5pdHk7XG4gIGNvbnN0IGhvbGVzQnlEID0gbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKTtcbiAgZm9yIChjb25zdCBjIG9mIGNpcmNsZXMpIHtcbiAgICBjdXRNICs9IDA7IC8vIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQ0M1x1MDQ0N1x1MDQ0Mlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDM1IFx1MDQ0MVx1MDQ0M1x1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQzOVxuICAgIGlmIChjLnIgKiAyIDwgaG9sZUxpbWl0KSB7XG4gICAgICBob2xlc0FyZWEgKz0gTWF0aC5QSSAqIGMuciAqKiAyO1xuICAgICAgY29uc3QgZCA9IHJvdW5kMShjLnIgKiAyKTtcbiAgICAgIGhvbGVzQnlELnNldChkLCAoaG9sZXNCeUQuZ2V0KGQpID8/IDApICsgMSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IGhvbGVzID0gWy4uLmhvbGVzQnlELmVudHJpZXMoKV0ubWFwKChbZCwgbl0pID0+ICh7IGQsIG4gfSkpO1xuXG4gIHJldHVybiB7XG4gICAgY3V0TGVuZ3RoTTogcm91bmQ0KGN1dE0pLFxuICAgIGhvbGVzLFxuICAgIGFyZWFNMjogcm91bmQ5KG91dGVyQXJlYSAvIDFlNiksXG4gICAgaG9sZXNBcmVhTTI6IHJvdW5kOShob2xlc0FyZWEgLyAxZTYpLFxuICAgIGJvdW5kc01tOiB7IHc6IHJvdW5kMSh3KSwgaDogcm91bmQxKGgpIH0sXG4gICAgcHJldmlldzoge1xuICAgICAgc2VnczogcHJldmlld1NlZ3MsXG4gICAgICBjaXJjbGVzOiBjaXJjbGVzLm1hcCgoYykgPT4gW2MuY3gsIGMuY3ksIGMucl0pLFxuICAgIH0sXG4gIH07XG59XG5cbmNvbnN0IHJvdW5kNCA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwMDAwKSAvIDEwMDAwO1xuY29uc3Qgcm91bmQ5ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMWU5KSAvIDFlOTtcbmNvbnN0IHJvdW5kMSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwKSAvIDEwO1xuIiwgImltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vKiogXHUwNDE0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQ0QiBcdTIwMTQgXHUwNDQwXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0QiAoXHUwNDM0XHUwNDM1XHUwNDNBXHUwNDMwXHUwNDMxXHUwNDQwXHUwNDRDIDIwMjYpLCBcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzMFx1MDQ0NSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRUYXJpZmZzKCk6IFRhcmlmZnMge1xuICByZXR1cm4ge1xuICAgIHdhc3RlUmF0ZTogMC4xNSxcbiAgICBjdXRQZXJNZXRlcjogMzUsXG4gICAgYmVuZEVhY2g6IDQwLFxuICAgIHdlbGRQZXJNZXRlcjogODAwLFxuICAgIHppbmNQZXJUb246IDM2MDAwLFxuICAgIG1hcmt1cFBjdDogMCxcbiAgICBjdXRUaGlja25lc3NLOiBbXG4gICAgICB7IG1heE1tOiAyLCBrOiAwLjggfSxcbiAgICAgIHsgbWF4TW06IDYsIGs6IDEuMCB9LFxuICAgICAgeyBtYXhNbTogMTIsIGs6IDEuNCB9LFxuICAgICAgeyBtYXhNbTogSW5maW5pdHksIGs6IDIuMCB9LFxuICAgIF0sXG4gICAgd2VsZExlZ0s6IFtcbiAgICAgIHsgbGVnTW06IDMsIGs6IDAuOCB9LFxuICAgICAgeyBsZWdNbTogNCwgazogMS4wIH0sXG4gICAgICB7IGxlZ01tOiA1LCBrOiAxLjMgfSxcbiAgICAgIHsgbGVnTW06IEluZmluaXR5LCBrOiAxLjcgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE1hdGVyaWFscygpOiBNYXRlcmlhbFtdIHtcbiAgcmV0dXJuIFtcbiAgICB7IGlkOiBcInN0M1wiLCBuYW1lOiBcIlx1MDQyMVx1MDQ0MjMgKFx1MDQ0N1x1MDQ1MVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQ0RilcIiwgZGVuc2l0eTogNzg1MCwgcHJpY2VQZXJUb246IDc1MDAwLCBub1ppbmM6IGZhbHNlIH0sXG4gICAgeyBpZDogXCIwOWcyc1wiLCBuYW1lOiBcIjA5XHUwNDEzMlx1MDQyMSAoXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGKVwiLCBkZW5zaXR5OiA3ODUwLCBwcmljZVBlclRvbjogODIwMDAsIG5vWmluYzogZmFsc2UgfSxcbiAgICB7IGlkOiBcImlub3hcIiwgbmFtZTogXCJcdTA0MURcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzBcdTA0MzJcdTA0MzVcdTA0MzlcdTA0M0FcdTA0MzAgQUlTSSAzMDRcIiwgZGVuc2l0eTogNzkwMCwgcHJpY2VQZXJUb246IDI2MDAwMCwgbm9aaW5jOiB0cnVlIH0sXG4gICAgeyBpZDogXCJhbHVcIiwgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NEVcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDEwXHUwNDFDXHUwNDMzXCIsIGRlbnNpdHk6IDI3MDAsIHByaWNlUGVyVG9uOiAzMjAwMDAsIG5vWmluYzogdHJ1ZSB9LFxuICBdO1xufVxuIiwgImltcG9ydCBEYXRhYmFzZSBmcm9tIFwiYmV0dGVyLXNxbGl0ZTNcIjtcbmltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuaW1wb3J0IHsgZGVmYXVsdFRhcmlmZnMsIGRlZmF1bHRNYXRlcmlhbHMgfSBmcm9tIFwiLi9kZWZhdWx0c1wiO1xuXG5leHBvcnQgdHlwZSBEYiA9IHR5cGVvZiBEYXRhYmFzZTtcblxuZXhwb3J0IGludGVyZmFjZSBTZXR0aW5ncyB7XG4gIGFwaUtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICB0YXJpZmZzOiBUYXJpZmZzO1xuICBtYXRlcmlhbHM6IE1hdGVyaWFsW107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2FsY3VsYXRpb24ge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBzdGF0dXM6IFwiZHJhZnRcIiB8IFwicmVhZHlcIjtcbiAgY3JlYXRlZEF0OiBzdHJpbmc7XG4gIHRvdGFsOiBudW1iZXI7XG4gIHF0eTogbnVtYmVyO1xuICBwYXlsb2FkOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY2hlbWEoZGI6IERiKTogdm9pZCB7XG4gIGRiLmV4ZWMoYFxuICAgIENSRUFURSBUQUJMRSBJRiBOT1QgRVhJU1RTIHNldHRpbmdzIChcbiAgICAgIGtleSBURVhUIFBSSU1BUlkgS0VZLFxuICAgICAgdmFsdWUgVEVYVCBOT1QgTlVMTFxuICAgICk7XG4gICAgQ1JFQVRFIFRBQkxFIElGIE5PVCBFWElTVFMgaGlzdG9yeSAoXG4gICAgICBpZCBURVhUIFBSSU1BUlkgS0VZLFxuICAgICAgdGl0bGUgVEVYVCBOT1QgTlVMTCxcbiAgICAgIHN0YXR1cyBURVhUIE5PVCBOVUxMLFxuICAgICAgY3JlYXRlZEF0IFRFWFQgTk9UIE5VTEwsXG4gICAgICB0b3RhbCBSRUFMIE5PVCBOVUxMLFxuICAgICAgcXR5IElOVEVHRVIgTk9UIE5VTEwsXG4gICAgICBwYXlsb2FkIFRFWFQgTk9UIE5VTExcbiAgICApO1xuICBgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNldHRpbmdzKGRiOiBEYik6IFNldHRpbmdzIHtcbiAgY29uc3Qgcm93ID0gZGIucHJlcGFyZShcIlNFTEVDVCB2YWx1ZSBGUk9NIHNldHRpbmdzIFdIRVJFIGtleSA9ICdhcHAnXCIpLmdldCgpIGFzXG4gICAgfCB7IHZhbHVlOiBzdHJpbmcgfVxuICAgIHwgdW5kZWZpbmVkO1xuICBpZiAoIXJvdykge1xuICAgIHJldHVybiB7IGFwaUtleTogXCJcIiwgbW9kZWw6IFwic3VicS1zYXZhbnQtMS40LWZyZWVcIiwgdGFyaWZmczogZGVmYXVsdFRhcmlmZnMoKSwgbWF0ZXJpYWxzOiBkZWZhdWx0TWF0ZXJpYWxzKCkgfTtcbiAgfVxuICByZXR1cm4gSlNPTi5wYXJzZShyb3cudmFsdWUpIGFzIFNldHRpbmdzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcbiAgZGIucHJlcGFyZShcbiAgICBcIklOU0VSVCBJTlRPIHNldHRpbmdzIChrZXksIHZhbHVlKSBWQUxVRVMgKCdhcHAnLCA/KSBPTiBDT05GTElDVChrZXkpIERPIFVQREFURSBTRVQgdmFsdWUgPSBleGNsdWRlZC52YWx1ZVwiLFxuICApLnJ1bihKU09OLnN0cmluZ2lmeShzKSk7XG59XG5cbmNvbnN0IHJvd1RvQ2FsYyA9IChyOiB7IGlkOiBzdHJpbmc7IHRpdGxlOiBzdHJpbmc7IHN0YXR1czogc3RyaW5nOyBjcmVhdGVkQXQ6IHN0cmluZzsgdG90YWw6IG51bWJlcjsgcXR5OiBudW1iZXI7IHBheWxvYWQ6IHN0cmluZyB9KTogQ2FsY3VsYXRpb24gPT4gKHtcbiAgLi4ucixcbiAgc3RhdHVzOiByLnN0YXR1cyBhcyBDYWxjdWxhdGlvbltcInN0YXR1c1wiXSxcbn0pO1xuXG5leHBvcnQgZnVuY3Rpb24gbGlzdEhpc3RvcnkoZGI6IERiKTogQ2FsY3VsYXRpb25bXSB7XG4gIHJldHVybiAoXG4gICAgZGJcbiAgICAgIC5wcmVwYXJlKFwiU0VMRUNUICogRlJPTSBoaXN0b3J5IE9SREVSIEJZIGNyZWF0ZWRBdCBERVNDXCIpXG4gICAgICAuYWxsKClcbiAgICAgIC5tYXAocm93VG9DYWxjKSBhcyBDYWxjdWxhdGlvbltdXG4gICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xuICBkYi5wcmVwYXJlKFxuICAgIFwiSU5TRVJUIElOVE8gaGlzdG9yeSAoaWQsIHRpdGxlLCBzdGF0dXMsIGNyZWF0ZWRBdCwgdG90YWwsIHF0eSwgcGF5bG9hZCkgVkFMVUVTIChAaWQsIEB0aXRsZSwgQHN0YXR1cywgQGNyZWF0ZWRBdCwgQHRvdGFsLCBAcXR5LCBAcGF5bG9hZClcIixcbiAgKS5ydW4oYyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XG4gIGRiLnByZXBhcmUoXG4gICAgXCJVUERBVEUgaGlzdG9yeSBTRVQgdGl0bGUgPSBAdGl0bGUsIHN0YXR1cyA9IEBzdGF0dXMsIHRvdGFsID0gQHRvdGFsLCBxdHkgPSBAcXR5LCBwYXlsb2FkID0gQHBheWxvYWQgV0hFUkUgaWQgPSBAaWRcIixcbiAgKS5ydW4oYyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZWxldGVDYWxjdWxhdGlvbihkYjogRGIsIGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgZGIucHJlcGFyZShcIkRFTEVURSBGUk9NIGhpc3RvcnkgV0hFUkUgaWQgPSA/XCIpLnJ1bihpZCk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQSwrQ0FBQUEsVUFBQUMsU0FBQTtBQUFBLE1BQUMsU0FBUyxHQUFFLEdBQUU7QUFBQyxrQkFBVSxPQUFPRCxZQUFTLFlBQVUsT0FBT0MsVUFBT0EsUUFBTyxVQUFRLEVBQUUsSUFBRSxjQUFZLE9BQU8sVUFBUSxPQUFPLE1BQUksT0FBTyxDQUFDLEdBQUUsQ0FBQyxJQUFFLFlBQVUsT0FBT0QsV0FBUUEsU0FBUSxZQUFVLEVBQUUsSUFBRSxFQUFFLFlBQVUsRUFBRTtBQUFBLElBQUMsR0FBRSxlQUFhLE9BQU8sT0FBSyxPQUFLQSxXQUFNLFdBQVU7QUFBQyxjQUFPLE1BQUk7QUFBQyxZQUFJLElBQUUsRUFBQyxJQUFHLFNBQVNFLElBQUVDLElBQUVDLElBQUU7QUFBQyxjQUFJQyxJQUFFO0FBQUUsWUFBQyxTQUFTLEdBQUUsR0FBRTtBQUFDO0FBQWEsd0JBQVUsSUFBRSxjQUFZLFFBQU9BLEtBQUUsV0FBVTtBQUFDLGtCQUFJSCxLQUFFLFdBQVU7QUFBQSxjQUFDLEdBQUVDLEtBQUUsYUFBWUMsS0FBRSxPQUFPLFdBQVNELE1BQUcsT0FBTyxPQUFPLGNBQVlBLE1BQUcsa0JBQWtCLEtBQUssT0FBTyxVQUFVLFNBQVMsR0FBRUUsS0FBRSxDQUFDLFNBQVEsU0FBUSxRQUFPLFFBQU8sT0FBTztBQUFFLHVCQUFTQyxHQUFFSixJQUFFQyxJQUFFO0FBQUMsb0JBQUlDLEtBQUVGLEdBQUVDLEVBQUM7QUFBRSxvQkFBRyxjQUFZLE9BQU9DLEdBQUUsS0FBSyxRQUFPQSxHQUFFLEtBQUtGLEVBQUM7QUFBRSxvQkFBRztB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QUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUlDLEtBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksV0FBV0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsT0FBSyxRQUFNQSxNQUFHQSxNQUFHLE9BQUtBLE1BQUcsT0FBS0MsS0FBRUQsTUFBRyxRQUFNQSxNQUFHLE9BQUssV0FBV0MsRUFBQyxJQUFFRCxNQUFHLFFBQU1BLE1BQUcsT0FBSyxTQUFTQyxFQUFDLEtBQUcsUUFBUSxJQUFJLHdEQUF1RCxFQUFDLE1BQUtELElBQUUsT0FBTUMsR0FBQyxDQUFDLEdBQUVBO0FBQUEsVUFBRTtBQUFDLGdCQUFNLElBQUUsQ0FBQyxHQUFFLFVBQVMsVUFBUyxPQUFNLE9BQU0sS0FBSSxVQUFTLFVBQVMsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxNQUFLLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLElBQUcsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxRQUFRO0FBQUUsbUJBQVMsRUFBRUQsSUFBRTtBQUFDLGtCQUFNQyxLQUFFLENBQUM7QUFBRSxZQUFBRCxHQUFFLE9BQU87QUFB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
