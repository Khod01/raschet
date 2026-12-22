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
var DEFAULT_MODEL = "deepseek-v4.1-flash";
function defaultTariffs() {
  return {
    wasteRate: 0.15,
    bendEach: 40,
    zincPerTon: 36e3,
    markupPct: 0,
    pierceEach: 10,
    gapByThickness: [
      { maxMm: 2, gapMm: 3 },
      { maxMm: 6, gapMm: 5 },
      { maxMm: 12, gapMm: 6 },
      { maxMm: Infinity, gapMm: 8 }
    ],
    cutPerMeter: 35,
    cutPriceTiers: [
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: 6, pricePerMeter: 35 },
      { maxMm: 12, pricePerMeter: 49 },
      { maxMm: Infinity, pricePerMeter: 70 }
    ],
    weldPerMeter: 800,
    weldPriceTiers: [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 800 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: Infinity, pricePerMeter: 1360 }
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
        { maxMm: 2, pricePerTon: 8e4 },
        { maxMm: 4, pricePerTon: 75e3 },
        { maxMm: 8, pricePerTon: 72e3 },
        { maxMm: Infinity, pricePerTon: 7e4 }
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

// src/core/store.ts
var KEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
function normalizeTiers(arr, key) {
  const clean = arr.filter((r, i) => {
    if (i === arr.length - 1) return true;
    const v2 = r[key];
    return v2 != null && Number.isFinite(v2);
  });
  if (!clean.length) return clean;
  const last = clean[clean.length - 1];
  const v = last[key];
  if (v !== Infinity) {
    clean[clean.length - 1] = { ...last, [key]: Infinity };
  }
  return clean;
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
    tariffs: migrateTariffs(s.tariffs, d)
  };
  full.materials = full.materials.map(
    (m) => m.priceTiers?.length ? { ...m, priceTiers: normalizeTiers(m.priceTiers, "maxMm") } : m
  );
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}
function migrateTariffs(stored, d) {
  const old = stored ?? {};
  let cutTiers = stored?.cutPriceTiers?.length ? stored.cutPriceTiers : [];
  let weldTiers = stored?.weldPriceTiers?.length ? stored.weldPriceTiers : [];
  if (!cutTiers.length && old.cutThicknessK?.length) {
    cutTiers = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter))
    }));
  }
  if (!weldTiers.length && old.weldLegK?.length) {
    weldTiers = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter))
    }));
  }
  return {
    ...d,
    ...stored,
    pierceEach: stored?.pierceEach ?? d.pierceEach,
    gapByThickness: normalizeTiers(
      stored?.gapByThickness?.length ? stored.gapByThickness : d.gapByThickness,
      "maxMm"
    ),
    cutPriceTiers: normalizeTiers(cutTiers, "maxMm"),
    weldPriceTiers: normalizeTiers(weldTiers, "legMm"),
    cutThicknessK: void 0,
    weldLegK: void 0
  };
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
  db = import_node_path2.default.join(import_electron.app.getPath("userData"), "raschet.json");
  createSchema(db);
  return db;
}
function registerIpc() {
  import_electron.ipcMain.handle("settings:get", () => getSettings(openDb(), { maskKey: true }));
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
  import_electron.ipcMain.handle("ai:models", async () => {
    const key = getSettings(openDb()).apiKey;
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
        images: payload.images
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
    const safe = payload.suggestedName.replace(/[\\/:*?"<>|]/g, " ").trim() || "\u0420\u0430\u0441\u0447\u0451\u0442.pdf";
    const { canceled, filePath } = await import_electron.dialog.showSaveDialog(win, {
      defaultPath: import_node_path2.default.join(import_electron.app.getPath("documents"), `${safe}.pdf`),
      filters: [{ name: "PDF", extensions: ["pdf"] }]
    });
    if (canceled || !filePath) return { path: null };
    const pdfWin = new import_electron.BrowserWindow({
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
  win = new import_electron.BrowserWindow({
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIiFmdW5jdGlvbihlLGEpe1wib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzJiZcIm9iamVjdFwiPT10eXBlb2YgbW9kdWxlP21vZHVsZS5leHBvcnRzPWEoKTpcImZ1bmN0aW9uXCI9PXR5cGVvZiBkZWZpbmUmJmRlZmluZS5hbWQ/ZGVmaW5lKFtdLGEpOlwib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzP2V4cG9ydHMuRHhmUGFyc2VyPWEoKTplLkR4ZlBhcnNlcj1hKCl9KFwidW5kZWZpbmVkXCIhPXR5cGVvZiBzZWxmP3NlbGY6dGhpcywoZnVuY3Rpb24oKXtyZXR1cm4oKCk9Pnt2YXIgZT17NDM6ZnVuY3Rpb24oZSxhLHQpe3ZhciByLG47IWZ1bmN0aW9uKHMsbyl7XCJ1c2Ugc3RyaWN0XCI7dm9pZCAwPT09KG49XCJmdW5jdGlvblwiPT10eXBlb2Yocj1mdW5jdGlvbigpe3ZhciBlPWZ1bmN0aW9uKCl7fSxhPVwidW5kZWZpbmVkXCIsdD10eXBlb2Ygd2luZG93IT09YSYmdHlwZW9mIHdpbmRvdy5uYXZpZ2F0b3IhPT1hJiYvVHJpZGVudFxcL3xNU0lFIC8udGVzdCh3aW5kb3cubmF2aWdhdG9yLnVzZXJBZ2VudCkscj1bXCJ0cmFjZVwiLFwiZGVidWdcIixcImluZm9cIixcIndhcm5cIixcImVycm9yXCJdO2Z1bmN0aW9uIG4oZSxhKXt2YXIgdD1lW2FdO2lmKFwiZnVuY3Rpb25cIj09dHlwZW9mIHQuYmluZClyZXR1cm4gdC5iaW5kKGUpO3RyeXtyZXR1cm4gRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQuY2FsbCh0LGUpfWNhdGNoKGEpe3JldHVybiBmdW5jdGlvbigpe3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkodCxbZSxhcmd1bWVudHNdKX19fWZ1bmN0aW9uIHMoKXtjb25zb2xlLmxvZyYmKGNvbnNvbGUubG9nLmFwcGx5P2NvbnNvbGUubG9nLmFwcGx5KGNvbnNvbGUsYXJndW1lbnRzKTpGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkoY29uc29sZS5sb2csW2NvbnNvbGUsYXJndW1lbnRzXSkpLGNvbnNvbGUudHJhY2UmJmNvbnNvbGUudHJhY2UoKX1mdW5jdGlvbiBvKHIpe3JldHVyblwiZGVidWdcIj09PXImJihyPVwibG9nXCIpLHR5cGVvZiBjb25zb2xlIT09YSYmKFwidHJhY2VcIj09PXImJnQ/czp2b2lkIDAhPT1jb25zb2xlW3JdP24oY29uc29sZSxyKTp2b2lkIDAhPT1jb25zb2xlLmxvZz9uKGNvbnNvbGUsXCJsb2dcIik6ZSl9ZnVuY3Rpb24gYyhhLHQpe2Zvcih2YXIgbj0wO248ci5sZW5ndGg7bisrKXt2YXIgcz1yW25dO3RoaXNbc109bjxhP2U6dGhpcy5tZXRob2RGYWN0b3J5KHMsYSx0KX10aGlzLmxvZz10aGlzLmRlYnVnfWZ1bmN0aW9uIGwoZSx0LHIpe3JldHVybiBmdW5jdGlvbigpe3R5cGVvZiBjb25zb2xlIT09YSYmKGMuY2FsbCh0aGlzLHQsciksdGhpc1tlXS5hcHBseSh0aGlzLGFyZ3VtZW50cykpfX1mdW5jdGlvbiBpKGUsYSx0KXtyZXR1cm4gbyhlKXx8bC5hcHBseSh0aGlzLGFyZ3VtZW50cyl9ZnVuY3Rpb24gdShlLHQsbil7dmFyIHMsbz10aGlzLGw9XCJsb2dsZXZlbFwiO2Z1bmN0aW9uIHUoKXt2YXIgZTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e2U9d2luZG93LmxvY2FsU3RvcmFnZVtsXX1jYXRjaChlKXt9aWYodHlwZW9mIGU9PT1hKXRyeXt2YXIgdD13aW5kb3cuZG9jdW1lbnQuY29va2llLHI9dC5pbmRleE9mKGVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIik7LTEhPT1yJiYoZT0vXihbXjtdKykvLmV4ZWModC5zbGljZShyKSlbMV0pfWNhdGNoKGUpe31yZXR1cm4gdm9pZCAwPT09by5sZXZlbHNbZV0mJihlPXZvaWQgMCksZX19XCJzdHJpbmdcIj09dHlwZW9mIGU/bCs9XCI6XCIrZTpcInN5bWJvbFwiPT10eXBlb2YgZSYmKGw9dm9pZCAwKSxvLm5hbWU9ZSxvLmxldmVscz17VFJBQ0U6MCxERUJVRzoxLElORk86MixXQVJOOjMsRVJST1I6NCxTSUxFTlQ6NX0sby5tZXRob2RGYWN0b3J5PW58fGksby5nZXRMZXZlbD1mdW5jdGlvbigpe3JldHVybiBzfSxvLnNldExldmVsPWZ1bmN0aW9uKHQsbil7aWYoXCJzdHJpbmdcIj09dHlwZW9mIHQmJnZvaWQgMCE9PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0mJih0PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0pLCEoXCJudW1iZXJcIj09dHlwZW9mIHQmJnQ+PTAmJnQ8PW8ubGV2ZWxzLlNJTEVOVCkpdGhyb3dcImxvZy5zZXRMZXZlbCgpIGNhbGxlZCB3aXRoIGludmFsaWQgbGV2ZWw6IFwiK3Q7aWYocz10LCExIT09biYmZnVuY3Rpb24oZSl7dmFyIHQ9KHJbZV18fFwic2lsZW50XCIpLnRvVXBwZXJDYXNlKCk7aWYodHlwZW9mIHdpbmRvdyE9PWEmJmwpe3RyeXtyZXR1cm4gdm9pZCh3aW5kb3cubG9jYWxTdG9yYWdlW2xdPXQpfWNhdGNoKGUpe310cnl7d2luZG93LmRvY3VtZW50LmNvb2tpZT1lbmNvZGVVUklDb21wb25lbnQobCkrXCI9XCIrdCtcIjtcIn1jYXRjaChlKXt9fX0odCksYy5jYWxsKG8sdCxlKSx0eXBlb2YgY29uc29sZT09PWEmJnQ8by5sZXZlbHMuU0lMRU5UKXJldHVyblwiTm8gY29uc29sZSBhdmFpbGFibGUgZm9yIGxvZ2dpbmdcIn0sby5zZXREZWZhdWx0TGV2ZWw9ZnVuY3Rpb24oZSl7dSgpfHxvLnNldExldmVsKGUsITEpfSxvLmVuYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlRSQUNFLGUpfSxvLmRpc2FibGVBbGw9ZnVuY3Rpb24oZSl7by5zZXRMZXZlbChvLmxldmVscy5TSUxFTlQsZSl9O3ZhciBkPXUoKTtudWxsPT1kJiYoZD1udWxsPT10P1wiV0FSTlwiOnQpLG8uc2V0TGV2ZWwoZCwhMSl9dmFyIGQ9bmV3IHUsdj17fTtkLmdldExvZ2dlcj1mdW5jdGlvbihlKXtpZihcInN5bWJvbFwiIT10eXBlb2YgZSYmXCJzdHJpbmdcIiE9dHlwZW9mIGV8fFwiXCI9PT1lKXRocm93IG5ldyBUeXBlRXJyb3IoXCJZb3UgbXVzdCBzdXBwbHkgYSBuYW1lIHdoZW4gY3JlYXRpbmcgYSBsb2dnZXIuXCIpO3ZhciBhPXZbZV07cmV0dXJuIGF8fChhPXZbZV09bmV3IHUoZSxkLmdldExldmVsKCksZC5tZXRob2RGYWN0b3J5KSksYX07dmFyIGI9dHlwZW9mIHdpbmRvdyE9PWE/d2luZG93LmxvZzp2b2lkIDA7cmV0dXJuIGQubm9Db25mbGljdD1mdW5jdGlvbigpe3JldHVybiB0eXBlb2Ygd2luZG93IT09YSYmd2luZG93LmxvZz09PWQmJih3aW5kb3cubG9nPWIpLGR9LGQuZ2V0TG9nZ2Vycz1mdW5jdGlvbigpe3JldHVybiB2fSxkLmRlZmF1bHQ9ZCxkfSk/ci5jYWxsKGEsdCxhLGUpOnIpfHwoZS5leHBvcnRzPW4pfSgpfX0sYT17fTtmdW5jdGlvbiB0KHIpe3ZhciBuPWFbcl07aWYodm9pZCAwIT09bilyZXR1cm4gbi5leHBvcnRzO3ZhciBzPWFbcl09e2V4cG9ydHM6e319O3JldHVybiBlW3JdLmNhbGwocy5leHBvcnRzLHMscy5leHBvcnRzLHQpLHMuZXhwb3J0c310Lm49ZT0+e3ZhciBhPWUmJmUuX19lc01vZHVsZT8oKT0+ZS5kZWZhdWx0OigpPT5lO3JldHVybiB0LmQoYSx7YX0pLGF9LHQuZD0oZSxhKT0+e2Zvcih2YXIgciBpbiBhKXQubyhhLHIpJiYhdC5vKGUscikmJk9iamVjdC5kZWZpbmVQcm9wZXJ0eShlLHIse2VudW1lcmFibGU6ITAsZ2V0OmFbcl19KX0sdC5vPShlLGEpPT5PYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoZSxhKTt2YXIgcj17fTtyZXR1cm4oKCk9PntcInVzZSBzdHJpY3RcIjt0LmQocix7RHhmUGFyc2VyOigpPT5UfSk7Y2xhc3MgZXtjb25zdHJ1Y3RvcihlKXt0aGlzLl9wb2ludGVyPTAsdGhpcy5fZW9mPSExLHRoaXMuX2RhdGE9ZX1uZXh0KCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIHRoaXMuX3BvaW50ZXIrKyxlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0udHJpbSgpKSx0aGlzLl9wb2ludGVyKyssMD09PWUuY29kZSYmXCJFT0ZcIj09PWUudmFsdWUmJih0aGlzLl9lb2Y9ITApLHRoaXMubGFzdFJlYWRHcm91cD1lLGV9cGVlaygpe2lmKCF0aGlzLmhhc05leHQoKSl0aHJvdyB0aGlzLl9lb2Y/bmV3IEVycm9yKFwiQ2Fubm90IGNhbGwgJ25leHQnIGFmdGVyIEVPRiBncm91cCBoYXMgYmVlbiByZWFkXCIpOm5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIGlucHV0OiBFT0YgZ3JvdXAgbm90IHJlYWQgYmVmb3JlIGVuZCBvZiBmaWxlLiBFbmRlZCBvbiBjb2RlIFwiK3RoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pO2NvbnN0IGU9e2NvZGU6cGFyc2VJbnQodGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSl9O3JldHVybiBlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcisxXS50cmltKCkpLGV9cmV3aW5kKGU9MSl7dGhpcy5fcG9pbnRlcj10aGlzLl9wb2ludGVyLTIqZX1oYXNOZXh0KCl7cmV0dXJuISh0aGlzLl9lb2Z8fHRoaXMuX3BvaW50ZXI+dGhpcy5fZGF0YS5sZW5ndGgtMil9aXNFT0YoKXtyZXR1cm4gdGhpcy5fZW9mfX1mdW5jdGlvbiBhKGUsYSl7cmV0dXJuIGU8PTk/YTplPj0xMCYmZTw9NTk/cGFyc2VGbG9hdChhKTplPj02MCYmZTw9OTk/cGFyc2VJbnQoYSk6ZT49MTAwJiZlPD0xMDk/YTplPj0xMTAmJmU8PTE0OT9wYXJzZUZsb2F0KGEpOmU+PTE2MCYmZTw9MTc5P3BhcnNlSW50KGEpOmU+PTIxMCYmZTw9MjM5P3BhcnNlRmxvYXQoYSk6ZT49MjcwJiZlPD0yODk/cGFyc2VJbnQoYSk6ZT49MjkwJiZlPD0yOTk/ZnVuY3Rpb24oZSl7aWYoXCIwXCI9PT1lKXJldHVybiExO2lmKFwiMVwiPT09ZSlyZXR1cm4hMDt0aHJvdyBUeXBlRXJyb3IoXCJTdHJpbmcgJ1wiK2UrXCInIGNhbm5vdCBiZSBjYXN0IHRvIEJvb2xlYW4gdHlwZVwiKX0oYSk6ZT49MzAwJiZlPD0zNjk/YTplPj0zNzAmJmU8PTM4OT9wYXJzZUludChhKTplPj0zOTAmJmU8PTM5OT9hOmU+PTQwMCYmZTw9NDA5P3BhcnNlSW50KGEpOmU+PTQxMCYmZTw9NDE5P2E6ZT49NDIwJiZlPD00Mjk/cGFyc2VJbnQoYSk6ZT49NDMwJiZlPD00Mzk/YTplPj00NDAmJmU8PTQ1OT9wYXJzZUludChhKTplPj00NjAmJmU8PTQ2OT9wYXJzZUZsb2F0KGEpOmU+PTQ3MCYmZTw9NDgxfHw5OTk9PT1lfHxlPj0xZTMmJmU8PTEwMDk/YTplPj0xMDEwJiZlPD0xMDU5P3BhcnNlRmxvYXQoYSk6ZT49MTA2MCYmZTw9MTA3MT9wYXJzZUludChhKTooY29uc29sZS5sb2coXCJXQVJOSU5HOiBHcm91cCBjb2RlIGRvZXMgbm90IGhhdmUgYSBkZWZpbmVkIHR5cGU6ICVqXCIse2NvZGU6ZSx2YWx1ZTphfSksYSl9Y29uc3Qgbj1bMCwxNjcxMTY4MCwxNjc3Njk2MCw2NTI4MCw2NTUzNSwyNTUsMTY3MTE5MzUsMTY3NzcyMTUsODQyMTUwNCwxMjYzMjI1NiwxNjcxMTY4MCwxNjc0NDMxOSwxMzM2OTM0NCwxMzM5NTU1OCwxMDAyNzAwOCwxMDA0NjU0MCw4MzIzMDcyLDgzMzkyNjMsNDk4MDczNiw0OTkwNTAyLDE2NzI3ODA4LDE2NzUyNTExLDEzMzgyNDAwLDEzNDAxOTU4LDEwMDM2NzM2LDEwMDUxNDA0LDgzMzEwMDgsODM0MzM1OSw0OTg1NjAwLDQ5OTI4MDYsMTY3NDQxOTIsMTY3NjA3MDMsMTMzOTU0NTYsMTM0MDg2MTQsMTAwNDY0NjQsMTAwNTYyNjgsODMzOTIwMCw4MzQ3NDU1LDQ5OTA0NjQsNDk5NTM2NiwxNjc2MDU3NiwxNjc2ODg5NSwxMzQwODUxMiwxMzQxNTAxNCwxMDA1NjE5MiwxMDA2MTEzMiw4MzQ3MzkyLDgzNTE1NTEsNDk5NTMyOCw0OTk3NjcwLDE2Nzc2OTYwLDE2Nzc3MDg3LDEzNDIxNTY4LDEzNDIxNjcwLDEwMDAwMzg0LDEwMDAwNDYwLDgzNTU1ODQsODM1NTY0Nyw1MDAwMTkyLDUwMDAyMzAsMTI1ODI2NTYsMTQ2Nzk5MzUsMTAwNzkyMzIsMTE3MTc3MzQsNzUxMDAxNiw4NzU1Mjc2LDYyNTg0MzIsNzMwNzA3MSwzNzU1MDA4LDQzNDQ4NzAsODM4ODM1MiwxMjU4Mjc4Myw2NzM2ODk2LDEwMDc5MzM0LDUwMTk2NDgsNzUxMDA5Miw0MTYxMjgwLDYyNTg0OTUsMjUwOTgyNCwzNzU1MDQ2LDQxOTQwNDgsMTA0ODU2MzEsMzM5NDU2MCw4Mzc1Mzk4LDI1MjkyODAsNjI2NDkwOCwyMDY0MTI4LDUyMDk5MTksMTI2NDY0MCwzMDk5Njg2LDY1MjgwLDgzODg0NzksNTIyMjQsNjczNjk5OCwzODkxMiw1MDE5NzI0LDMyNTEyLDQxNjEzNDMsMTk0NTYsMjUwOTg2Miw2NTM0Myw4Mzg4NTExLDUyMjc1LDY3MzcwMjMsMzg5NTAsNTAxOTc0MywzMjU0Myw0MTYxMzU5LDE5NDc1LDI1MDk4NzEsNjU0MDcsODM4ODU0Myw1MjMyNiw2NzM3MDQ5LDM4OTg4LDUwMTk3NjIsMzI1NzUsNDE2MTM3NSwxOTQ5NCwyNTA5ODgxLDY1NDcxLDgzODg1NzUsNTIzNzcsNjczNzA3NCwzOTAyNiw1MDE5NzgxLDMyNjA3LDQxNjEzOTEsMTk1MTMsMjUwOTg5MCw2NTUzNSw4Mzg4NjA3LDUyNDI4LDY3MzcxMDAsMzkwNjQsNTAxOTgwMCwzMjYzOSw0MTYxNDA3LDE5NTMyLDI1MDk5MDAsNDkxNTEsODM4MDQxNSwzOTM3Miw2NzMwNDQ0LDI5MzM2LDUwMTQ5MzYsMjQ0NDcsNDE1NzMxMSwxNDY2OCwyNTA3MzQwLDMyNzY3LDgzNzIyMjMsMjYzMTYsNjcyNDA0NCwxOTYwOCw1MDEwMDcyLDE2MjU1LDQxNTMyMTUsOTgwNCwyNTA1MDM2LDE2MzgzLDgzNjQwMzEsMTMyNjAsNjcxNzM4OCw5ODgwLDUwMDUyMDgsODA2Myw0MTQ5MTE5LDQ5NDAsMjUwMjQ3NiwyNTUsODM1NTgzOSwyMDQsNjcxMDk4OCwxNTIsNTAwMDM0NCwxMjcsNDE0NTAyMyw3NiwyNTAwMTcyLDQxMjkwMjMsMTA0NTI5OTEsMzM0MjU0MCw4MzQ5Mzg4LDI0OTA1MjAsNjI0NTUyOCwyMDMxNzQzLDUxOTM1OTksMTI0NTI2MCwzMDg5OTk2LDgzMjMzMjcsMTI1NTAxNDMsNjY4NDg3NiwxMDA1MzMyNCw0OTgwODg4LDc0OTA3MTIsNDEyODg5NSw2MjQyMTc1LDI0OTA0NDQsMzc0NTM1NiwxMjUxNzYzMSwxNDY0NzI5NSwxMDAyNzIxMiwxMTY5MTcyNCw3NDcxMjU2LDg3MzU4OTYsNjIyNjA0Nyw3MjkwNzUxLDM3MzU2MjgsNDMzNTE4MCwxNjcxMTkzNSwxNjc0NDQ0NywxMzM2OTU0OCwxMzM5NTY2MCw5OTYxNjI0LDk5ODEwODAsODMyMzE5OSw4MzM5MzI3LDQ5ODA4MTIsNDk5MDU0MCwxNjcxMTg3MSwxNjc0NDQxNSwxMzM2OTQ5NywxMzM5NTYzNCw5OTYxNTg2LDk5ODEwNjEsODMyMzE2Nyw4MzM5MzExLDQ5ODA3OTMsNDk5MDUzMCwxNjcxMTgwNywxNjc0NDM4MywxMzM2OTQ0NiwxMzM5NTYwOSw5OTYxNTQ4LDk5ODEwNDIsODMyMzEzNSw4MzM5Mjk1LDQ5ODA3NzQsNDk5MDUyMSwxNjcxMTc0MywxNjc0NDM1MSwxMzM2OTM5NSwxMzM5NTU4Myw5OTYxNTEwLDk5ODEwMjMsODMyMzEwMyw4MzM5Mjc5LDQ5ODA3NTUsNDk5MDUxMSwzMzU1NDQzLDU5ODcxNjMsODY4NDY3NiwxMTM4MjE4OSwxNDA3OTcwMiwxNjc3NzIxNV07ZnVuY3Rpb24gcyhlKXtjb25zdCBhPXt9O2UucmV3aW5kKCk7bGV0IHQ9ZS5uZXh0KCkscj10LmNvZGU7aWYoYS54PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXIpdGhyb3cgbmV3IEVycm9yKFwiRXhwZWN0ZWQgY29kZSBmb3IgcG9pbnQgdmFsdWUgdG8gYmUgXCIrcitcIiBidXQgZ290IFwiK3QuY29kZStcIi5cIik7cmV0dXJuIGEueT10LnZhbHVlLHIrPTEwLHQ9ZS5uZXh0KCksdC5jb2RlIT1yPyhlLnJld2luZCgpLGEpOihhLno9dC52YWx1ZSxhKX1mdW5jdGlvbiBvKGUsYSx0KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDA6ZS50eXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA1OmUuaGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2OmUubGluZVR5cGU9YS52YWx1ZTticmVhaztjYXNlIDg6ZS5sYXllcj1hLnZhbHVlO2JyZWFrO2Nhc2UgNDg6ZS5saW5lVHlwZVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2MDplLnZpc2libGU9MD09PWEudmFsdWU7YnJlYWs7Y2FzZSA2MjplLmNvbG9ySW5kZXg9YS52YWx1ZSxlLmNvbG9yPShyPU1hdGguYWJzKGEudmFsdWUpLG5bcl0pO2JyZWFrO2Nhc2UgNjc6ZS5pblBhcGVyU3BhY2U9MCE9PWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAxMDE6Zm9yKDswIT1hLmNvZGU7KWE9dC5uZXh0KCk7dC5yZXdpbmQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNDc6ZS5tYXRlcmlhbE9iamVjdEhhbmRsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzcwOmUubGluZXdlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDIwOmUuY29sb3I9YS52YWx1ZTticmVhaztjYXNlIDFlMzplLmV4dGVuZGVkRGF0YT1lLmV4dGVuZGVkRGF0YXx8e30sZS5leHRlbmRlZERhdGEuY3VzdG9tU3RyaW5ncz1lLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzfHxbXSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDAxOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5hcHBsaWNhdGlvbk5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiExfXZhciByO3JldHVybiEwfWNsYXNzIGN7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCIzREZBQ0VcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz1sKGUsYSksYT1lLmxhc3RSZWFkR3JvdXA7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiBsKGUsYSl7dmFyIHQ9W10scj0hMSxuPSExO2ZvcihsZXQgbz0wO288PTQ7bysrKXtmb3IodmFyIHM9e307IWUuaXNFT0YoKSYmMCE9PWEuY29kZSYmIW47KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMTE6Y2FzZSAxMjpjYXNlIDEzOmlmKHIpe249ITA7Y29udGludWV9cy54PWEudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmNhc2UgMjE6Y2FzZSAyMjpjYXNlIDIzOnMueT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzA6Y2FzZSAzMTpjYXNlIDMyOmNhc2UgMzM6cy56PWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gdH1hPWUubmV4dCgpfXQucHVzaChzKSxyPSExLG49ITF9cmV0dXJuIGUucmV3aW5kKCksdH1jbGFzcyBpe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQVJDXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0LmVuZEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWUsdC5hbmdsZUxlbmd0aD10LmVuZEFuZ2xlLXQuc3RhcnRBbmdsZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHV7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBVFRERUZcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsc2NhbGU6MSx0ZXh0U3R5bGU6XCJTVEFOREFSRFwifTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0LnRhZz1hLnZhbHVlO2JyZWFrO2Nhc2UgMzp0LnByb21wdD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzp0LnRleHRTdHlsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0Lm9ibGlxdWVBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5pbnZpc2libGU9ISEoMSZhLnZhbHVlKSx0LmNvbnN0YW50PSEhKDImYS52YWx1ZSksdC52ZXJpZmljYXRpb25SZXF1aXJlZD0hISg0JmEudmFsdWUpLHQucHJlc2V0PSEhKDgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTp0LmJhY2t3YXJkcz0hISgyJmEudmFsdWUpLHQubWlycm9yZWQ9ISEoNCZhLnZhbHVlKTticmVhaztjYXNlIDcyOnQuaG9yaXpvbnRhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDczOnQuZmllbGRMZW5ndGg9YS52YWx1ZTticmVhaztjYXNlIDc0OnQudmVydGljYWxKdXN0aWZpY2F0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBke2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQ0lSQ0xFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTpjb25zdCByPU1hdGguUEkvMTgwKmEudmFsdWU7cjx0LnN0YXJ0QW5nbGU/dC5hbmdsZUxlbmd0aD1yKzIqTWF0aC5QSS10LnN0YXJ0QW5nbGU6dC5hbmdsZUxlbmd0aD1yLXQuc3RhcnRBbmdsZSx0LmVuZEFuZ2xlPXI7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB2e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRElNRU5TSU9OXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDI6dC5ibG9jaz1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5hbmNob3JQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5taWRkbGVPZlRleHQ9cyhlKTticmVhaztjYXNlIDEyOnQuaW5zZXJ0aW9uUG9pbnQ9cyhlKTticmVhaztjYXNlIDEzOnQubGluZWFyT3JBbmd1bGFyUG9pbnQxPXMoZSk7YnJlYWs7Y2FzZSAxNDp0LmxpbmVhck9yQW5ndWxhclBvaW50Mj1zKGUpO2JyZWFrO2Nhc2UgMTU6dC5kaWFtZXRlck9yUmFkaXVzUG9pbnQ9cyhlKTticmVhaztjYXNlIDE2OnQuYXJjUG9pbnQ9cyhlKTticmVhaztjYXNlIDcwOnQuZGltZW5zaW9uVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDQyOnQuYWN0dWFsTWVhc3VyZW1lbnQ9YS52YWx1ZTticmVhaztjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LmFuZ2xlPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBie2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRUxMSVBTRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNlbnRlcj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5tYWpvckF4aXNFbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5heGlzUmF0aW89YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc3RhcnRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5lbmRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJJTlNFUlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LnlTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDM6dC56U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDcwOnQuY29sdW1uQ291bnQ9YS52YWx1ZTticmVhaztjYXNlIDcxOnQucm93Q291bnQ9YS52YWx1ZTticmVhaztjYXNlIDQ0OnQuY29sdW1uU3BhY2luZz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDU6dC5yb3dTcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQudmVydGljZXMudW5zaGlmdChzKGUpKTticmVhaztjYXNlIDExOnQudmVydGljZXMucHVzaChzKGUpKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3Mga3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxXUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07bGV0IHI9MDtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzODp0LmVsZXZhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMzk6dC5kZXB0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgOTA6cj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz14KHIsZSk7YnJlYWs7Y2FzZSA0MzowIT09YS52YWx1ZSYmKHQud2lkdGg9YS52YWx1ZSk7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiB4KGUsYSl7aWYoIWV8fGU8PTApdGhyb3cgRXJyb3IoXCJuIG11c3QgYmUgZ3JlYXRlciB0aGFuIDAgdmVydGljaWVzXCIpO2NvbnN0IHQ9W107bGV0IHI9ITEsbj0hMSxzPWEubGFzdFJlYWRHcm91cDtmb3IobGV0IG89MDtvPGU7bysrKXtjb25zdCBlPXt9O2Zvcig7IWEuaXNFT0YoKSYmMCE9PXMuY29kZSYmIW47KXtzd2l0Y2gocy5jb2RlKXtjYXNlIDEwOmlmKHIpe249ITA7Y29udGludWV9ZS54PXMudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmUueT1zLnZhbHVlO2JyZWFrO2Nhc2UgMzA6ZS56PXMudmFsdWU7YnJlYWs7Y2FzZSA0MDplLnN0YXJ0V2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQxOmUuZW5kV2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQyOjAhPXMudmFsdWUmJihlLmJ1bGdlPXMudmFsdWUpO2JyZWFrO2RlZmF1bHQ6cmV0dXJuIGEucmV3aW5kKCksciYmdC5wdXNoKGUpLGEucmV3aW5kKCksdH1zPWEubmV4dCgpfXQucHVzaChlKSxyPSExLG49ITF9cmV0dXJuIGEucmV3aW5kKCksdH1jbGFzcyBoe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTVRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMzpjYXNlIDE6dC50ZXh0P3QudGV4dCs9YS52YWx1ZTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDExOnQuZGlyZWN0aW9uVmVjdG9yPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmhlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC53aWR0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuZHJhd2luZ0RpcmVjdGlvbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgeXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPSU5UXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztjYXNlIDEwMDpicmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGd7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJWRVJURVhcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQueD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjA6dC55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDp0Lno9YS52YWx1ZTticmVhaztjYXNlIDQwOmNhc2UgNDE6YnJlYWs7Y2FzZSA0MjowIT1hLnZhbHVlJiYodC5idWxnZT1hLnZhbHVlKTticmVhaztjYXNlIDcwOnQuY3VydmVGaXR0aW5nVmVydGV4PTAhPSgxJmEudmFsdWUpLHQuY3VydmVGaXRUYW5nZW50PTAhPSgyJmEudmFsdWUpLHQuc3BsaW5lVmVydGV4PTAhPSg4JmEudmFsdWUpLHQuc3BsaW5lQ29udHJvbFBvaW50PTAhPSgxNiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lVmVydGV4PTAhPSgzMiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5wb2x5ZmFjZU1lc2hWZXJ0ZXg9MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDUwOmJyZWFrO2Nhc2UgNzE6dC5mYWNlQT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5mYWNlQj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5mYWNlQz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC5mYWNlRD1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPTFlMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXt2YXIgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDpjYXNlIDIwOmNhc2UgMzA6YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDcwOnQuc2hhcGU9MCE9KDEmYS52YWx1ZSksdC5pbmNsdWRlc0N1cnZlRml0VmVydGljZXM9MCE9KDImYS52YWx1ZSksdC5pbmNsdWRlc1NwbGluZUZpdFZlcnRpY2VzPTAhPSg0JmEudmFsdWUpLHQuaXMzZFBvbHlsaW5lPTAhPSg4JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoPTAhPSgxNiZhLnZhbHVlKSx0LmlzM2RQb2x5Z29uTWVzaENsb3NlZD0wIT0oMzImYS52YWx1ZSksdC5pc1BvbHlmYWNlTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5oYXNDb250aW51b3VzTGluZXR5cGVQYXR0ZXJuPTAhPSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTpjYXNlIDcyOmNhc2UgNzM6Y2FzZSA3NDpjYXNlIDc1OmJyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0LnZlcnRpY2VzPWZ1bmN0aW9uKGUsYSl7Y29uc3QgdD1uZXcgZyxyPVtdO2Zvcig7IWUuaXNFT0YoKTspaWYoMD09PWEuY29kZSlpZihcIlZFUlRFWFwiPT09YS52YWx1ZSlyLnB1c2godC5wYXJzZUVudGl0eShlLGEpKSxhPWUubGFzdFJlYWRHcm91cDtlbHNlIGlmKFwiU0VRRU5EXCI9PT1hLnZhbHVlKXt3KGUsYSk7YnJlYWt9cmV0dXJuIHJ9KGUsYSksdH19ZnVuY3Rpb24gdyhlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9YS5jb2RlOylvKHQsYSxlKSxhPWUubmV4dCgpO3JldHVybiB0fWNsYXNzIG17Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJTT0xJRFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHBvaW50czpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb2ludHNbMF09cyhlKTticmVhaztjYXNlIDExOnQucG9pbnRzWzFdPXMoZSk7YnJlYWs7Y2FzZSAxMjp0LnBvaW50c1syXT1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5wb2ludHNbM109cyhlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNQTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNvbnRyb2xQb2ludHN8fCh0LmNvbnRyb2xQb2ludHM9W10pLHQuY29udHJvbFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC5maXRQb2ludHN8fCh0LmZpdFBvaW50cz1bXSksdC5maXRQb2ludHMucHVzaChzKGUpKTticmVhaztjYXNlIDEyOnQuc3RhcnRUYW5nZW50PXMoZSk7YnJlYWs7Y2FzZSAxMzp0LmVuZFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDQwOnQua25vdFZhbHVlc3x8KHQua25vdFZhbHVlcz1bXSksdC5rbm90VmFsdWVzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MDowIT0oMSZhLnZhbHVlKSYmKHQuY2xvc2VkPSEwKSwwIT0oMiZhLnZhbHVlKSYmKHQucGVyaW9kaWM9ITApLDAhPSg0JmEudmFsdWUpJiYodC5yYXRpb25hbD0hMCksMCE9KDgmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCksMCE9KDE2JmEudmFsdWUpJiYodC5wbGFuYXI9ITAsdC5saW5lYXI9ITApO2JyZWFrO2Nhc2UgNzE6dC5kZWdyZWVPZlNwbGluZUN1cnZlPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0Lm51bWJlck9mS25vdHM9YS52YWx1ZTticmVhaztjYXNlIDczOnQubnVtYmVyT2ZDb250cm9sUG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0Lm51bWJlck9mRml0UG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5ub3JtYWxWZWN0b3I9cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIFB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJURVhUXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuc3RhcnRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5lbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnhTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuaGFsaWduPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LnZhbGlnbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19dmFyIE49dCg0MyksTz10Lm4oTik7TygpLnNldExldmVsKFwiZXJyb3JcIik7Y2xhc3MgVHtjb25zdHJ1Y3Rvcigpe3ZhciBlO3RoaXMuX2VudGl0eUhhbmRsZXJzPXt9LChlPXRoaXMpLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihjKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihpKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih1KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihkKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih2KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihiKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihwKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihmKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihrKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihoKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih5KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihFKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihtKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihGKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihQKX1wYXJzZShlKXtyZXR1cm5cInN0cmluZ1wiPT10eXBlb2YgZT90aGlzLl9wYXJzZShlKTooY29uc29sZS5lcnJvcihcIkNhbm5vdCByZWFkIGR4ZiBzb3VyY2Ugb2YgdHlwZSBgXCIrdHlwZW9mIGUpLG51bGwpfXJlZ2lzdGVyRW50aXR5SGFuZGxlcihlKXtjb25zdCBhPW5ldyBlO3RoaXMuX2VudGl0eUhhbmRsZXJzW2EuRm9yRW50aXR5TmFtZV09YX1wYXJzZVN5bmMoZSl7cmV0dXJuIHRoaXMucGFyc2UoZSl9cGFyc2VTdHJlYW0oZSl7bGV0IGE9XCJcIjtjb25zdCB0PXRoaXM7cmV0dXJuIG5ldyBQcm9taXNlKCgocixuKT0+e2Uub24oXCJkYXRhXCIsKGU9PnthKz1lfSkpLGUub24oXCJlbmRcIiwoKCk9Pnt0cnl7cih0Ll9wYXJzZShhKSl9Y2F0Y2goZSl7bihlKX19KSksZS5vbihcImVycm9yXCIsKGU9PntuKGUpfSkpfSkpfV9wYXJzZShhKXtjb25zdCB0PXt9O2xldCByPTA7Y29uc3Qgcz1hLnNwbGl0KC9cXHJcXG58XFxyfFxcbi9nKSxvPW5ldyBlKHMpO2lmKCFvLmhhc05leHQoKSl0aHJvdyBFcnJvcihcIkVtcHR5IGZpbGVcIik7Y29uc3QgYz10aGlzO2xldCBsO2Z1bmN0aW9uIGkoKXtsZXQgZT1udWxsLGE9bnVsbDtjb25zdCB0PXt9O2ZvcihsPW8ubmV4dCgpOzspe2lmKEwobCwwLFwiRU5EU0VDXCIpKXtlJiYodFtlXT1hKTticmVha305PT09bC5jb2RlPyhlJiYodFtlXT1hKSxlPWwudmFsdWUpOjEwPT09bC5jb2RlP2E9e3g6bC52YWx1ZX06MjA9PT1sLmNvZGU/YS55PWwudmFsdWU6MzA9PT1sLmNvZGU/YS56PWwudmFsdWU6YT1sLnZhbHVlLGw9by5uZXh0KCl9cmV0dXJuIGw9by5uZXh0KCksdH1mdW5jdGlvbiB1KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylpZihMKGwsMCxcIkJMT0NLXCIpKXtPKCkuZGVidWcoXCJibG9jayB7XCIpO2NvbnN0IGE9ZCgpO08oKS5kZWJ1ZyhcIn1cIiksaChhKSxhLm5hbWU/ZVthLm5hbWVdPWE6TygpLmVycm9yKCdibG9jayB3aXRoIGhhbmRsZSBcIicrYS5oYW5kbGUrJ1wiIGlzIG1pc3NpbmcgYSBuYW1lLicpfWVsc2UgUyhsKSxsPW8ubmV4dCgpO3JldHVybiBlfWZ1bmN0aW9uIGQoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlOyl7c3dpdGNoKGwuY29kZSl7Y2FzZSAxOmUueHJlZlBhdGg9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjplLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzplLm5hbWUyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDU6ZS5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgODplLmxheWVyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmUucG9zaXRpb249eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjc6ZS5wYXBlclNwYWNlPSEoIWwudmFsdWV8fDEhPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDowIT1sLnZhbHVlJiYoZS50eXBlPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDA6bD1vLm5leHQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6aWYoXCJFTkRCTEtcIj09bC52YWx1ZSlicmVhaztlLmVudGl0aWVzPWsoITApO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfWlmKEwobCwwLFwiRU5EQkxLXCIpKXtsPW8ubmV4dCgpO2JyZWFrfX1yZXR1cm4gZX1mdW5jdGlvbiB2KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylMKGwsMCxcIlRBQkxFXCIpPyhsPW8ubmV4dCgpLGZbbC52YWx1ZV0/KE8oKS5kZWJ1ZyhsLnZhbHVlK1wiIFRhYmxlIHtcIiksZVtmW2wudmFsdWVdLnRhYmxlTmFtZV09cChsKSxPKCkuZGVidWcoXCJ9XCIpKTpPKCkuZGVidWcoXCJVbmhhbmRsZWQgVGFibGUgXCIrbC52YWx1ZSkpOmw9by5uZXh0KCk7cmV0dXJuIGw9by5uZXh0KCksZX1jb25zdCBiPVwiRU5EVEFCXCI7ZnVuY3Rpb24gcChlKXtjb25zdCBhPWZbZS52YWx1ZV0sdD17fTtsZXQgcj0wO2ZvcihsPW8ubmV4dCgpOyFMKGwsMCxiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSA1OnQuaGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDp0Lm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpcIkFjRGJTeW1ib2xUYWJsZVwiPT09bC52YWx1ZXx8UyhsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzA6cj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOmwudmFsdWU9PT1hLmR4ZlN5bWJvbE5hbWU/dFthLnRhYmxlUmVjb3Jkc1Byb3BlcnR5XT1hLnBhcnNlVGFibGVSZWNvcmRzKCk6KFMobCksbD1vLm5leHQoKSk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9Y29uc3Qgbj10W2EudGFibGVSZWNvcmRzUHJvcGVydHldO2lmKG4pe2xldCBlPW4uY29uc3RydWN0b3I9PT1BcnJheT9uLmxlbmd0aDpcIm9iamVjdFwiPT10eXBlb2Ygbj9PYmplY3Qua2V5cyhuKS5sZW5ndGg6dm9pZCAwO3IhPT1lJiZPKCkud2FybihcIlBhcnNlZCBcIitlK1wiIFwiK2EuZHhmU3ltYm9sTmFtZStcIidzIGJ1dCBleHBlY3RlZCBcIityKX1yZXR1cm4gbD1vLm5leHQoKSx0fWNvbnN0IGY9e1ZQT1JUOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcInZpZXdQb3J0c1wiLHRhYmxlTmFtZTpcInZpZXdQb3J0XCIsZHhmU3ltYm9sTmFtZTpcIlZQT1JUXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPVtdO2xldCBhPXt9O2ZvcihPKCkuZGVidWcoXCJWaWV3UG9ydCB7XCIpLGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6YS5uYW1lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmEubG93ZXJMZWZ0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExOmEudXBwZXJSaWdodENvcm5lcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMjphLmNlbnRlcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMzphLnNuYXBCYXNlUG9pbnQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTQ6YS5zbmFwU3BhY2luZz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNTphLmdyaWRTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE2OmEudmlld0RpcmVjdGlvbkZyb21UYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTc6YS52aWV3VGFyZ2V0PXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDQyOmEubGVuc0xlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0MzphLmZyb250Q2xpcHBpbmdQbGFuZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0NDphLmJhY2tDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ1OmEudmlld0hlaWdodD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA1MDphLnNuYXBSb3RhdGlvbkFuZ2xlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUxOmEudmlld1R3aXN0QW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzk6YS5vcnRob2dyYXBoaWNUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTE6YS51Y3NYQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTI6YS51Y3NZQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTA6YS51Y3NPcmlnaW49eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjgxOmEucmVuZGVyTW9kZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5kZWZhdWx0TGlnaHRpbmdUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI5MjphLmRlZmF1bHRMaWdodGluZ09uPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDphLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDYzOmNhc2UgNDIxOmNhc2UgNDMxOmEuYW1iaWVudENvbG9yPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJWUE9SVFwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZS5wdXNoKGEpLE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksYT17fSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1yZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksZX19LExUWVBFOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcImxpbmVUeXBlc1wiLHRhYmxlTmFtZTpcImxpbmVUeXBlXCIsZHhmU3ltYm9sTmFtZTpcIkxUWVBFXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPXt9O2xldCBhLHQ9e30scj0wO2ZvcihPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOnQuZGVzY3JpcHRpb249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzM6cj1sLnZhbHVlLHI+MCYmKHQucGF0dGVybj1bXSksbD1vLm5leHQoKTticmVhaztjYXNlIDQwOnQucGF0dGVybkxlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0OTp0LnBhdHRlcm4ucHVzaChsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpPKCkuZGVidWcoXCJ9XCIpLHI+MCYmciE9PXQucGF0dGVybi5sZW5ndGgmJk8oKS53YXJuKFwibGVuZ3RocyBkbyBub3QgbWF0Y2ggb24gTFRZUEUgcGF0dGVyblwiKSxlW2FdPXQsdD17fSxPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7YnJlYWs7ZGVmYXVsdDpsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX0sTEFZRVI6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGF5ZXJzXCIsdGFibGVOYW1lOlwibGF5ZXJcIixkeGZTeW1ib2xOYW1lOlwiTEFZRVJcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fTtmb3IoTygpLmRlYnVnKFwiTGF5ZXIge1wiKSxsPW8ubmV4dCgpOyFMKGwsMCxcIkVORFRBQlwiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSAyOnQubmFtZT1sLnZhbHVlLGE9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjI6dC52aXNpYmxlPWwudmFsdWU+PTAsdC5jb2xvckluZGV4PU1hdGguYWJzKGwudmFsdWUpLHQuY29sb3I9KHI9dC5jb2xvckluZGV4LG5bcl0pLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDp0LmZyb3plbj0wIT0oMSZsLnZhbHVlKXx8MCE9KDImbC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJMQVlFUlwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LE8oKS5kZWJ1ZyhcIkxheWVyIHtcIiksdD17fSxhPXZvaWQgMCxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX12YXIgcjtyZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsZX19fTtmdW5jdGlvbiBrKGUpe2NvbnN0IGE9W10sdD1lP1wiRU5EQkxLXCI6XCJFTkRTRUNcIjtmb3IoZXx8KGw9by5uZXh0KCkpOzspaWYoMD09PWwuY29kZSl7aWYobC52YWx1ZT09PXQpYnJlYWs7Y29uc3QgZT1jLl9lbnRpdHlIYW5kbGVyc1tsLnZhbHVlXTtpZihudWxsPT1lKXtPKCkud2FybihcIlVuaGFuZGxlZCBlbnRpdHkgXCIrbC52YWx1ZSksbD1vLm5leHQoKTtjb250aW51ZX17TygpLmRlYnVnKGwudmFsdWUrXCIge1wiKTtjb25zdCB0PWUucGFyc2VFbnRpdHkobyxsKTtsPW8ubGFzdFJlYWRHcm91cCxPKCkuZGVidWcoXCJ9XCIpLGgodCksYS5wdXNoKHQpfX1lbHNlIGw9by5uZXh0KCk7cmV0dXJuXCJFTkRTRUNcIj09dCYmKGw9by5uZXh0KCkpLGF9ZnVuY3Rpb24geChlKXtjb25zdCBhPXt9O2xldCB0PWUuY29kZTtpZihhLng9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dCl0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIit0K1wiIGJ1dCBnb3QgXCIrZS5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PWUudmFsdWUsdCs9MTAsKGU9by5uZXh0KCkpLmNvZGUhPXQ/KG8ucmV3aW5kKCksYSk6KGEuej1lLnZhbHVlLGEpfWZ1bmN0aW9uIGgoZSl7aWYoIWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcImVudGl0eSBjYW5ub3QgYmUgdW5kZWZpbmVkIG9yIG51bGxcIik7ZS5oYW5kbGV8fChlLmhhbmRsZT1yKyspfXJldHVybiBmdW5jdGlvbigpe2ZvcihsPW8ubmV4dCgpOyFvLmlzRU9GKCk7KWlmKDA9PT1sLmNvZGUmJlwiU0VDVElPTlwiPT09bC52YWx1ZSl7aWYobD1vLm5leHQoKSwyIT09bC5jb2RlKXtjb25zb2xlLmVycm9yKFwiVW5leHBlY3RlZCBjb2RlICVzIGFmdGVyIDA6U0VDVElPTlwiLEQobCkpLGw9by5uZXh0KCk7Y29udGludWV9XCJIRUFERVJcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gSEVBREVSXCIpLHQuaGVhZGVyPWkoKSxPKCkuZGVidWcoXCI8XCIpKTpcIkJMT0NLU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBCTE9DS1NcIiksdC5ibG9ja3M9dSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU5USVRJRVNcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gRU5USVRJRVNcIiksdC5lbnRpdGllcz1rKCExKSxPKCkuZGVidWcoXCI8XCIpKTpcIlRBQkxFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBUQUJMRVNcIiksdC50YWJsZXM9digpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU9GXCI9PT1sLnZhbHVlP08oKS5kZWJ1ZyhcIkVPRlwiKTpPKCkud2FybihcIlNraXBwaW5nIHNlY3Rpb24gJyVzJ1wiLGwudmFsdWUpfWVsc2UgbD1vLm5leHQoKX0oKSx0fX1mdW5jdGlvbiBMKGUsYSx0KXtyZXR1cm4gZS5jb2RlPT09YSYmZS52YWx1ZT09PXR9ZnVuY3Rpb24gUyhlKXtPKCkuZGVidWcoXCJ1bmhhbmRsZWQgZ3JvdXAgXCIrRChlKSl9ZnVuY3Rpb24gRChlKXtyZXR1cm4gZS5jb2RlK1wiOlwiK2UudmFsdWV9fSkoKSxyLkR4ZlBhcnNlcn0pKCl9KSk7IiwgImltcG9ydCB7IGFwcCwgQnJvd3NlcldpbmRvdywgZGlhbG9nLCBpcGNNYWluIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcbmltcG9ydCB7IGFuYWx5emVEcmF3aW5nLCBsaXN0TW9kZWxzIH0gZnJvbSBcIi4vemVuXCI7XG5pbXBvcnQgeyBhbmFseXplRHhmIH0gZnJvbSBcIi4uL3NyYy9jb3JlL2R4ZlwiO1xuaW1wb3J0IHtcbiAgY3JlYXRlU2NoZW1hLFxuICBnZXRTZXR0aW5ncyxcbiAgc2F2ZVNldHRpbmdzLFxuICBsaXN0SGlzdG9yeSxcbiAgc2F2ZUNhbGN1bGF0aW9uLFxuICB1cGRhdGVDYWxjdWxhdGlvbixcbiAgZGVsZXRlQ2FsY3VsYXRpb24sXG4gIHR5cGUgRGIsXG59IGZyb20gXCIuLi9zcmMvY29yZS9zdG9yZVwiO1xuXG5jb25zdCBpc0RldiA9ICEhcHJvY2Vzcy5lbnYuVklURV9ERVY7XG5cbmxldCBkYjogRGIgfCBudWxsID0gbnVsbDtcbmxldCB3aW46IEJyb3dzZXJXaW5kb3cgfCBudWxsID0gbnVsbDtcblxuZnVuY3Rpb24gb3BlbkRiKCk6IERiIHtcbiAgaWYgKGRiKSByZXR1cm4gZGI7XG4gIGRiID0gcGF0aC5qb2luKGFwcC5nZXRQYXRoKFwidXNlckRhdGFcIiksIFwicmFzY2hldC5qc29uXCIpO1xuICBjcmVhdGVTY2hlbWEoZGIpO1xuICByZXR1cm4gZGI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlcklwYygpOiB2b2lkIHtcbiAgaXBjTWFpbi5oYW5kbGUoXCJzZXR0aW5nczpnZXRcIiwgKCkgPT4gZ2V0U2V0dGluZ3Mob3BlbkRiKCksIHsgbWFza0tleTogdHJ1ZSB9KSk7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6c2V0XCIsIChfZSwgcykgPT4ge1xuICAgIHNhdmVTZXR0aW5ncyhvcGVuRGIoKSwgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6bGlzdFwiLCAoKSA9PiBsaXN0SGlzdG9yeShvcGVuRGIoKSkpO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6c2F2ZVwiLCAoX2UsIGMpID0+IHtcbiAgICBzYXZlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnVwZGF0ZVwiLCAoX2UsIGMpID0+IHtcbiAgICB1cGRhdGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgYyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6ZGVsZXRlXCIsIChfZSwgaWQpID0+IHtcbiAgICBkZWxldGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgaWQpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTptb2RlbHNcIiwgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IGtleSA9IGdldFNldHRpbmdzKG9wZW5EYigpKS5hcGlLZXk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiB7IG1vZGVsczogYXdhaXQgbGlzdE1vZGVscyhrZXkpLCBlcnJvcjogbnVsbCB9O1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBbXSwgZXJyb3I6IChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UgfTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImFpOmFuYWx5emVcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGltYWdlczogc3RyaW5nW10gfSkgPT4ge1xuICAgIGNvbnN0IHMgPSBnZXRTZXR0aW5ncyhvcGVuRGIoKSk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBhbmFseXplRHJhd2luZyh7XG4gICAgICAgIGtleTogcy5hcGlLZXksXG4gICAgICAgIG1vZGVsOiBzLm1vZGVsLFxuICAgICAgICBpbWFnZXM6IHBheWxvYWQuaW1hZ2VzLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoKGVyciBhcyBFcnJvcikubWVzc2FnZSk7XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJkeGY6bWV0cmljc1wiLCAoX2UsIHRleHQ6IHN0cmluZykgPT4ge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYW5hbHl6ZUR4Zih0ZXh0KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImV4cG9ydDpwZGZcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGh0bWw6IHN0cmluZzsgc3VnZ2VzdGVkTmFtZTogc3RyaW5nIH0pID0+IHtcbiAgICBpZiAoIXdpbikgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFFXHUwNDNBXHUwNDNEXHUwNDNFIFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0M0VcIik7XG4gICAgY29uc3Qgc2FmZSA9IHBheWxvYWQuc3VnZ2VzdGVkTmFtZS5yZXBsYWNlKC9bXFxcXC86Kj9cIjw+fF0vZywgXCIgXCIpLnRyaW0oKSB8fCBcIlx1MDQyMFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mi5wZGZcIjtcbiAgICBjb25zdCB7IGNhbmNlbGVkLCBmaWxlUGF0aCB9ID0gYXdhaXQgZGlhbG9nLnNob3dTYXZlRGlhbG9nKHdpbiwge1xuICAgICAgZGVmYXVsdFBhdGg6IHBhdGguam9pbihhcHAuZ2V0UGF0aChcImRvY3VtZW50c1wiKSwgYCR7c2FmZX0ucGRmYCksXG4gICAgICBmaWx0ZXJzOiBbeyBuYW1lOiBcIlBERlwiLCBleHRlbnNpb25zOiBbXCJwZGZcIl0gfV0sXG4gICAgfSk7XG4gICAgaWYgKGNhbmNlbGVkIHx8ICFmaWxlUGF0aCkgcmV0dXJuIHsgcGF0aDogbnVsbCB9O1xuICAgIGNvbnN0IHBkZldpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICAgIHNob3c6IGZhbHNlLFxuICAgICAgd2ViUHJlZmVyZW5jZXM6IHsgb2Zmc2NyZWVuOiB0cnVlIH0sXG4gICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHBkZldpbi5sb2FkVVJMKFxuICAgICAgICBgZGF0YTp0ZXh0L2h0bWw7Y2hhcnNldD11dGYtOCwke2VuY29kZVVSSUNvbXBvbmVudChwYXlsb2FkLmh0bWwpfWAsXG4gICAgICApO1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgcGRmV2luLndlYkNvbnRlbnRzLnByaW50VG9QREYoeyBwcmludEJhY2tncm91bmQ6IHRydWUsIHBhZ2VTaXplOiBcIkE0XCIgfSk7XG4gICAgICBmcy53cml0ZUZpbGVTeW5jKGZpbGVQYXRoLCBCdWZmZXIuZnJvbShyZXMpKTtcbiAgICAgIHJldHVybiB7IHBhdGg6IGZpbGVQYXRoIH07XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHBkZldpbi5kZXN0cm95KCk7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlV2luZG93KCkge1xuICB3aW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgd2lkdGg6IDEyODAsXG4gICAgaGVpZ2h0OiA4MDAsXG4gICAgbWluV2lkdGg6IDEwMDAsXG4gICAgbWluSGVpZ2h0OiA2NDAsXG4gICAgYmFja2dyb3VuZENvbG9yOiBcIiMxNzIzMUVcIixcbiAgICBhdXRvSGlkZU1lbnVCYXI6IHRydWUsXG4gICAgd2ViUHJlZmVyZW5jZXM6IHtcbiAgICAgIHByZWxvYWQ6IHBhdGguam9pbihfX2Rpcm5hbWUsIFwicHJlbG9hZC5janNcIiksXG4gICAgICBjb250ZXh0SXNvbGF0aW9uOiB0cnVlLFxuICAgICAgbm9kZUludGVncmF0aW9uOiBmYWxzZSxcbiAgICB9LFxuICB9KTtcblxuICBpZiAoaXNEZXYpIHtcbiAgICB3aW4ubG9hZFVSTChcImh0dHA6Ly9sb2NhbGhvc3Q6NTE3M1wiKTtcbiAgICB3aW4ud2ViQ29udGVudHMub3BlbkRldlRvb2xzKHsgbW9kZTogXCJkZXRhY2hcIiB9KTtcbiAgfSBlbHNlIHtcbiAgICB3aW4ubG9hZEZpbGUocGF0aC5qb2luKF9fZGlybmFtZSwgXCIuLlwiLCBcImRpc3RcIiwgXCJpbmRleC5odG1sXCIpKTtcbiAgfVxufVxuXG5hcHAud2hlblJlYWR5KCkudGhlbigoKSA9PiB7XG4gIHJlZ2lzdGVySXBjKCk7XG4gIGNyZWF0ZVdpbmRvdygpO1xuICBhcHAub24oXCJhY3RpdmF0ZVwiLCAoKSA9PiB7XG4gICAgaWYgKEJyb3dzZXJXaW5kb3cuZ2V0QWxsV2luZG93cygpLmxlbmd0aCA9PT0gMCkgY3JlYXRlV2luZG93KCk7XG4gIH0pO1xufSk7XG5cbmFwcC5vbihcIndpbmRvdy1hbGwtY2xvc2VkXCIsICgpID0+IHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09IFwiZGFyd2luXCIpIGFwcC5xdWl0KCk7XG59KTtcbiIsICJpbXBvcnQgdHlwZSB7IERyYXdpbmdEYXRhIH0gZnJvbSBcIi4uL3NyYy9jb3JlL3R5cGVzXCI7XG5cbmNvbnN0IEJBU0VfVVJMID0gXCJodHRwczovL29wZW5jb2RlLmFpL3plbi9nby92MVwiO1xuY29uc3QgU0VTU0lPTl9JRCA9IFwicmFzY2hldC1hcHBcIjtcblxuZnVuY3Rpb24gaGVhZGVycyhrZXk6IHN0cmluZyk6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICByZXR1cm4ge1xuICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHtrZXl9YCxcbiAgICBcIngtb3BlbmNvZGUtc2Vzc2lvblwiOiBTRVNTSU9OX0lELFxuICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBjYWxsPFQ+KHVybDogc3RyaW5nLCBpbml0OiBSZXF1ZXN0SW5pdCwgcmV0cmllcyA9IDEpOiBQcm9taXNlPFQ+IHtcbiAgbGV0IHJlczogUmVzcG9uc2U7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyA7IGF0dGVtcHQrKykge1xuICAgIHRyeSB7XG4gICAgICByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIGluaXQpO1xuICAgICAgYnJlYWs7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zdCBlID0gZXJyIGFzIEVycm9yO1xuICAgICAgaWYgKGUubmFtZSA9PT0gXCJUaW1lb3V0RXJyb3JcIiB8fCBlLm5hbWUgPT09IFwiQWJvcnRFcnJvclwiKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQxOFx1MDQxOCAoXHUwNDQyXHUwNDMwXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQzXHUwNDQyIDIgXHUwNDNDXHUwNDM4XHUwNDNEKS4gXHUwNDFGXHUwNDNFXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuXCIpO1xuICAgICAgfVxuICAgICAgaWYgKGF0dGVtcHQgPCByZXRyaWVzKSBjb250aW51ZTsgLy8gXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0MzkgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNVx1MDQzQ1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0EgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQzIFx1MDQxOFx1MDQxOC4gXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDXHUwNDQyXHUwNDM1IFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzNVx1MDQ0Mi5cIik7XG4gICAgfVxuICB9XG4gIGlmICghcmVzLm9rKSB7XG4gICAgbGV0IGRldGFpbCA9IFwiXCI7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGJvZHkgPSBhd2FpdCByZXMudGV4dCgpO1xuICAgICAgZGV0YWlsID0gYm9keS5zbGljZSgwLCAxMjApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLyogXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzRSAqL1xuICAgIH1cbiAgICBjb25zdCBoaW50ID1cbiAgICAgIHJlcy5zdGF0dXMgPT09IDQwMSB8fCByZXMuc3RhdHVzID09PSA0MDNcbiAgICAgICAgPyBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Q1x1MDQ0Mlx1MDQzNSwgXHUwNDQ3XHUwNDQyXHUwNDNFIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NyBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0QgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDIChcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzhcdTA0M0RcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxIG9jX3NrXykuXCJcbiAgICAgICAgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0FcdTA0NDMgXHUwNDNGXHUwNDNFXHUwNDM3XHUwNDM2XHUwNDM1LlwiO1xuICAgIHRocm93IG5ldyBFcnJvcihgXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzMCBcdTA0MThcdTA0MTggKEhUVFAgJHtyZXMuc3RhdHVzfSkuICR7aGludH0gJHtkZXRhaWx9YC50cmltKCkpO1xuICB9XG4gIHJldHVybiAoYXdhaXQgcmVzLmpzb24oKSkgYXMgVDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3RNb2RlbHMoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHsgaWQ6IHN0cmluZzsgbmFtZTogc3RyaW5nIH1bXT4ge1xuICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbDx7IGRhdGE6IHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9W10gfT4oYCR7QkFTRV9VUkx9L21vZGVsc2AsIHtcbiAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gIH0pO1xuICByZXR1cm4gKGRhdGEuZGF0YSA/PyBbXSkubWFwKChtKSA9PiAoeyBpZDogbS5pZCwgbmFtZTogbS5uYW1lID8/IG0uaWQgfSkpO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IFx1MjE5MiBEcmF3aW5nRGF0YSB8IG51bGwgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURyYXdpbmdEYXRhKHJhdzogc3RyaW5nKTogRHJhd2luZ0RhdGEgfCBudWxsIHtcbiAgY29uc3QgbWF0Y2ggPSByYXcubWF0Y2goL1xce1tcXHNcXFNdKlxcfS8pO1xuICBpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcbiAgbGV0IG9iajogdW5rbm93bjtcbiAgdHJ5IHtcbiAgICBvYmogPSBKU09OLnBhcnNlKG1hdGNoWzBdKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgaWYgKHR5cGVvZiBvYmogIT09IFwib2JqZWN0XCIgfHwgb2JqID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgbyA9IG9iaiBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3QgYmVuZHMgPSB0eXBlb2Ygby5iZW5kcyA9PT0gXCJudW1iZXJcIiAmJiBvLmJlbmRzID49IDAgPyBNYXRoLnJvdW5kKG8uYmVuZHMpIDogbnVsbDtcbiAgaWYgKGJlbmRzID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgd2VsZHM6IHsgbGVuZ3RoTTogbnVtYmVyOyBsZWdNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShvLndlbGRzKSkge1xuICAgIGZvciAoY29uc3QgdyBvZiBvLndlbGRzIGFzIHVua25vd25bXSkge1xuICAgICAgY29uc3QgcmVjID0gdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGw7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiByZWMgPT09IFwib2JqZWN0XCIgJiZcbiAgICAgICAgcmVjICE9PSBudWxsICYmXG4gICAgICAgIHR5cGVvZiByZWMubGVuZ3RoTSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVuZ3RoTSA+IDAgJiZcbiAgICAgICAgdHlwZW9mIHJlYy5sZWdNbSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVnTW0gPiAwXG4gICAgICApIHtcbiAgICAgICAgd2VsZHMucHVzaCh7IGxlbmd0aE06IHJlYy5sZW5ndGhNIGFzIG51bWJlciwgbGVnTW06IHJlYy5sZWdNbSBhcyBudW1iZXIgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiB7IGJlbmRzLCB3ZWxkcyB9O1xufVxuXG5jb25zdCBQUk9NUFQgPSBgXHUwNDIyXHUwNDRCIFx1MjAxNCBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMzLVx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mlx1MDQ0N1x1MDQzOFx1MDQzQS4gXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0IFx1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzOFx1MDQzNyBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UsIFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDQxIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1XHUwNDNDKS4gXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0NTFcdTA0M0M6XG5cbjEuIFx1MDQxQlx1MDQxOFx1MDQxRFx1MDQxOFx1MDQxOCBcdTA0MTNcdTA0MThcdTA0MTFcdTA0MTAgXHUyMDE0IFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQ0MVx1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQzMDpcbiAgIFx1MjAyMiBcdTA0MURcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDM1IChcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwKSBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDLCBcdTA0NDdcdTA0MzBcdTA0NDFcdTA0NDJcdTA0M0UgXHUwNDQxXHUwNDNFIFx1MDQ0OFx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0NDFcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkuXG4gICBcdTIwMjIgXHUwNDEyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC9cdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzUgXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQzXHUwNDQxXHUwNDNFXHUwNDNDIChSNSw1LCBSMiBcdTA0MzggXHUwNDQyLlx1MDQzRi4pIFx1MjAxNCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDFFXHUwNDE0XHUwNDE4XHUwNDFEIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MjAyMiBcdTA0MThcdTA0MzdcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzkgXHUwNDFGLSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDI4LVx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDRcdTA0MzhcdTA0M0JcdTA0NEMgPSAyIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMC4gXHUwNDIzXHUwNDMzXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBIFx1MDQxMy1cdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgPSAxIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MDQyMVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzOSBcdTA0MzBcdTA0M0FcdTA0M0FcdTA0NDNcdTA0NDBcdTA0MzBcdTA0NDJcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzQyBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzBcdTA0M0MgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDMwLlxuXG4yLiBcdTA0MjFcdTA0MTJcdTA0MTBcdTA0MjBcdTA0MURcdTA0MkJcdTA0MTUgXHUwNDI4XHUwNDEyXHUwNDJCIFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDMyIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0NSBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0M0NcdTA0M0M6XG4gICBcdTIwMjIgXHUwNDFFXHUwNDMxXHUwNDNFXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzU6IFx1MDQyMjEvXHUwNDIyMy9cdTA0MjM0IFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzksIFx1MDBBQlx1MjExNjFcdTAwQkIsIFx1MDBBQlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDNGXHUwNDNFIFx1MDQxM1x1MDQxRVx1MDQyMVx1MDQyMiAxNDc3MS03Nlx1MDBCQi5cbiAgIFx1MjAyMiBcdTA0MUFcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQ0Nlx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwMEFCXHUwNDFBXHUwMEJCIChcdTA0MUEzLCBcdTA0MUE0LCBcdTA0MUE1KSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDBBQlx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiA0XHUwMEJCLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzNFx1MDQzNSBcdTA0M0RcdTA0MzUgXHUwNDQzXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDNEIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzggNC5cbiAgIFx1MjAyMiBcdTA0MTRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDMyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzQ1x1MDQzQVx1MDQzOC5cblxuXHUwNDFFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRDIFx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxRVx1MDQxM1x1MDQxRSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0MgSlNPTi1cdTA0M0VcdTA0MzFcdTA0NEFcdTA0MzVcdTA0M0FcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQ0MVx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOTpcbntcImJlbmRzXCI6IDxcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0U+LCBcIndlbGRzXCI6IFt7XCJsZW5ndGhNXCI6IDxcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NEI+LCBcImxlZ01tXCI6IDxcdTA0M0NcdTA0M0M+fV19XG5cdTA0MTRcdTA0NDBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzQTsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzRVx1MDQzMiBcdTIwMTQgYmVuZHM6IDAuYDtcblxuZnVuY3Rpb24gY2hhdEJvZHkobW9kZWw6IHN0cmluZywgaW1hZ2VzOiBzdHJpbmdbXSwgcmV0cnlOb3RlOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHtcbiAgICBtb2RlbCxcbiAgICB0ZW1wZXJhdHVyZTogMCxcbiAgICBtZXNzYWdlczogW1xuICAgICAge1xuICAgICAgICByb2xlOiBcInVzZXJcIixcbiAgICAgICAgY29udGVudDogW1xuICAgICAgICAgIHsgdHlwZTogXCJ0ZXh0XCIsIHRleHQ6IFBST01QVCArIHJldHJ5Tm90ZSB9LFxuICAgICAgICAgIC4uLmltYWdlcy5tYXAoKHVybCkgPT4gKHsgdHlwZTogXCJpbWFnZV91cmxcIiwgaW1hZ2VfdXJsOiB7IHVybCB9IH0pKSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfTtcbn1cblxuaW50ZXJmYWNlIEFuYWx5emVBcmdzIHtcbiAga2V5OiBzdHJpbmc7XG4gIG1vZGVsOiBzdHJpbmc7XG4gIC8qKiBkYXRhOlVSTCBcdTA0MzhcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ2IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzMCAoUE5HL0pQRUcpLCBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDMyIFx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MFx1MDQzNSBcdTA0MzhcdTA0MzcgUERGICovXG4gIGltYWdlczogc3RyaW5nW107XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhbmFseXplRHJhd2luZyhhcmdzOiBBbmFseXplQXJncyk6IFByb21pc2U8RHJhd2luZ0RhdGE+IHtcbiAgY29uc3QgeyBrZXksIG1vZGVsLCBpbWFnZXMgfSA9IGFyZ3M7XG4gIGNvbnN0IGFzayA9IChyZXRyeU5vdGUgPSBcIlwiKSA9PlxuICAgIGNhbGw8eyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0+KGAke0JBU0VfVVJMfS9jaGF0L2NvbXBsZXRpb25zYCwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IGhlYWRlcnMoa2V5KSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGNoYXRCb2R5KG1vZGVsLCBpbWFnZXMsIHJldHJ5Tm90ZSkpLFxuICAgICAgc2lnbmFsOiBBYm9ydFNpZ25hbC50aW1lb3V0KDEyMF8wMDApLFxuICAgIH0pO1xuXG4gIGNvbnN0IHJlYWQgPSAoZGF0YTogeyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0pID0+IHtcbiAgICBjb25zdCByYXcgPSBkYXRhLmNob2ljZXM/LlswXT8ubWVzc2FnZT8uY29udGVudCA/PyBcIlwiO1xuICAgIHJldHVybiBwYXJzZURyYXdpbmdEYXRhKHJhdyk7XG4gIH07XG5cbiAgbGV0IHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKCkpO1xuICAvLyBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0NDNcdTA0M0JcdTA0NENcdTA0NDJcdTA0MzBcdTA0NDJcdTA0MzU6IFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0JcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0Qi9cdTA0NDhcdTA0MzJcdTA0NEJcbiAgaWYgKHBhcnNlZCAmJiBwYXJzZWQuYmVuZHMgPT09IDAgJiYgcGFyc2VkLndlbGRzLmxlbmd0aCA9PT0gMCkge1xuICAgIHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKFwiXFxuXFxuXHUwNDEyXHUwNDFEXHUwNDE4XHUwNDFDXHUwNDEwXHUwNDFEXHUwNDE4XHUwNDE1OiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuIFx1MDQxRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDM4IFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUyMDE0IFx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy4gXHUwNDE4XHUwNDQ5XHUwNDM4IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzNSBcdTA0MzggXHUwNDMyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC5cIikpO1xuICB9XG4gIGlmICghcGFyc2VkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDE4XHUwNDE4IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0NcdTA0M0VcdTA0MzMgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNi4gXHUwNDEyXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0QiBcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RS5cIik7XG4gIH1cbiAgcmV0dXJuIHBhcnNlZDtcbn1cbiIsICJpbXBvcnQgRHhmUGFyc2VyIGZyb20gXCJkeGYtcGFyc2VyXCI7XG5pbXBvcnQgdHlwZSB7IER4Zkdlb21ldHJ5IH0gZnJvbSBcIi4vdHlwZXNcIjtcblxuaW50ZXJmYWNlIFNlZyB7XG4gIHgxOiBudW1iZXI7XG4gIHkxOiBudW1iZXI7XG4gIHgyOiBudW1iZXI7XG4gIHkyOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDaXJjbGUge1xuICBjeDogbnVtYmVyO1xuICBjeTogbnVtYmVyO1xuICByOiBudW1iZXI7XG59XG5cbmNvbnN0IEVQUyA9IDFlLTY7XG5cbmZ1bmN0aW9uIHVuaXRzU2NhbGUoaGVhZGVyOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVuZGVmaW5lZCk6IG51bWJlciB7XG4gIGNvbnN0IHYgPSBoZWFkZXI/LltcIiRJTlNVTklUU1wiXSBhcyBudW1iZXIgfCB1bmRlZmluZWQ7XG4gIC8vIDAvNC9cdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFIFx1MjAxNCBcdTA0M0NcdTA0M0M7IDEgXHUyMDE0IFx1MDQzNFx1MDQ0RVx1MDQzOVx1MDQzQywgMiBcdTIwMTQgXHUwNDQ0XHUwNDQzXHUwNDQyLCA1IFx1MjAxNCBcdTA0NDFcdTA0M0MsIDYgXHUyMDE0IFx1MDQzQ1xuICBzd2l0Y2ggKHYpIHtcbiAgICBjYXNlIDE6XG4gICAgICByZXR1cm4gMjUuNDtcbiAgICBjYXNlIDI6XG4gICAgICByZXR1cm4gMzA0Ljg7XG4gICAgY2FzZSA1OlxuICAgICAgcmV0dXJuIDEwO1xuICAgIGNhc2UgNjpcbiAgICAgIHJldHVybiAxMDAwO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gMTtcbiAgfVxufVxuXG4vKiogXHUwNDE3XHUwNDMwXHUwNDNDXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDRCIFx1MDQzOCBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSAoXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDNCXHUwNDMwIFx1MDQ0OFx1MDQzRFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RikuICovXG5mdW5jdGlvbiBjaGFpbkxvb3BzKHNlZ3M6IFNlZ1tdKTogeyBhcmVhOiBudW1iZXI7IHBlcmltZXRlcjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9W10ge1xuICBjb25zdCByZW1haW5pbmcgPSBbLi4uc2Vnc107XG4gIGNvbnN0IGxvb3BzOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIHdoaWxlIChyZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGxvb3A6IFNlZ1tdID0gW3JlbWFpbmluZy5wb3AoKSFdO1xuICAgIGxldCBjbG9zZWQgPSBmYWxzZTtcbiAgICB3aGlsZSAoIWNsb3NlZCAmJiByZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgdGFpbCA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXS54MjtcbiAgICAgIGNvbnN0IHRhaWxZID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLnkyO1xuICAgICAgbGV0IGlkeCA9IHJlbWFpbmluZy5maW5kSW5kZXgoXG4gICAgICAgIChzKSA9PlxuICAgICAgICAgIChNYXRoLmFicyhzLngxIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MSAtIHRhaWxZKSA8IEVQUykgfHxcbiAgICAgICAgICAoTWF0aC5hYnMocy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHMueTIgLSB0YWlsWSkgPCBFUFMpLFxuICAgICAgKTtcbiAgICAgIGlmIChpZHggPT09IC0xKSBicmVhaztcbiAgICAgIGNvbnN0IHNlZyA9IHJlbWFpbmluZy5zcGxpY2UoaWR4LCAxKVswXTtcbiAgICAgIGlmIChNYXRoLmFicyhzZWcueDIgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzZWcueTIgLSB0YWlsWSkgPCBFUFMpIHtcbiAgICAgICAgbG9vcC5wdXNoKHsgeDE6IHNlZy54MiwgeTE6IHNlZy55MiwgeDI6IHNlZy54MSwgeTI6IHNlZy55MSB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxvb3AucHVzaChzZWcpO1xuICAgICAgfVxuICAgICAgY29uc3QgaGVhZCA9IGxvb3BbMF0ueDE7XG4gICAgICBjb25zdCBoZWFkWSA9IGxvb3BbMF0ueTE7XG4gICAgICBjb25zdCBsYXN0ID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdO1xuICAgICAgaWYgKE1hdGguYWJzKGxhc3QueDIgLSBoZWFkKSA8IEVQUyAmJiBNYXRoLmFicyhsYXN0LnkyIC0gaGVhZFkpIDwgRVBTKSBjbG9zZWQgPSB0cnVlO1xuICAgIH1cbiAgICBpZiAoIWNsb3NlZCkgY29udGludWU7IC8vIFx1MDQzRFx1MDQzNVx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzQVx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0M1x1MDQ0RVx1MDQ0MiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcblxuICAgIGxldCBhcmVhID0gMDtcbiAgICBsZXQgcGVyaW1ldGVyID0gMDtcbiAgICBsZXQgbWluWCA9IEluZmluaXR5O1xuICAgIGxldCBtaW5ZID0gSW5maW5pdHk7XG4gICAgbGV0IG1heFggPSAtSW5maW5pdHk7XG4gICAgbGV0IG1heFkgPSAtSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBzIG9mIGxvb3ApIHtcbiAgICAgIGFyZWEgKz0gcy54MSAqIHMueTIgLSBzLngyICogcy55MTtcbiAgICAgIHBlcmltZXRlciArPSBNYXRoLmh5cG90KHMueDIgLSBzLngxLCBzLnkyIC0gcy55MSk7XG4gICAgICBtaW5YID0gTWF0aC5taW4obWluWCwgcy54MSwgcy54Mik7XG4gICAgICBtaW5ZID0gTWF0aC5taW4obWluWSwgcy55MSwgcy55Mik7XG4gICAgICBtYXhYID0gTWF0aC5tYXgobWF4WCwgcy54MSwgcy54Mik7XG4gICAgICBtYXhZID0gTWF0aC5tYXgobWF4WSwgcy55MSwgcy55Mik7XG4gICAgfVxuICAgIGxvb3BzLnB1c2goeyBhcmVhOiBNYXRoLmFicyhhcmVhKSAvIDIsIHBlcmltZXRlciwgdzogbWF4WCAtIG1pblgsIGg6IG1heFkgLSBtaW5ZIH0pO1xuICB9XG4gIHJldHVybiBsb29wcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFuYWx5emVEeGYodGV4dDogc3RyaW5nKTogRHhmR2VvbWV0cnkge1xuICBjb25zdCBwYXJzZXIgPSBuZXcgRHhmUGFyc2VyKCk7XG4gIGxldCBwYXJzZWQ6IHsgZW50aXRpZXM/OiB1bmtub3duW107IGhlYWRlcj86IFJlY29yZDxzdHJpbmcsIHVua25vd24+IH07XG4gIHRyeSB7XG4gICAgcGFyc2VkID0gcGFyc2VyLnBhcnNlU3luYyh0ZXh0KSBhcyB0eXBlb2YgcGFyc2VkO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzUgXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBEWEYtXHUwNDQ0XHUwNDMwXHUwNDM5XHUwNDNCXCIpO1xuICB9XG4gIGNvbnN0IHNjYWxlID0gdW5pdHNTY2FsZShwYXJzZWQ/LmhlYWRlcik7XG5cbiAgY29uc3Qgc2VnczogU2VnW10gPSBbXTtcbiAgY29uc3QgY2lyY2xlczogQ2lyY2xlW10gPSBbXTtcbiAgY29uc3QgcHJldmlld1NlZ3M6IG51bWJlcltdW10gPSBbXTtcbiAgY29uc3QgYXJjUGllY2VzOiB7IGN4OiBudW1iZXI7IGN5OiBudW1iZXI7IHI6IG51bWJlcjsgc3dlZXA6IG51bWJlcjsgY2hvcmRTdGFydDogbnVtYmVyOyBjaG9yZEVuZDogbnVtYmVyIH1bXSA9IFtdO1xuICBsZXQgbWluWCA9IEluZmluaXR5O1xuICBsZXQgbWluWSA9IEluZmluaXR5O1xuICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgbGV0IG1heFkgPSAtSW5maW5pdHk7XG4gIGxldCBjdXRNID0gMDtcblxuICBjb25zdCB0cmFjayA9ICh4OiBudW1iZXIsIHk6IG51bWJlcikgPT4ge1xuICAgIGlmICh4IDwgbWluWCkgbWluWCA9IHg7XG4gICAgaWYgKHkgPCBtaW5ZKSBtaW5ZID0geTtcbiAgICBpZiAoeCA+IG1heFgpIG1heFggPSB4O1xuICAgIGlmICh5ID4gbWF4WSkgbWF4WSA9IHk7XG4gIH07XG5cbiAgZm9yIChjb25zdCBlIG9mIChwYXJzZWQ/LmVudGl0aWVzID8/IFtdKSBhcyBSZWNvcmQ8c3RyaW5nLCBuZXZlcj5bXSkge1xuICAgIGNvbnN0IHR5cGUgPSBlLnR5cGUgYXMgc3RyaW5nO1xuICAgIGlmICh0eXBlID09PSBcIkxJTkVcIikge1xuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IHZlcnRpY2VzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXSB9O1xuICAgICAgY29uc3QgW2EsIGJdID0gdi52ZXJ0aWNlcyA/PyBbXTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBzZWdzLnB1c2goeyB4MTogYS54ICogc2NhbGUsIHkxOiBhLnkgKiBzY2FsZSwgeDI6IGIueCAqIHNjYWxlLCB5MjogYi55ICogc2NhbGUgfSk7XG4gICAgICB0cmFjayhhLnggKiBzY2FsZSwgYS55ICogc2NhbGUpO1xuICAgICAgdHJhY2soYi54ICogc2NhbGUsIGIueSAqIHNjYWxlKTtcbiAgICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSwgYi54ICogc2NhbGUsIGIueSAqIHNjYWxlXSk7XG4gICAgICBjdXRNICs9IE1hdGguaHlwb3QoKGIueCAtIGEueCkgKiBzY2FsZSwgKGIueSAtIGEueSkgKiBzY2FsZSkgLyAxMDAwO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJDSVJDTEVcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7IGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9OyByYWRpdXM6IG51bWJlciB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgYy5yYWRpdXMgPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gYy5yYWRpdXMgKiBzY2FsZTtcbiAgICAgIGNpcmNsZXMucHVzaCh7IGN4OiBjLmNlbnRlci54ICogc2NhbGUsIGN5OiBjLmNlbnRlci55ICogc2NhbGUsIHIgfSk7XG4gICAgICB0cmFjayhjLmNlbnRlci54ICogc2NhbGUgLSByLCBjLmNlbnRlci55ICogc2NhbGUgLSByKTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSArIHIsIGMuY2VudGVyLnkgKiBzY2FsZSArIHIpO1xuICAgICAgY3V0TSArPSAoMiAqIE1hdGguUEkgKiByKSAvIDEwMDA7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkxXUE9MWUxJTkVcIiB8fCB0eXBlID09PSBcIlBPTFlMSU5FXCIpIHtcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyB2ZXJ0aWNlczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W107IHNoYXBlPzogYm9vbGVhbjsgY2xvc2VkPzogYm9vbGVhbiB9O1xuICAgICAgY29uc3QgcHRzID0gKHYudmVydGljZXMgPz8gW10pLm1hcCgocCkgPT4gKHsgeDogcC54ICogc2NhbGUsIHk6IHAueSAqIHNjYWxlIH0pKTtcbiAgICAgIGlmIChwdHMubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBjb25zdCBjbG9zZWRGbGFnID0gdHlwZSA9PT0gXCJMV1BPTFlMSU5FXCIgPyBCb29sZWFuKHYuc2hhcGUpIDogQm9vbGVhbih2LmNsb3NlZCk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gcHRzW2ldO1xuICAgICAgICBjb25zdCBpc0Nsb3NpbmcgPSBpID09PSBwdHMubGVuZ3RoIC0gMTtcbiAgICAgICAgaWYgKGlzQ2xvc2luZyAmJiAhY2xvc2VkRmxhZykgYnJlYWs7XG4gICAgICAgIGNvbnN0IGIgPSBwdHNbKGkgKyAxKSAlIHB0cy5sZW5ndGhdO1xuICAgICAgICBzZWdzLnB1c2goeyB4MTogYS54LCB5MTogYS55LCB4MjogYi54LCB5MjogYi55IH0pO1xuICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFthLngsIGEueSwgYi54LCBiLnldKTtcbiAgICAgICAgdHJhY2soYS54LCBhLnkpO1xuICAgICAgICB0cmFjayhiLngsIGIueSk7XG4gICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChiLnggLSBhLngsIGIueSAtIGEueSkgLyAxMDAwO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJBUkNcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICByYWRpdXM6IG51bWJlcjtcbiAgICAgICAgc3RhcnRBbmdsZT86IG51bWJlcjtcbiAgICAgICAgZW5kQW5nbGU/OiBudW1iZXI7XG4gICAgICAgIGFuZ2xlTGVuZ3RoPzogbnVtYmVyO1xuICAgICAgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8IGMucmFkaXVzID09IG51bGwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgciA9IGMucmFkaXVzICogc2NhbGU7XG4gICAgICBjb25zdCBjeCA9IGMuY2VudGVyLnggKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN5ID0gYy5jZW50ZXIueSAqIHNjYWxlO1xuICAgICAgY29uc3QgYTAgPSBjLnN0YXJ0QW5nbGUgPz8gMDtcbiAgICAgIGNvbnN0IHN3ZWVwID1cbiAgICAgICAgYy5hbmdsZUxlbmd0aCAhPSBudWxsICYmIGMuYW5nbGVMZW5ndGggPiAwXG4gICAgICAgICAgPyBjLmFuZ2xlTGVuZ3RoXG4gICAgICAgICAgOiAoYy5lbmRBbmdsZSA/PyAwKSAtIGEwICsgKChjLmVuZEFuZ2xlID8/IDApIDw9IGEwID8gMiAqIE1hdGguUEkgOiAwKTtcbiAgICAgIGN1dE0gKz0gKHIgKiBzd2VlcCkgLyAxMDAwO1xuICAgICAgLy8gXHUwNDM0XHUwNDQzXHUwNDMzXHUwNDMwIFx1MDQzMFx1MDQzRlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDVcdTA0M0VcdTA0NDBcdTA0MzRcdTA0MzBcdTA0M0NcdTA0MzggXHUyMDE0IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0MzgsIFx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0MzAgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzMFxuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCg2LCBNYXRoLmNlaWwoKHN3ZWVwIC8gKDIgKiBNYXRoLlBJKSkgKiAzMikpO1xuICAgICAgY29uc3QgY2hvcmRTdGFydCA9IHNlZ3MubGVuZ3RoO1xuICAgICAgbGV0IHByZXYgPSB7IHg6IGN4ICsgciAqIE1hdGguY29zKGEwKSwgeTogY3kgKyByICogTWF0aC5zaW4oYTApIH07XG4gICAgICB0cmFjayhwcmV2LngsIHByZXYueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGFuZyA9IGEwICsgKHN3ZWVwICogaSkgLyBzdGVwcztcbiAgICAgICAgY29uc3QgcHQgPSB7IHg6IGN4ICsgciAqIE1hdGguY29zKGFuZyksIHk6IGN5ICsgciAqIE1hdGguc2luKGFuZykgfTtcbiAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgICAgYXJjUGllY2VzLnB1c2goeyBjeCwgY3ksIHIsIHN3ZWVwLCBjaG9yZFN0YXJ0LCBjaG9yZEVuZDogc2Vncy5sZW5ndGggfSk7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkVMTElQU0VcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICBtYWpvckF4aXNFbmRQb2ludDogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICBheGlzUmF0aW8/OiBudW1iZXI7XG4gICAgICAgIHN0YXJ0QW5nbGVEZWdyZWVzPzogbnVtYmVyO1xuICAgICAgICBlbmRBbmdsZURlZ3JlZXM/OiBudW1iZXI7XG4gICAgICB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgIWMubWFqb3JBeGlzRW5kUG9pbnQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcnggPSBNYXRoLmh5cG90KGMubWFqb3JBeGlzRW5kUG9pbnQueCwgYy5tYWpvckF4aXNFbmRQb2ludC55KSAqIHNjYWxlO1xuICAgICAgY29uc3QgcnkgPSByeCAqIChjLmF4aXNSYXRpbyA/PyAxKTtcbiAgICAgIGNvbnN0IHJvdCA9IE1hdGguYXRhbjIoYy5tYWpvckF4aXNFbmRQb2ludC55LCBjLm1ham9yQXhpc0VuZFBvaW50LngpO1xuICAgICAgY29uc3QgYTAgPSBjLnN0YXJ0QW5nbGVEZWdyZWVzID8/IDA7XG4gICAgICBjb25zdCBhMSA9IGMuZW5kQW5nbGVEZWdyZWVzID8/IDIgKiBNYXRoLlBJO1xuICAgICAgbGV0IHByZXY6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gNDg7IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gYTAgKyAoKGExIC0gYTApICogaSkgLyA0ODtcbiAgICAgICAgY29uc3QgZXggPSByeCAqIE1hdGguY29zKHQpO1xuICAgICAgICBjb25zdCBleSA9IHJ5ICogTWF0aC5zaW4odCk7XG4gICAgICAgIGNvbnN0IHB0ID0ge1xuICAgICAgICAgIHg6IGMuY2VudGVyLnggKiBzY2FsZSArIGV4ICogTWF0aC5jb3Mocm90KSAtIGV5ICogTWF0aC5zaW4ocm90KSxcbiAgICAgICAgICB5OiBjLmNlbnRlci55ICogc2NhbGUgKyBleCAqIE1hdGguc2luKHJvdCkgKyBleSAqIE1hdGguY29zKHJvdCksXG4gICAgICAgIH07XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBpZiAocHJldikge1xuICAgICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KSAvIDEwMDA7XG4gICAgICAgIH1cbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJTUExJTkVcIikge1xuICAgICAgLy8gXHUwNDMwXHUwNDNGXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGIFx1MDQzRlx1MDQzRSBcdTA0M0VcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0RcdTA0NEJcdTA0M0MgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwXHUwNDNDIFx1MjAxNCBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzdcdTA0M0FcdTA0M0UgXHUwNDNBIFx1MDQ0MFx1MDQzNVx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NDMgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDMwXG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgY29udHJvbFBvaW50czogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W107IGNsb3NlZD86IGJvb2xlYW4gfTtcbiAgICAgIGNvbnN0IHB0cyA9ICh2LmNvbnRyb2xQb2ludHMgPz8gW10pLm1hcCgocCkgPT4gKHsgeDogcC54ICogc2NhbGUsIHk6IHAueSAqIHNjYWxlIH0pKTtcbiAgICAgIGlmIChwdHMubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBpZiAodi5jbG9zZWQgJiYgcHRzLmxlbmd0aCA+IDIpIHB0cy5wdXNoKHB0c1swXSk7XG4gICAgICBsZXQgcHJldjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGNvbnN0IHB0IG9mIHB0cykge1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgaWYgKHByZXYpIHtcbiAgICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QocHQueCAtIHByZXYueCwgcHQueSAtIHByZXYueSkgLyAxMDAwO1xuICAgICAgICB9XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBcdTA0MTRcdTA0NDNcdTA0MzNcdTA0MzgsIFx1MDQzMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0NcdTA0MzUgXHUwNDQxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDRFXHUwNDQ5XHUwNDM4XHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgKFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRSBcdTA0MzggXHUwNDQyXHUwNDNFIFx1MDQzNlx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0UpIFx1MjAxNCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM1LFxuICAvLyBcdTA0M0RcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDFcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRGXHUwNDNDXHUwNDM4OiBcdTA0NDNcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0M0MgXHUwNDM4XHUwNDQ1IFx1MDQ0NVx1MDQzRVx1MDQ0MFx1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDQwXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDNDIFx1MDQzQVx1MDQzMFx1MDQzQSBDSVJDTEVcbiAgY29uc3QgZ3JvdXBzID0gbmV3IE1hcDxzdHJpbmcsIHR5cGVvZiBhcmNQaWVjZXM+KCk7XG4gIGZvciAoY29uc3QgYSBvZiBhcmNQaWVjZXMpIHtcbiAgICBjb25zdCBrZXkgPSBgJHthLmN4LnRvRml4ZWQoMSl9fCR7YS5jeS50b0ZpeGVkKDEpfXwke2Euci50b0ZpeGVkKDEpfWA7XG4gICAgY29uc3QgYXJyID0gZ3JvdXBzLmdldChrZXkpID8/IFtdO1xuICAgIGFyci5wdXNoKGEpO1xuICAgIGdyb3Vwcy5zZXQoa2V5LCBhcnIpO1xuICB9XG4gIGNvbnN0IHJlbW92ZUlkeCA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBjb25zdCBkcm9wUHJldmlldyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBmb3IgKGNvbnN0IFssIGFycl0gb2YgZ3JvdXBzKSB7XG4gICAgY29uc3Qgc3dlZXAgPSBhcnIucmVkdWNlKChzLCBhKSA9PiBzICsgTWF0aC5hYnMoYS5zd2VlcCksIDApO1xuICAgIGlmIChzd2VlcCA+PSAyICogTWF0aC5QSSAtIDAuMDUpIHtcbiAgICAgIGNvbnN0IHsgY3gsIGN5LCByIH0gPSBhcnJbMF07XG4gICAgICBjaXJjbGVzLnB1c2goeyBjeCwgY3ksIHIgfSk7XG4gICAgICBmb3IgKGNvbnN0IGEgb2YgYXJyKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSBhLmNob3JkU3RhcnQ7IGkgPCBhLmNob3JkRW5kOyBpKyspIHtcbiAgICAgICAgICByZW1vdmVJZHguYWRkKGkpO1xuICAgICAgICAgIGRyb3BQcmV2aWV3LmFkZChpKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBpZiAocmVtb3ZlSWR4LnNpemUpIHtcbiAgICBmb3IgKGxldCBpID0gc2Vncy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgaWYgKHJlbW92ZUlkeC5oYXMoaSkpIHtcbiAgICAgICAgc2Vncy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBsb29wcyA9IGNoYWluTG9vcHMoc2Vncyk7XG4gIGNvbnN0IHcgPSBtYXhYID4gbWluWCA/IG1heFggLSBtaW5YIDogMDtcbiAgY29uc3QgaCA9IG1heFkgPiBtaW5ZID8gbWF4WSAtIG1pblkgOiAwO1xuXG4gIC8vIFx1MDQxMlx1MDQzRFx1MDQzNVx1MDQ0OFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDAgXHUyMDE0IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQ0RiBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1XHUwNDM5IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RTsgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQzOCBcdTIwMTQgXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4L1x1MDQzRlx1MDQzMFx1MDQzN1x1MDQ0QlxuICBsZXQgb3V0ZXJBcmVhID0gMDtcbiAgbGV0IGhvbGVzQXJlYSA9IDA7XG4gIGNvbnN0IGN1dG91dHM6IHsgYXJlYU0yOiBudW1iZXI7IHdNbTogbnVtYmVyOyBoTW06IG51bWJlciB9W10gPSBbXTtcbiAgY29uc3Qgb3V0ZXJJZHggPSBsb29wcy5yZWR1Y2UoKG1pLCBsLCBpKSA9PiAobC5hcmVhID4gbG9vcHNbbWldLmFyZWEgPyBpIDogbWkpLCAwKTtcbiAgbG9vcHMuZm9yRWFjaCgobCwgaSkgPT4ge1xuICAgIGlmIChpID09PSBvdXRlcklkeCkge1xuICAgICAgb3V0ZXJBcmVhID0gbC5hcmVhO1xuICAgIH0gZWxzZSB7XG4gICAgICBob2xlc0FyZWEgKz0gbC5hcmVhO1xuICAgICAgY3V0b3V0cy5wdXNoKHsgYXJlYU0yOiByb3VuZDkobC5hcmVhIC8gMWU2KSwgd01tOiByb3VuZDEobC53KSwgaE1tOiByb3VuZDEobC5oKSB9KTtcbiAgICB9XG4gIH0pO1xuICBjb25zdCBob2xlTGltaXQgPSBNYXRoLm1pbih3LCBoKSAvIDIgfHwgSW5maW5pdHk7XG4gIGNvbnN0IGhvbGVzQnlEID0gbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKTtcbiAgZm9yIChjb25zdCBjIG9mIGNpcmNsZXMpIHtcbiAgICBjdXRNICs9IDA7IC8vIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQ0M1x1MDQ0N1x1MDQ0Mlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDM1IFx1MDQ0MVx1MDQ0M1x1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQzOVxuICAgIGlmIChjLnIgKiAyIDwgaG9sZUxpbWl0KSB7XG4gICAgICBob2xlc0FyZWEgKz0gTWF0aC5QSSAqIGMuciAqKiAyO1xuICAgICAgY29uc3QgZCA9IHJvdW5kMShjLnIgKiAyKTtcbiAgICAgIGhvbGVzQnlELnNldChkLCAoaG9sZXNCeUQuZ2V0KGQpID8/IDApICsgMSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IGhvbGVzID0gWy4uLmhvbGVzQnlELmVudHJpZXMoKV0ubWFwKChbZCwgbl0pID0+ICh7IGQsIG4gfSkpO1xuXG4gIHJldHVybiB7XG4gICAgY3V0TGVuZ3RoTTogcm91bmQ0KGN1dE0pLFxuICAgIGhvbGVzLFxuICAgIGFyZWFNMjogcm91bmQ5KG91dGVyQXJlYSAvIDFlNiksXG4gICAgaG9sZXNBcmVhTTI6IHJvdW5kOShob2xlc0FyZWEgLyAxZTYpLFxuICAgIGJvdW5kc01tOiB7IHc6IHJvdW5kMSh3KSwgaDogcm91bmQxKGgpIH0sXG4gICAgY29udG91cnM6IGxvb3BzLmxlbmd0aCArIGNpcmNsZXMubGVuZ3RoLFxuICAgIHByZXZpZXc6IHtcbiAgICAgIHNlZ3M6IHByZXZpZXdTZWdzLFxuICAgICAgY2lyY2xlczogY2lyY2xlcy5tYXAoKGMpID0+IFtjLmN4LCBjLmN5LCBjLnJdKSxcbiAgICB9LFxuICAgIGN1dG91dHMsXG4gIH07XG59XG5cbmNvbnN0IHJvdW5kNCA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwMDAwKSAvIDEwMDAwO1xuY29uc3Qgcm91bmQ5ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMWU5KSAvIDFlOTtcbmNvbnN0IHJvdW5kMSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwKSAvIDEwO1xuIiwgImltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiO1xyXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XHJcbmltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xyXG5pbXBvcnQgeyBkZWZhdWx0VGFyaWZmcywgZGVmYXVsdE1hdGVyaWFscywgZGVmYXVsdFNoZWV0LCBERUZBVUxUX01PREVMIH0gZnJvbSBcIi4vZGVmYXVsdHNcIjtcclxuXHJcbi8vIFx1MDQ0MFx1MDQzNVx1MDQ0RFx1MDQzQVx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCAoXHUwNDQyXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRCLCBcdTA0NERcdTA0M0FcdTA0NDBcdTA0MzBcdTA0M0QgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNBKVxyXG5leHBvcnQgeyBERUZBVUxUX01PREVMIH07XHJcbmltcG9ydCB7IGVuY3J5cHRTZWNyZXQsIGRlY3J5cHRTZWNyZXQgfSBmcm9tIFwiLi9jcnlwdG9cIjtcclxuXHJcbi8qKiBcdTA0MUNcdTA0MzBcdTA0NDFcdTA0M0FcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDMwLCBcdTA0M0FcdTA0M0VcdTA0NDJcdTA0M0VcdTA0NDBcdTA0NDNcdTA0NEUgXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDM4XHUwNDQyIFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0NFx1MDQzNVx1MDQzOVx1MDQ0MSBcdTA0MzJcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0UgXHUwNDQwXHUwNDM1XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzMCAqL1xyXG5leHBvcnQgY29uc3QgS0VZX01BU0sgPSBcIlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlwiO1xyXG5cclxuLyoqIFx1MDQyN1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0MiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NDMgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDMyOiBcdTA0M0RcdTA0MzVcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDM4IFx1MDQzMiBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGLCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzkgXHUyMDE0IFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMCBcdTAwQUJcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgKi9cclxuZnVuY3Rpb24gbm9ybWFsaXplVGllcnM8VD4oYXJyOiBUW10sIGtleToga2V5b2YgVCk6IFRbXSB7XHJcbiAgY29uc3QgY2xlYW4gPSBhcnIuZmlsdGVyKChyLCBpKSA9PiB7XHJcbiAgICBpZiAoaSA9PT0gYXJyLmxlbmd0aCAtIDEpIHJldHVybiB0cnVlO1xyXG4gICAgY29uc3QgdiA9IHJba2V5XSBhcyB1bmtub3duIGFzIG51bWJlciB8IG51bGwgfCB1bmRlZmluZWQ7XHJcbiAgICByZXR1cm4gdiAhPSBudWxsICYmIE51bWJlci5pc0Zpbml0ZSh2KTtcclxuICB9KTtcclxuICBpZiAoIWNsZWFuLmxlbmd0aCkgcmV0dXJuIGNsZWFuO1xyXG4gIGNvbnN0IGxhc3QgPSBjbGVhbltjbGVhbi5sZW5ndGggLSAxXTtcclxuICBjb25zdCB2ID0gbGFzdFtrZXldIGFzIHVua25vd24gYXMgbnVtYmVyIHwgbnVsbCB8IHVuZGVmaW5lZDtcclxuICBpZiAodiAhPT0gSW5maW5pdHkpIHtcclxuICAgIC8vIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzMgXHUyMDE0IFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMCBcdTAwQUJcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkJcclxuICAgIGNsZWFuW2NsZWFuLmxlbmd0aCAtIDFdID0geyAuLi5sYXN0LCBba2V5XTogSW5maW5pdHkgfTtcclxuICB9XHJcbiAgcmV0dXJuIGNsZWFuO1xyXG59XHJcblxyXG4vKiogXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDM1IFx1MjAxNCBKU09OLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQiBcdTA0MzIgdXNlckRhdGEgKFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDM1XHUwNDM5LCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDlcdTA0MzUgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIC5leGUpICovXHJcbmV4cG9ydCB0eXBlIERiID0gc3RyaW5nO1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBTZXR0aW5ncyB7XHJcbiAgYXBpS2V5OiBzdHJpbmc7XHJcbiAgbW9kZWw6IHN0cmluZztcclxuICB0YXJpZmZzOiBUYXJpZmZzO1xyXG4gIG1hdGVyaWFsczogTWF0ZXJpYWxbXTtcclxuICAvKiogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFICovXHJcbiAgc2hlZXQ6IHsgdzogbnVtYmVyOyBoOiBudW1iZXI7IGtlcmY6IG51bWJlciB9O1xyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIENhbGN1bGF0aW9uIHtcclxuICBpZDogc3RyaW5nO1xyXG4gIHRpdGxlOiBzdHJpbmc7XHJcbiAgc3RhdHVzOiBcImRyYWZ0XCIgfCBcInJlYWR5XCI7XHJcbiAgY3JlYXRlZEF0OiBzdHJpbmc7XHJcbiAgdG90YWw6IG51bWJlcjtcclxuICBxdHk6IG51bWJlcjtcclxuICBwYXlsb2FkOiBzdHJpbmc7XHJcbn1cclxuXHJcbmludGVyZmFjZSBTdG9yZSB7XHJcbiAgc2V0dGluZ3M/OiBTZXR0aW5ncztcclxuICBoaXN0b3J5OiBDYWxjdWxhdGlvbltdO1xyXG59XHJcblxyXG5mdW5jdGlvbiBsb2FkKGZpbGU6IERiKTogU3RvcmUge1xyXG4gIHRyeSB7XHJcbiAgICByZXR1cm4geyBoaXN0b3J5OiBbXSwgLi4uKEpTT04ucGFyc2UoZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKSkgYXMgT21pdDxTdG9yZSwgXCJoaXN0b3J5XCI+ICYgUGFydGlhbDxTdG9yZT4pIH07XHJcbiAgfSBjYXRjaCB7XHJcbiAgICByZXR1cm4geyBoaXN0b3J5OiBbXSB9O1xyXG4gIH1cclxufVxyXG5cclxuZnVuY3Rpb24gcGVyc2lzdChmaWxlOiBEYiwgc3RvcmU6IFN0b3JlKTogdm9pZCB7XHJcbiAgZnMubWtkaXJTeW5jKHBhdGguZGlybmFtZShmaWxlKSwgeyByZWN1cnNpdmU6IHRydWUgfSk7XHJcbiAgZnMud3JpdGVGaWxlU3luYyhmaWxlLCBKU09OLnN0cmluZ2lmeShzdG9yZSwgbnVsbCwgMSksIFwidXRmOFwiKTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNjaGVtYShkYjogRGIpOiB2b2lkIHtcclxuICBwZXJzaXN0KGRiLCBsb2FkKGRiKSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBnZXRTZXR0aW5ncyhkYjogRGIsIG9wdHM/OiB7IG1hc2tLZXk/OiBib29sZWFuIH0pOiBTZXR0aW5ncyB7XHJcbiAgY29uc3QgZCA9IGRlZmF1bHRUYXJpZmZzKCk7XHJcbiAgY29uc3QgcyA9XHJcbiAgICBsb2FkKGRiKS5zZXR0aW5ncyA/PyB7XHJcbiAgICAgIGFwaUtleTogXCJcIixcclxuICAgICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXHJcbiAgICAgIHRhcmlmZnM6IGQsXHJcbiAgICAgIG1hdGVyaWFsczogZGVmYXVsdE1hdGVyaWFscygpLFxyXG4gICAgICBzaGVldDogZGVmYXVsdFNoZWV0KCksXHJcbiAgICB9O1xyXG4gIGNvbnN0IGZ1bGw6IFNldHRpbmdzID0ge1xyXG4gICAgLi4ucyxcclxuICAgIC8vIFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0NDRcdTA0MzhcdTA0M0FcdTA0NDFcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzA6IFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzRVx1MDQ0MCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEUgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDNEXHJcbiAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcclxuICAgIHNoZWV0OiBzLnNoZWV0ID8/IGRlZmF1bHRTaGVldCgpLFxyXG4gICAgdGFyaWZmczogbWlncmF0ZVRhcmlmZnMocy50YXJpZmZzLCBkKSxcclxuICB9O1xyXG4gIC8vIEluZmluaXR5IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0MzggXHUwNDMyIEpTT04gXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDQxXHUwNDRGIG51bGwgXHUyMDE0IFx1MDQzMlx1MDQzRVx1MDQ0MVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQyBcdTAwQUJcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgXHUwNDQzIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzRVx1MDQzMlxyXG4gIGZ1bGwubWF0ZXJpYWxzID0gZnVsbC5tYXRlcmlhbHMubWFwKChtKSA9PlxyXG4gICAgbS5wcmljZVRpZXJzPy5sZW5ndGhcclxuICAgICAgPyB7IC4uLm0sIHByaWNlVGllcnM6IG5vcm1hbGl6ZVRpZXJzKG0ucHJpY2VUaWVycywgXCJtYXhNbVwiKSB9XHJcbiAgICAgIDogbSxcclxuICApO1xyXG4gIGZ1bGwuYXBpS2V5ID0gZGVjcnlwdFNlY3JldChmdWxsLmFwaUtleSk7XHJcbiAgaWYgKG9wdHM/Lm1hc2tLZXkgJiYgZnVsbC5hcGlLZXkpIGZ1bGwuYXBpS2V5ID0gS0VZX01BU0s7XHJcbiAgcmV0dXJuIGZ1bGw7XHJcbn1cclxuXHJcbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzUgXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIChcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzAgXHUwMEQ3aywgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDBEN2spIFx1MjE5MiBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NEJcdTA0MzUgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MjBCRC9cdTA0M0M7IEluZmluaXR5IFx1MDQzMiBKU09OIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQiBudWxsIFx1MjE5MiBcdTA0MzJcdTA0M0VcdTA0MzdcdTA0MzJcdTA0NDBcdTA0MzBcdTA0NDlcdTA0MzBcdTA0MzVcdTA0M0MgKi9cclxuZnVuY3Rpb24gbWlncmF0ZVRhcmlmZnMoc3RvcmVkOiBQYXJ0aWFsPFRhcmlmZnM+IHwgdW5kZWZpbmVkLCBkOiBUYXJpZmZzKTogVGFyaWZmcyB7XHJcbiAgY29uc3Qgb2xkID0gKHN0b3JlZCA/PyB7fSkgYXMgUGFydGlhbDxUYXJpZmZzPiAmIHtcclxuICAgIGN1dFRoaWNrbmVzc0s/OiB7IG1heE1tOiBudW1iZXI7IGs6IG51bWJlciB9W107XHJcbiAgICB3ZWxkTGVnSz86IHsgbGVnTW06IG51bWJlcjsgazogbnVtYmVyIH1bXTtcclxuICB9O1xyXG4gIGxldCBjdXRUaWVycyA9IHN0b3JlZD8uY3V0UHJpY2VUaWVycz8ubGVuZ3RoID8gc3RvcmVkLmN1dFByaWNlVGllcnMgOiBbXTtcclxuICBsZXQgd2VsZFRpZXJzID0gc3RvcmVkPy53ZWxkUHJpY2VUaWVycz8ubGVuZ3RoID8gc3RvcmVkLndlbGRQcmljZVRpZXJzIDogW107XHJcbiAgaWYgKCFjdXRUaWVycy5sZW5ndGggJiYgb2xkLmN1dFRoaWNrbmVzc0s/Lmxlbmd0aCkge1xyXG4gICAgY3V0VGllcnMgPSBvbGQuY3V0VGhpY2tuZXNzSy5tYXAoKHIpID0+ICh7XHJcbiAgICAgIG1heE1tOiByLm1heE1tLFxyXG4gICAgICBwcmljZVBlck1ldGVyOiByb3VuZE0oci5rICogKHN0b3JlZD8uY3V0UGVyTWV0ZXIgPz8gZC5jdXRQZXJNZXRlcikpLFxyXG4gICAgfSkpO1xyXG4gIH1cclxuICBpZiAoIXdlbGRUaWVycy5sZW5ndGggJiYgb2xkLndlbGRMZWdLPy5sZW5ndGgpIHtcclxuICAgIHdlbGRUaWVycyA9IG9sZC53ZWxkTGVnSy5tYXAoKHIpID0+ICh7XHJcbiAgICAgIGxlZ01tOiByLmxlZ01tLFxyXG4gICAgICBwcmljZVBlck1ldGVyOiByb3VuZE0oci5rICogKHN0b3JlZD8ud2VsZFBlck1ldGVyID8/IGQud2VsZFBlck1ldGVyKSksXHJcbiAgICB9KSk7XHJcbiAgfVxyXG4gIHJldHVybiB7XHJcbiAgICAuLi5kLFxyXG4gICAgLi4uc3RvcmVkLFxyXG4gICAgcGllcmNlRWFjaDogc3RvcmVkPy5waWVyY2VFYWNoID8/IGQucGllcmNlRWFjaCxcclxuICAgIGdhcEJ5VGhpY2tuZXNzOiBub3JtYWxpemVUaWVycyhcclxuICAgICAgc3RvcmVkPy5nYXBCeVRoaWNrbmVzcz8ubGVuZ3RoID8gc3RvcmVkLmdhcEJ5VGhpY2tuZXNzIDogZC5nYXBCeVRoaWNrbmVzcyxcclxuICAgICAgXCJtYXhNbVwiLFxyXG4gICAgKSxcclxuICAgIGN1dFByaWNlVGllcnM6IG5vcm1hbGl6ZVRpZXJzKGN1dFRpZXJzLCBcIm1heE1tXCIpLFxyXG4gICAgd2VsZFByaWNlVGllcnM6IG5vcm1hbGl6ZVRpZXJzKHdlbGRUaWVycywgXCJsZWdNbVwiKSxcclxuICAgIGN1dFRoaWNrbmVzc0s6IHVuZGVmaW5lZCxcclxuICAgIHdlbGRMZWdLOiB1bmRlZmluZWQsXHJcbiAgfSBhcyB1bmtub3duIGFzIFRhcmlmZnM7XHJcbn1cclxuXHJcbmNvbnN0IHJvdW5kTSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwMCkgLyAxMDA7XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZWQ6IFNldHRpbmdzID1cclxuICAgIHMuYXBpS2V5ID09PSBLRVlfTUFTS1xyXG4gICAgICA/IHsgLi4ucywgYXBpS2V5OiBnZXRTZXR0aW5ncyhkYikuYXBpS2V5IH0gLy8gXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MjAxNCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDNEXHUwNDM1IFx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQzNVx1MDQzQ1xyXG4gICAgICA6IHM7XHJcbiAgY29uc3Qgb3V0OiBTZXR0aW5ncyA9IHtcclxuICAgIC4uLnN0b3JlZCxcclxuICAgIG1vZGVsOiBERUZBVUxUX01PREVMLFxyXG4gICAgYXBpS2V5OiBzdG9yZWQuYXBpS2V5ID8gZW5jcnlwdFNlY3JldChzdG9yZWQuYXBpS2V5KSA6IFwiXCIsXHJcbiAgfTtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLnNldHRpbmdzID0gb3V0O1xyXG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGxpc3RIaXN0b3J5KGRiOiBEYik6IENhbGN1bGF0aW9uW10ge1xyXG4gIHJldHVybiBsb2FkKGRiKS5oaXN0b3J5O1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2F2ZUNhbGN1bGF0aW9uKGRiOiBEYiwgYzogQ2FsY3VsYXRpb24pOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLmhpc3RvcnkucHVzaChjKTtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XHJcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcclxuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5tYXAoKHgpID0+ICh4LmlkID09PSBjLmlkID8gYyA6IHgpKTtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBkZWxldGVDYWxjdWxhdGlvbihkYjogRGIsIGlkOiBzdHJpbmcpOiB2b2lkIHtcclxuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xyXG4gIHN0b3JlLmhpc3RvcnkgPSBzdG9yZS5oaXN0b3J5LmZpbHRlcigoeCkgPT4geC5pZCAhPT0gaWQpO1xyXG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcclxufVxyXG4iLCAiaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcyB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbi8qKiBcdTA0MUNcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDE4XHUwNDE4IFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKFx1MDQzMVx1MDQzNVx1MDQ0MVx1MDQzRlx1MDQzQlx1MDQzMFx1MDQ0Mlx1MDQzRFx1MDQzMFx1MDQ0RiwgXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0MzNcdTA0MzhcdTA0M0VcdTA0M0RcdTA0MzUsIFx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzgpICovXG5leHBvcnQgY29uc3QgREVGQVVMVF9NT0RFTCA9IFwiZGVlcHNlZWstdjQuMS1mbGFzaFwiO1xuXG4vKiogXHUwNDE0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQ0QiBcdTIwMTQgXHUwNDQwXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0QiAoXHUwNDM0XHUwNDM1XHUwNDNBXHUwNDMwXHUwNDMxXHUwNDQwXHUwNDRDIDIwMjYpLCBcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzMFx1MDQ0NSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRUYXJpZmZzKCk6IFRhcmlmZnMge1xuICByZXR1cm4ge1xuICAgIHdhc3RlUmF0ZTogMC4xNSxcbiAgICBiZW5kRWFjaDogNDAsXG4gICAgemluY1BlclRvbjogMzYwMDAsXG4gICAgbWFya3VwUGN0OiAwLFxuICAgIHBpZXJjZUVhY2g6IDEwLFxuICAgIGdhcEJ5VGhpY2tuZXNzOiBbXG4gICAgICB7IG1heE1tOiAyLCBnYXBNbTogMyB9LFxuICAgICAgeyBtYXhNbTogNiwgZ2FwTW06IDUgfSxcbiAgICAgIHsgbWF4TW06IDEyLCBnYXBNbTogNiB9LFxuICAgICAgeyBtYXhNbTogSW5maW5pdHksIGdhcE1tOiA4IH0sXG4gICAgXSxcbiAgICBjdXRQZXJNZXRlcjogMzUsXG4gICAgY3V0UHJpY2VUaWVyczogW1xuICAgICAgeyBtYXhNbTogMiwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgbWF4TW06IDYsIHByaWNlUGVyTWV0ZXI6IDM1IH0sXG4gICAgICB7IG1heE1tOiAxMiwgcHJpY2VQZXJNZXRlcjogNDkgfSxcbiAgICAgIHsgbWF4TW06IEluZmluaXR5LCBwcmljZVBlck1ldGVyOiA3MCB9LFxuICAgIF0sXG4gICAgd2VsZFBlck1ldGVyOiA4MDAsXG4gICAgd2VsZFByaWNlVGllcnM6IFtcbiAgICAgIHsgbGVnTW06IDMsIHByaWNlUGVyTWV0ZXI6IDY0MCB9LFxuICAgICAgeyBsZWdNbTogNCwgcHJpY2VQZXJNZXRlcjogODAwIH0sXG4gICAgICB7IGxlZ01tOiA1LCBwcmljZVBlck1ldGVyOiAxMDQwIH0sXG4gICAgICB7IGxlZ01tOiBJbmZpbml0eSwgcHJpY2VQZXJNZXRlcjogMTM2MCB9LFxuICAgIF0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0TWF0ZXJpYWxzKCk6IE1hdGVyaWFsW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiBcInN0M1wiLFxuICAgICAgbmFtZTogXCJcdTA0MjFcdTA0NDIzIChcdTA0NDdcdTA0NTFcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYpXCIsXG4gICAgICBkZW5zaXR5OiA3ODUwLFxuICAgICAgcHJpY2VQZXJUb246IDc1MDAwLFxuICAgICAgcHJpY2VUaWVyczogW1xuICAgICAgICB7IG1heE1tOiAyLCBwcmljZVBlclRvbjogODAwMDAgfSxcbiAgICAgICAgeyBtYXhNbTogNCwgcHJpY2VQZXJUb246IDc1MDAwIH0sXG4gICAgICAgIHsgbWF4TW06IDgsIHByaWNlUGVyVG9uOiA3MjAwMCB9LFxuICAgICAgICB7IG1heE1tOiBJbmZpbml0eSwgcHJpY2VQZXJUb246IDcwMDAwIH0sXG4gICAgICBdLFxuICAgICAgbm9aaW5jOiBmYWxzZSxcbiAgICB9LFxuICAgIHsgaWQ6IFwiMDlnMnNcIiwgbmFtZTogXCIwOVx1MDQxMzJcdTA0MjEgKFx1MDQzRFx1MDQzOFx1MDQzN1x1MDQzQVx1MDQzRVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RilcIiwgZGVuc2l0eTogNzg1MCwgcHJpY2VQZXJUb246IDgyMDAwLCBub1ppbmM6IGZhbHNlIH0sXG4gICAgeyBpZDogXCJpbm94XCIsIG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDQwXHUwNDM2XHUwNDMwXHUwNDMyXHUwNDM1XHUwNDM5XHUwNDNBXHUwNDMwIEFJU0kgMzA0XCIsIGRlbnNpdHk6IDc5MDAsIHByaWNlUGVyVG9uOiAyNjAwMDAsIG5vWmluYzogdHJ1ZSB9LFxuICAgIHsgaWQ6IFwiYWx1XCIsIG5hbWU6IFwiXHUwNDEwXHUwNDNCXHUwNDRFXHUwNDNDXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQxMFx1MDQxQ1x1MDQzM1wiLCBkZW5zaXR5OiAyNzAwLCBwcmljZVBlclRvbjogMzIwMDAwLCBub1ppbmM6IHRydWUgfSxcbiAgXTtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSwgXHUwNDNDXHUwNDNDICovXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdFNoZWV0KCkge1xuICByZXR1cm4geyB3OiAxMjUwLCBoOiAyNTAwLCBrZXJmOiAzIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQ2lwaGVyaXYsIGNyZWF0ZURlY2lwaGVyaXYsIHJhbmRvbUJ5dGVzLCBjcmVhdGVIYXNoIH0gZnJvbSBcIm5vZGU6Y3J5cHRvXCI7XG5cbmNvbnN0IFNFQ1JFVCA9IFwicmFzY2hldC1hcHA6Om9jLXNrOjp2MVwiO1xuXG5mdW5jdGlvbiBrZXlCeXRlcygpOiBCdWZmZXIge1xuICByZXR1cm4gY3JlYXRlSGFzaChcInNoYTI1NlwiKS51cGRhdGUoU0VDUkVUKS5kaWdlc3QoKTtcbn1cblxuLyoqIFx1MDQyOFx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDNBXHUwNDM1OiBcdTAwQUJlbmM6XHUwMEJCICsgYmFzZTY0KGl2ICsgY2lwaGVydGV4dCkgKi9cbmV4cG9ydCBmdW5jdGlvbiBlbmNyeXB0U2VjcmV0KHBsYWluOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBpdiA9IHJhbmRvbUJ5dGVzKDEyKTtcbiAgY29uc3QgY2lwaGVyID0gY3JlYXRlQ2lwaGVyaXYoXCJhZXMtMjU2LWdjbVwiLCBrZXlCeXRlcygpLCBpdik7XG4gIGNvbnN0IGVuYyA9IEJ1ZmZlci5jb25jYXQoW2NpcGhlci51cGRhdGUocGxhaW4sIFwidXRmOFwiKSwgY2lwaGVyLmZpbmFsKCldKTtcbiAgY29uc3QgdGFnID0gY2lwaGVyLmdldEF1dGhUYWcoKTtcbiAgcmV0dXJuIGBlbmM6JHtCdWZmZXIuY29uY2F0KFtpdiwgdGFnLCBlbmNdKS50b1N0cmluZyhcImJhc2U2NFwiKX1gO1xufVxuXG4vKiogXHUwNDIwXHUwNDMwXHUwNDQxXHUwNDQ4XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDBBQmVuYzpcdTIwMjZcdTAwQkI7IFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDJcdTA0MzVcdTA0M0FcdTA0NDFcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0NEMgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWNyeXB0U2VjcmV0KHN0b3JlZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgaWYgKCFzdG9yZWQuc3RhcnRzV2l0aChcImVuYzpcIikpIHJldHVybiBzdG9yZWQ7XG4gIGNvbnN0IGJ1ZiA9IEJ1ZmZlci5mcm9tKHN0b3JlZC5zbGljZSg0KSwgXCJiYXNlNjRcIik7XG4gIGNvbnN0IGl2ID0gYnVmLnN1YmFycmF5KDAsIDEyKTtcbiAgY29uc3QgdGFnID0gYnVmLnN1YmFycmF5KDEyLCAyOCk7XG4gIGNvbnN0IGVuYyA9IGJ1Zi5zdWJhcnJheSgyOCk7XG4gIGNvbnN0IGRlY2lwaGVyID0gY3JlYXRlRGVjaXBoZXJpdihcImFlcy0yNTYtZ2NtXCIsIGtleUJ5dGVzKCksIGl2KTtcbiAgZGVjaXBoZXIuc2V0QXV0aFRhZyh0YWcpO1xuICByZXR1cm4gQnVmZmVyLmNvbmNhdChbZGVjaXBoZXIudXBkYXRlKGVuYyksIGRlY2lwaGVyLmZpbmFsKCldKS50b1N0cmluZyhcInV0ZjhcIik7XG59XG4iXSwKICAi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S0EsTUFBRyxNQUFJLFNBQVNDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksV0FBV0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsT0FBSyxRQUFNQSxNQUFHQSxNQUFHLE9BQUtBLE1BQUcsT0FBS0MsS0FBRUQsTUFBRyxRQUFNQSxNQUFHLE9BQUssV0FBV0MsRUFBQyxJQUFFRCxNQUFHLFFBQU1BLE1BQUcsT0FBSyxTQUFTQyxFQUFDLEtBQUcsUUFBUSxJQUFJLHdEQUF1RCxFQUFDLE1BQUtELElBQUUsT0FBTUMsR0FBQyxDQUFDLEdBQUVBO0FBQUEsVUFBRTtBQUFDLGdCQUFNLElBQUUsQ0FBQyxHQUFFLFVBQVMsVUFBUyxPQUFNLE9BQU0sS0FBSSxVQUFTLFVBQVMsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxNQUFLLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLElBQUcsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxRQUFRO0FBQUUsbUJBQVMsRUFBRUQsSUFBRTtBQUFDLGtCQUFNQyxLQUFFLENBQUM7QUFBRSxZQUFBRCxHQUFFLE9BQU87QUFBRSxnQkFBSUUsS0FBRUYsR0FBRSxLQUFLLEdBQUVHLEtBQUVELEdBQUU7QUFBSyxnQkFBR0QsR0FBRSxJQUFFQyxHQUFFLE9BQU1DLE1BQUcsSUFBR0QsS0FBRUYsR0FBRSxLQUFLLEdBQUVFLEdBQUUsUUFBTUMsR0FBRSxPQUFNLElBQUksTUFBTSx5Q0FBdUNBLEtBQUUsY0FBWUQsR0FBRSxPQUFLLEdBQUc7QUFBRSxtQkFBT0QsR0FBRSxJQUFFQyxHQUFFLE9BQU1DLE1BQUcsSUFBR0QsS0FBRUYsR0FBRSxLQUFLLEdBQUVFLEdBQUUsUUFBTUMsTUFBR0gsR0FBRSxPQUFPLEdBQUVDLE9BQUlBLEdBQUUsSUFBRUMsR0FBRSxPQUFNRDtBQUFBLFVBQUU7QUFBQyxtQkFBUyxFQUFFRCxJQUFFQyxJQUFFQyxJQUFFO0FBQUMsb0JBQU9ELEdBQUUsTUFBSztBQUFBLGNBQUMsS0FBSztBQUFFLGdCQUFBRCxHQUFFLE9BQUtDLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFFLGdCQUFBRCxHQUFFLFNBQU9DLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFFLGdCQUFBRCxHQUFFLFdBQVNDLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFFLGdCQUFBRCxHQUFFLFFBQU1DLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFHLGdCQUFBRCxHQUFFLGdCQUFjQyxHQUFFO0FBQU07QUFBQSxjQUFNLEtBQUs7QUFBRyxnQkFBQUQsR0FBRSxVQUFRLE1BQUlDLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFHLGdCQUFBRCxHQUFFLGFBQVdDLEdBQUUsT0FBTUQsR0FBRSxTQUFPRyxLQUFFLEtBQUssSUFBSUYsR0FBRSxLQUFLLEdBQUUsRUFBRUUsRUFBQztBQUFHO0FBQUEsY0FBTSxLQUFLO0FBQUcsZ0JBQUFILEdBQUUsZUFBYSxNQUFJQyxHQUFFO0FBQU07QUFBQSxjQUFNLEtBQUs7QUFBSTtBQUFBLGNBQU0sS0FBSztBQUFJLHVCQUFLLEtBQUdBLEdBQUUsT0FBTSxDQUFBQSxLQUFFQyxHQUFFLEtBQUs7QUFBRSxnQkFBQUEsR0FBRSxPQUFPO0FBQUU7QUFBQSxjQUFNLEtBQUs7QUFBSSxnQkFBQUYsR0FBRSxjQUFZQyxHQUFFO0FBQU07QUFBQSxjQUFNLEtBQUs7QUFBSSxnQkFBQUQsR0FBRSx1QkFBcUJDLEdBQUU7QUFBTTtBQUFBLGNBQU0sS0FBSztBQUFJLGdCQUFBRCxHQUFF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UTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsaUJBQWlCO0FBQUEsSUFDakIsaUJBQWlCO0FBQUEsSUFDakIsZ0JBQWdCO0FBQUEsTUFDZCxTQUFTLGtCQUFBRCxRQUFLLEtBQUssV0FBVyxhQUFhO0FBQUEsTUFDM0Msa0JBQWtCO0FBQUEsTUFDbEIsaUJBQWlCO0FBQUEsSUFDbkI7QUFBQSxFQUNGLENBQUM7QUFFRCxNQUFJLE9BQU87QUFDVCxRQUFJLFFBQVEsdUJBQXVCO0FBQ25DLFFBQUksWUFBWSxhQUFhLEVBQUUsTUFBTSxTQUFTLENBQUM7QUFBQSxFQUNqRCxPQUFPO0FBQ0wsUUFBSSxTQUFTLGtCQUFBQSxRQUFLLEtBQUssV0FBVyxNQUFNLFFBQVEsWUFBWSxDQUFDO0FBQUEsRUFDL0Q7QUFDRjtBQUVBLG9CQUFJLFVBQVUsRUFBRSxLQUFLLE1BQU07QUFDekIsY0FBWTtBQUNaLGVBQWE7QUFDYixzQkFBSSxHQUFHLFlBQVksTUFBTTtBQUN2QixRQUFJLDhCQUFjLGNBQWMsRUFBRSxXQUFXLEVBQUcsY0FBYTtBQUFBLEVBQy9ELENBQUM7QUFDSCxDQUFDO0FBRUQsb0JBQUksR0FBRyxxQkFBcUIsTUFBTTtBQUNoQyxNQUFJLFFBQVEsYUFBYSxTQUFVLHFCQUFJLEtBQUs7QUFDOUMsQ0FBQzsiLAogICJuYW1lcyI6IFsiZXhwb3J0cyIsICJtb2R1bGUiLCAiZSIsICJhIiwgInQiLCAiciIsICJuIiwgInMiLCAibyIsICJsIiwgInUiLCAiZCIsICJjIiwgImkiLCAiaCIsICJ4IiwgImsiLCAidiIsICJmIiwgInAiLCAiYiIsICJpbXBvcnRfbm9kZV9wYXRoIiwgImltcG9ydF9ub2RlX2ZzIiwgIkR4ZlBhcnNlciIsICJ2IiwgImZzIiwgInBhdGgiLCAiZGIiLCAicGF0aCIsICJmcyJdCn0K
