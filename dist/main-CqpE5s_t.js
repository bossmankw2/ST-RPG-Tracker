import { $ as e, F as t, G as n, H as r, J as i, K as a, L as o, Q as s, R as c, U as l, V as u, W as d, Z as f, _ as p, et as m, f as h, g, i as _, m as v, n as y, nt as b, o as x, p as S, q as C, r as w, tt as T, v as ee, y as te, z as ne } from "./ChatLockStore-CWFN_dNE.js";
//#region node_modules/react/cjs/react.production.js
var re = /* @__PURE__ */ m(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function ee(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e, t) {
		return ee(e.type, t, e.props);
	}
	function ne(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var E = /\/+/g;
	function ie(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function ae(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function oe(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, oe(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ie(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(E, "$&/") + "/"), oe(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ne(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(E, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ie(a, u), c += oe(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ie(a, u++), c += oe(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return oe(ae(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function se(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return oe(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ce(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var D = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, le = {
		map: se,
		forEach: function(e, t, n) {
			se(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return se(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return se(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ne(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = le, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ee(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ee(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ne, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ce
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, D);
		} catch (e) {
			D(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.7";
})), E = /* @__PURE__ */ m(((e, t) => {
	t.exports = re();
})), ie = /* @__PURE__ */ m(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, ne());
		else {
			var t = n(l);
			t !== null && ie(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function ee() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function te() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ee());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ie(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ne() : S = !1;
			}
		}
	}
	var ne;
	if (typeof y == "function") ne = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), E = re.port2;
		re.port1.onmessage = te, ne = function() {
			E.postMessage(null);
		};
	} else ne = function() {
		_(te, 0);
	};
	function ie(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ie(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ne()))), r;
	}, e.unstable_shouldYield = ee, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), ae = /* @__PURE__ */ m(((e, t) => {
	t.exports = ie();
})), oe = /* @__PURE__ */ m(((e) => {
	var t = E();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = c(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = c(t.as, t.crossOrigin);
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.7";
})), se = /* @__PURE__ */ m(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = oe();
})), ce = /* @__PURE__ */ m(((e) => {
	var t = ae(), n = E(), r = se();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var f = Object.assign, p = Symbol.for("react.element"), m = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), g = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), C = Symbol.for("react.suspense_list"), w = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.memo_cache_sentinel"), ne = Symbol.iterator;
	function re(e) {
		return typeof e != "object" || !e ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ie = Symbol.for("react.client.reference");
	function oe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ie ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case g: return "Fragment";
			case v: return "Profiler";
			case _: return "StrictMode";
			case S: return "Suspense";
			case C: return "SuspenseList";
			case ee: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case h: return "Portal";
			case b: return e.displayName || "Context";
			case y: return (e._context.displayName || "Context") + ".Consumer";
			case x:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case w: return t = e.displayName || null, t === null ? oe(e.type) || "Memo" : t;
			case T:
				t = e._payload, e = e._init;
				try {
					return oe(e(t));
				} catch {}
		}
		return null;
	}
	var ce = Array.isArray, D = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, de = [], fe = -1;
	function pe(e) {
		return { current: e };
	}
	function O(e) {
		0 > fe || (e.current = de[fe], de[fe] = null, fe--);
	}
	function me(e, t) {
		fe++, de[fe] = e.current, e.current = t;
	}
	var he = pe(null), ge = pe(null), _e = pe(null), ve = pe(null);
	function ye(e, t) {
		switch (me(_e, t), me(ge, e), me(he, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		O(he), me(he, e);
	}
	function be() {
		O(he), O(ge), O(_e);
	}
	function xe(e) {
		e.memoizedState !== null && me(ve, e);
		var t = he.current, n = Hd(t, e.type);
		t !== n && (me(ge, e), me(he, n));
	}
	function Se(e) {
		ge.current === e && (O(he), O(ge)), ve.current === e && (O(ve), Qf._currentValue = ue);
	}
	var Ce, we;
	function Te(e) {
		if (Ce === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ce = t && t[1] || "", we = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Ce + e + we;
	}
	var Ee = !1;
	function De(e, t) {
		if (!e || Ee) return "";
		Ee = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ee = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Te(n) : "";
	}
	function Oe(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Te(e.type);
			case 16: return Te("Lazy");
			case 13: return e.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
			case 19: return Te("SuspenseList");
			case 0:
			case 15: return De(e.type, !1);
			case 11: return De(e.type.render, !1);
			case 1: return De(e.type, !0);
			case 31: return Te("Activity");
			default: return "";
		}
	}
	function ke(e) {
		try {
			var t = "", n = null;
			do
				t += Oe(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ae = Object.prototype.hasOwnProperty, je = t.unstable_scheduleCallback, Me = t.unstable_cancelCallback, Ne = t.unstable_shouldYield, Pe = t.unstable_requestPaint, Fe = t.unstable_now, Ie = t.unstable_getCurrentPriorityLevel, Le = t.unstable_ImmediatePriority, Re = t.unstable_UserBlockingPriority, ze = t.unstable_NormalPriority, Be = t.unstable_LowPriority, Ve = t.unstable_IdlePriority, He = t.log, Ue = t.unstable_setDisableYieldValue, We = null, k = null;
	function Ge(e) {
		if (typeof He == "function" && Ue(e), k && typeof k.setStrictMode == "function") try {
			k.setStrictMode(We, e);
		} catch {}
	}
	var Ke = Math.clz32 ? Math.clz32 : Ye, qe = Math.log, Je = Math.LN2;
	function Ye(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (qe(e) / Je | 0) | 0;
	}
	var Xe = 256, Ze = 262144, Qe = 4194304;
	function $e(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function et(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = $e(n))) : i = $e(o) : i = $e(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = $e(n))) : i = $e(o)) : i = $e(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function tt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function nt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function rt() {
		var e = Qe;
		return Qe <<= 1, !(Qe & 62914560) && (Qe = 4194304), e;
	}
	function it(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function at(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ot(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ke(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && st(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function st(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ke(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ct(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ke(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function lt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ut(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ut(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function dt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function ft() {
		var e = le.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function pt(e, t) {
		var n = le.p;
		try {
			return le.p = e, t();
		} finally {
			le.p = n;
		}
	}
	var mt = Math.random().toString(36).slice(2), ht = "__reactFiber$" + mt, gt = "__reactProps$" + mt, _t = "__reactContainer$" + mt, vt = "__reactEvents$" + mt, yt = "__reactListeners$" + mt, bt = "__reactHandles$" + mt, xt = "__reactResources$" + mt, St = "__reactMarker$" + mt;
	function Ct(e) {
		delete e[ht], delete e[gt], delete e[vt], delete e[yt], delete e[bt];
	}
	function wt(e) {
		var t = e[ht];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[_t] || n[ht]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[ht]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Tt(e) {
		if (e = e[ht] || e[_t]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Et(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Dt(e) {
		var t = e[xt];
		return t ||= e[xt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Ot(e) {
		e[St] = !0;
	}
	var kt = /* @__PURE__ */ new Set(), At = {};
	function jt(e, t) {
		Mt(e, t), Mt(e + "Capture", t);
	}
	function Mt(e, t) {
		for (At[e] = t, e = 0; e < t.length; e++) kt.add(t[e]);
	}
	var Nt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Pt = {}, Ft = {};
	function It(e) {
		return Ae.call(Ft, e) ? !0 : Ae.call(Pt, e) ? !1 : Nt.test(e) ? Ft[e] = !0 : (Pt[e] = !0, !1);
	}
	function Lt(e, t, n) {
		if (It(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Rt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function zt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Bt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Vt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ht(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Ut(e) {
		if (!e._valueTracker) {
			var t = Vt(e) ? "checked" : "value";
			e._valueTracker = Ht(e, t, "" + e[t]);
		}
	}
	function Wt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Vt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Gt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Kt = /[\n"\\]/g;
	function qt(e) {
		return e.replace(Kt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Jt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Xt(e, o, Bt(n)) : Xt(e, o, Bt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Bt(s) : e.removeAttribute("name");
	}
	function Yt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Ut(e);
				return;
			}
			n = n == null ? "" : "" + Bt(n), t = t == null ? n : "" + Bt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ut(e);
	}
	function Xt(e, t, n) {
		t === "number" && Gt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Zt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Bt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Qt(e, t, n) {
		if (t != null && (t = "" + Bt(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Bt(n);
	}
	function $t(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ce(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Bt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Ut(e);
	}
	function en(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var tn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function nn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || tn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function rn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && nn(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && nn(e, o, t[o]);
	}
	function an(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var on = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), sn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function cn(e) {
		return sn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function ln() {}
	var un = null;
	function dn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var fn = null, A = null;
	function pn(e) {
		var t = Tt(e);
		if (t && (e = t.stateNode)) {
			var n = e[gt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Jt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + qt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[gt] || null;
								if (!a) throw Error(i(90));
								Jt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Wt(r);
					}
					break a;
				case "textarea":
					Qt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Zt(e, !!n.multiple, t, !1);
			}
		}
	}
	var mn = !1;
	function hn(e, t, n) {
		if (mn) return e(t, n);
		mn = !0;
		try {
			return e(t);
		} finally {
			if (mn = !1, (fn !== null || A !== null) && (_u(), fn && (t = fn, e = A, A = fn = null, pn(t), e))) for (t = 0; t < e.length; t++) pn(e[t]);
		}
	}
	function gn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[gt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var _n = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), vn = !1;
	if (_n) try {
		var yn = {};
		Object.defineProperty(yn, "passive", { get: function() {
			vn = !0;
		} }), window.addEventListener("test", yn, yn), window.removeEventListener("test", yn, yn);
	} catch {
		vn = !1;
	}
	var bn = null, xn = null, Sn = null;
	function Cn() {
		if (Sn) return Sn;
		var e, t = xn, n = t.length, r, i = "value" in bn ? bn.value : bn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Sn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function wn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Tn() {
		return !0;
	}
	function En() {
		return !1;
	}
	function Dn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Tn : En, this.isPropagationStopped = En, this;
		}
		return f(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Tn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Tn);
			},
			persist: function() {},
			isPersistent: Tn
		}), t;
	}
	var On = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, kn = Dn(On), An = f({}, On, {
		view: 0,
		detail: 0
	}), jn = Dn(An), Mn, Nn, Pn, Fn = f({}, An, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Kn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Pn && (Pn && e.type === "mousemove" ? (Mn = e.screenX - Pn.screenX, Nn = e.screenY - Pn.screenY) : Nn = Mn = 0, Pn = e), Mn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Nn;
		}
	}), In = Dn(Fn), Ln = Dn(f({}, Fn, { dataTransfer: 0 })), Rn = Dn(f({}, An, { relatedTarget: 0 })), zn = Dn(f({}, On, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Bn = Dn(f({}, On, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Vn = Dn(f({}, On, { data: 0 })), Hn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Un = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Wn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Gn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Wn[e]) ? !!t[e] : !1;
	}
	function Kn() {
		return Gn;
	}
	var j = Dn(f({}, An, {
		key: function(e) {
			if (e.key) {
				var t = Hn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = wn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Un[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Kn,
		charCode: function(e) {
			return e.type === "keypress" ? wn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? wn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), qn = Dn(f({}, Fn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Jn = Dn(f({}, An, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Kn
	})), Yn = Dn(f({}, On, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Xn = Dn(f({}, Fn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Zn = Dn(f({}, On, {
		newState: 0,
		oldState: 0
	})), Qn = [
		9,
		13,
		27,
		32
	], $n = _n && "CompositionEvent" in window, er = null;
	_n && "documentMode" in document && (er = document.documentMode);
	var tr = _n && "TextEvent" in window && !er, nr = _n && (!$n || er && 8 < er && 11 >= er), M = " ", rr = !1;
	function ir(e, t) {
		switch (e) {
			case "keyup": return Qn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function ar(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var or = !1;
	function sr(e, t) {
		switch (e) {
			case "compositionend": return ar(t);
			case "keypress": return t.which === 32 ? (rr = !0, M) : null;
			case "textInput": return e = t.data, e === M && rr ? null : e;
			default: return null;
		}
	}
	function cr(e, t) {
		if (or) return e === "compositionend" || !$n && ir(e, t) ? (e = Cn(), Sn = xn = bn = null, or = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return nr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var lr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function ur(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!lr[e.type] : t === "textarea";
	}
	function dr(e, t, n, r) {
		fn ? A ? A.push(r) : A = [r] : fn = r, t = Td(t, "onChange"), 0 < t.length && (n = new kn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var fr = null, pr = null;
	function mr(e) {
		_d(e, 0);
	}
	function hr(e) {
		if (Wt(Et(e))) return e;
	}
	function gr(e, t) {
		if (e === "change") return t;
	}
	var _r = !1;
	if (_n) {
		var vr;
		if (_n) {
			var yr = "oninput" in document;
			if (!yr) {
				var br = document.createElement("div");
				br.setAttribute("oninput", "return;"), yr = typeof br.oninput == "function";
			}
			vr = yr;
		} else vr = !1;
		_r = vr && (!document.documentMode || 9 < document.documentMode);
	}
	function xr() {
		fr && (fr.detachEvent("onpropertychange", Sr), pr = fr = null);
	}
	function Sr(e) {
		if (e.propertyName === "value" && hr(pr)) {
			var t = [];
			dr(t, pr, e, dn(e)), hn(mr, t);
		}
	}
	function Cr(e, t, n) {
		e === "focusin" ? (xr(), fr = t, pr = n, fr.attachEvent("onpropertychange", Sr)) : e === "focusout" && xr();
	}
	function wr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return hr(pr);
	}
	function Tr(e, t) {
		if (e === "click") return hr(t);
	}
	function Er(e, t) {
		if (e === "input" || e === "change") return hr(t);
	}
	function Dr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Or = typeof Object.is == "function" ? Object.is : Dr;
	function kr(e, t) {
		if (Or(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ae.call(t, i) || !Or(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Ar(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function jr(e, t) {
		var n = Ar(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Ar(n);
		}
	}
	function Mr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Nr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Gt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Gt(e.document);
		}
		return t;
	}
	function Pr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Fr = _n && "documentMode" in document && 11 >= document.documentMode, Ir = null, Lr = null, Rr = null, zr = !1;
	function Br(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		zr || Ir == null || Ir !== Gt(r) || (r = Ir, "selectionStart" in r && Pr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Rr && kr(Rr, r) || (Rr = r, r = Td(Lr, "onSelect"), 0 < r.length && (t = new kn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Ir)));
	}
	function Vr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Hr = {
		animationend: Vr("Animation", "AnimationEnd"),
		animationiteration: Vr("Animation", "AnimationIteration"),
		animationstart: Vr("Animation", "AnimationStart"),
		transitionrun: Vr("Transition", "TransitionRun"),
		transitionstart: Vr("Transition", "TransitionStart"),
		transitioncancel: Vr("Transition", "TransitionCancel"),
		transitionend: Vr("Transition", "TransitionEnd")
	}, Ur = {}, Wr = {};
	_n && (Wr = document.createElement("div").style, "AnimationEvent" in window || (delete Hr.animationend.animation, delete Hr.animationiteration.animation, delete Hr.animationstart.animation), "TransitionEvent" in window || delete Hr.transitionend.transition);
	function Gr(e) {
		if (Ur[e]) return Ur[e];
		if (!Hr[e]) return e;
		var t = Hr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Wr) return Ur[e] = t[n];
		return e;
	}
	var Kr = Gr("animationend"), N = Gr("animationiteration"), qr = Gr("animationstart"), Jr = Gr("transitionrun"), P = Gr("transitionstart"), Yr = Gr("transitioncancel"), Xr = Gr("transitionend"), Zr = /* @__PURE__ */ new Map(), Qr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Qr.push("scrollEnd");
	function $r(e, t) {
		Zr.set(e, t), jt(t, [e]);
	}
	var ei = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ti = [], ni = 0, ri = 0;
	function ii() {
		for (var e = ni, t = ri = ni = 0; t < e;) {
			var n = ti[t];
			ti[t++] = null;
			var r = ti[t];
			ti[t++] = null;
			var i = ti[t];
			ti[t++] = null;
			var a = ti[t];
			if (ti[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ci(n, i, a);
		}
	}
	function ai(e, t, n, r) {
		ti[ni++] = e, ti[ni++] = t, ti[ni++] = n, ti[ni++] = r, ri |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function oi(e, t, n, r) {
		return ai(e, t, n, r), li(e);
	}
	function si(e, t) {
		return ai(e, null, null, t), li(e);
	}
	function ci(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ke(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function li(e) {
		if (50 < cu) throw cu = 0, lu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ui = {};
	function di(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function fi(e, t, n, r) {
		return new di(e, t, n, r);
	}
	function pi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function mi(e, t) {
		var n = e.alternate;
		return n === null ? (n = fi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function hi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function gi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") pi(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, he.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ee: return e = fi(31, n, t, a), e.elementType = ee, e.lanes = o, e;
			case g: return _i(n.children, a, o, t);
			case _:
				s = 8, a |= 24;
				break;
			case v: return e = fi(12, n, t, a | 2), e.elementType = v, e.lanes = o, e;
			case S: return e = fi(13, n, t, a), e.elementType = S, e.lanes = o, e;
			case C: return e = fi(19, n, t, a), e.elementType = C, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case b:
						s = 10;
						break a;
					case y:
						s = 9;
						break a;
					case x:
						s = 11;
						break a;
					case w:
						s = 14;
						break a;
					case T:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = fi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function _i(e, t, n, r) {
		return e = fi(7, e, r, t), e.lanes = n, e;
	}
	function vi(e, t, n) {
		return e = fi(6, e, null, t), e.lanes = n, e;
	}
	function yi(e) {
		var t = fi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function bi(e, t, n) {
		return t = fi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var xi = /* @__PURE__ */ new WeakMap();
	function Si(e, t) {
		if (typeof e == "object" && e) {
			var n = xi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ke(t)
			}, xi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ke(t)
		};
	}
	var Ci = [], wi = 0, Ti = null, Ei = 0, Di = [], Oi = 0, ki = null, Ai = 1, ji = "";
	function Mi(e, t) {
		Ci[wi++] = Ei, Ci[wi++] = Ti, Ti = e, Ei = t;
	}
	function Ni(e, t, n) {
		Di[Oi++] = Ai, Di[Oi++] = ji, Di[Oi++] = ki, ki = e;
		var r = Ai;
		e = ji;
		var i = 32 - Ke(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ke(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ai = 1 << 32 - Ke(t) + i | n << i | r, ji = a + e;
		} else Ai = 1 << a | n << i | r, ji = e;
	}
	function Pi(e) {
		e.return !== null && (Mi(e, 1), Ni(e, 1, 0));
	}
	function Fi(e) {
		for (; e === Ti;) Ti = Ci[--wi], Ci[wi] = null, Ei = Ci[--wi], Ci[wi] = null;
		for (; e === ki;) ki = Di[--Oi], Di[Oi] = null, ji = Di[--Oi], Di[Oi] = null, Ai = Di[--Oi], Di[Oi] = null;
	}
	function Ii(e, t) {
		Di[Oi++] = Ai, Di[Oi++] = ji, Di[Oi++] = ki, Ai = t.id, ji = t.overflow, ki = e;
	}
	var Li = null, Ri = null, zi = !1, Bi = null, Vi = !1, Hi = Error(i(519));
	function Ui(e) {
		throw Yi(Si(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Hi;
	}
	function Wi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ht] = e, t[gt] = r, n) {
			case "dialog":
				vd("cancel", t), vd("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				vd("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < hd.length; n++) vd(hd[n], t);
				break;
			case "source":
				vd("error", t);
				break;
			case "img":
			case "image":
			case "link":
				vd("error", t), vd("load", t);
				break;
			case "details":
				vd("toggle", t);
				break;
			case "input":
				vd("invalid", t), Yt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				vd("invalid", t);
				break;
			case "textarea": vd("invalid", t), $t(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || jd(t.textContent, n) ? (r.popover != null && (vd("beforetoggle", t), vd("toggle", t)), r.onScroll != null && vd("scroll", t), r.onScrollEnd != null && vd("scrollend", t), r.onClick != null && (t.onclick = ln), t = !0) : t = !1, t || Ui(e, !0);
	}
	function Gi(e) {
		for (Li = e.return; Li;) switch (Li.tag) {
			case 5:
			case 31:
			case 13:
				Vi = !1;
				return;
			case 27:
			case 3:
				Vi = !0;
				return;
			default: Li = Li.return;
		}
	}
	function Ki(e) {
		if (e !== Li) return !1;
		if (!zi) return Gi(e), zi = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && Ri && Ui(e), Gi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ri = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ri = uf(e);
		} else t === 27 ? (t = Ri, Zd(e.type) ? (e = lf, lf = null, Ri = e) : Ri = t) : Ri = Li ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function qi() {
		Ri = Li = null, zi = !1;
	}
	function Ji() {
		var e = Bi;
		return e !== null && (Jl === null ? Jl = e : Jl.push.apply(Jl, e), Bi = null), e;
	}
	function Yi(e) {
		Bi === null ? Bi = [e] : Bi.push(e);
	}
	var Xi = pe(null), Zi = null, Qi = null;
	function $i(e, t, n) {
		me(Xi, t._currentValue), t._currentValue = n;
	}
	function ea(e) {
		e._currentValue = Xi.current, O(Xi);
	}
	function ta(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function na(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ta(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ta(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function ra(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Or(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ve.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && na(t, e, n, r), t.flags |= 262144;
	}
	function ia(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Or(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function aa(e) {
		Zi = e, Qi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function oa(e) {
		return ca(Zi, e);
	}
	function sa(e, t) {
		return Zi === null && aa(e), ca(e, t);
	}
	function ca(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Qi === null) {
			if (e === null) throw Error(i(308));
			Qi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Qi = Qi.next = t;
		return n;
	}
	var la = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ua = t.unstable_scheduleCallback, da = t.unstable_NormalPriority, fa = {
		$$typeof: b,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function pa() {
		return {
			controller: new la(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ma(e) {
		e.refCount--, e.refCount === 0 && ua(da, function() {
			e.controller.abort();
		});
	}
	var ha = null, ga = 0, _a = 0, va = null;
	function ya(e, t) {
		if (ha === null) {
			var n = ha = [];
			ga = 0, _a = ld(), va = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ga++, t.then(ba, ba), t;
	}
	function ba() {
		if (--ga === 0 && ha !== null) {
			va !== null && (va.status = "fulfilled");
			var e = ha;
			ha = null, _a = 0, va = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function xa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Sa = D.S;
	D.S = function(e, t) {
		Zl = Fe(), typeof t == "object" && t && typeof t.then == "function" && ya(e, t), Sa !== null && Sa(e, t);
	};
	var Ca = pe(null);
	function wa() {
		var e = Ca.current;
		return e === null ? Pl.pooledCache : e;
	}
	function Ta(e, t) {
		t === null ? me(Ca, Ca.current) : me(Ca, t.pool);
	}
	function Ea() {
		var e = wa();
		return e === null ? null : {
			parent: fa._currentValue,
			pool: e
		};
	}
	var Da = Error(i(460)), Oa = Error(i(474)), ka = Error(i(542)), Aa = { then: function() {} };
	function ja(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ma(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ln, ln), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ia(e), e;
			default:
				if (typeof t.status == "string") t.then(ln, ln);
				else {
					if (e = Pl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ia(e), e;
				}
				throw Pa = t, Da;
		}
	}
	function Na(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Pa = e, Da) : e;
		}
	}
	var Pa = null;
	function Fa() {
		if (Pa === null) throw Error(i(459));
		var e = Pa;
		return Pa = null, e;
	}
	function Ia(e) {
		if (e === Da || e === ka) throw Error(i(483));
	}
	var La = null, Ra = 0;
	function za(e) {
		var t = Ra;
		return Ra += 1, La === null && (La = []), Ma(La, e, t);
	}
	function Ba(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function F(e, t) {
		throw t.$$typeof === p ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Va(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = mi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = vi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === g ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === T && Na(i) === t.type) ? (t = a(t, n.props), Ba(t, n), t.return = e, t) : (t = gi(n.type, n.key, n.props, null, e.mode, r), Ba(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = bi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = _i(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = vi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case m: return n = gi(t.type, t.key, t.props, null, e.mode, n), Ba(n, t), n.return = e, n;
					case h: return t = bi(t, e.mode, n), t.return = e, t;
					case T: return t = Na(t), f(e, t, n);
				}
				if (ce(t) || re(t)) return t = _i(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, za(t), n);
				if (t.$$typeof === b) return f(e, sa(e, t), n);
				F(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case m: return n.key === i ? l(e, t, n, r) : null;
					case h: return n.key === i ? u(e, t, n, r) : null;
					case T: return n = Na(n), p(e, t, n, r);
				}
				if (ce(n) || re(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, za(n), r);
				if (n.$$typeof === b) return p(e, t, sa(e, n), r);
				F(e, n);
			}
			return null;
		}
		function _(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case m: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case h: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case T: return r = Na(r), _(e, t, n, r, i);
				}
				if (ce(r) || re(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return _(e, t, n, za(r), i);
				if (r.$$typeof === b) return _(e, t, n, sa(t, r), i);
				F(t, r);
			}
			return null;
		}
		function v(i, a, s, c) {
			for (var l = null, u = null, d = a, m = a = 0, h = null; d !== null && m < s.length; m++) {
				d.index > m ? (h = d, d = null) : h = d.sibling;
				var g = p(i, d, s[m], c);
				if (g === null) {
					d === null && (d = h);
					break;
				}
				e && d && g.alternate === null && t(i, d), a = o(g, a, m), u === null ? l = g : u.sibling = g, u = g, d = h;
			}
			if (m === s.length) return n(i, d), zi && Mi(i, m), l;
			if (d === null) {
				for (; m < s.length; m++) d = f(i, s[m], c), d !== null && (a = o(d, a, m), u === null ? l = d : u.sibling = d, u = d);
				return zi && Mi(i, m), l;
			}
			for (d = r(d); m < s.length; m++) h = _(d, i, m, s[m], c), h !== null && (e && h.alternate !== null && d.delete(h.key === null ? m : h.key), a = o(h, a, m), u === null ? l = h : u.sibling = h, u = h);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), zi && Mi(i, m), l;
		}
		function y(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, m = s, h = s = 0, g = null, v = c.next(); m !== null && !v.done; h++, v = c.next()) {
				m.index > h ? (g = m, m = null) : g = m.sibling;
				var y = p(a, m, v.value, l);
				if (y === null) {
					m === null && (m = g);
					break;
				}
				e && m && y.alternate === null && t(a, m), s = o(y, s, h), d === null ? u = y : d.sibling = y, d = y, m = g;
			}
			if (v.done) return n(a, m), zi && Mi(a, h), u;
			if (m === null) {
				for (; !v.done; h++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
				return zi && Mi(a, h), u;
			}
			for (m = r(m); !v.done; h++, v = c.next()) v = _(m, a, h, v.value, l), v !== null && (e && v.alternate !== null && m.delete(v.key === null ? h : v.key), s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
			return e && m.forEach(function(e) {
				return t(a, e);
			}), zi && Mi(a, h), u;
		}
		function x(e, r, o, c) {
			if (typeof o == "object" && o && o.type === g && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case m:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === g) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === T && Na(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ba(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === g ? (c = _i(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = gi(o.type, o.key, o.props, null, e.mode, c), Ba(c, o), c.return = e, e = c);
						}
						return s(e);
					case h:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = bi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case T: return o = Na(o), x(e, r, o, c);
				}
				if (ce(o)) return v(e, r, o, c);
				if (re(o)) {
					if (l = re(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), y(e, r, o, c);
				}
				if (typeof o.then == "function") return x(e, r, za(o), c);
				if (o.$$typeof === b) return x(e, r, sa(e, o), c);
				F(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = vi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ra = 0;
				var i = x(e, t, n, r);
				return La = null, i;
			} catch (t) {
				if (t === Da || t === ka) throw t;
				var a = fi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ha = Va(!0), Ua = Va(!1), Wa = !1;
	function I(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ga(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ka(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function qa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Nl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = li(e), ci(e, null, n), t;
		}
		return ai(e, r, t, n), li(e);
	}
	function Ja(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	function L(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ya = !1;
	function Xa() {
		if (Ya) {
			var e = va;
			if (e !== null) throw e;
		}
	}
	function Za(e, t, n, r) {
		Ya = !1;
		var i = e.updateQueue;
		Wa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var p = s.lane & -536870913, m = p !== s.lane;
				if (m ? (Il & p) === p : (r & p) === p) {
					p !== 0 && p === _a && (Ya = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var h = e, g = s;
						p = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, p);
									break a;
								}
								d = h;
								break a;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, p = typeof h == "function" ? h.call(_, d, p) : h, p == null) break a;
								d = f({}, d, p);
								break a;
							case 2: Wa = !0;
						}
					}
					p = s.callback, p !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [p] : m.push(p));
				} else m = {
					lane: p,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= p;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Ul |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Qa(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function R(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Qa(n[e], t);
	}
	var $a = pe(null), eo = pe(0);
	function to(e, t) {
		e = Vl, me(eo, e), me($a, t), Vl = e | t.baseLanes;
	}
	function no() {
		me(eo, Vl), me($a, $a.current);
	}
	function ro() {
		Vl = eo.current, O($a), O(eo);
	}
	var io = pe(null), ao = null;
	function oo(e) {
		var t = e.alternate;
		me(uo, uo.current & 1), me(io, e), ao === null && (t === null || $a.current !== null || t.memoizedState !== null) && (ao = e);
	}
	function z(e) {
		me(uo, uo.current), me(io, e), ao === null && (ao = e);
	}
	function so(e) {
		e.tag === 22 ? (me(uo, uo.current), me(io, e), ao === null && (ao = e)) : co(e);
	}
	function co() {
		me(uo, uo.current), me(io, io.current);
	}
	function lo(e) {
		O(io), ao === e && (ao = null), O(uo);
	}
	var uo = pe(0);
	function fo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var po = 0, B = null, mo = null, ho = null, go = !1, _o = !1, vo = !1, yo = 0, bo = 0, xo = null, V = 0;
	function So() {
		throw Error(i(321));
	}
	function Co(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Or(e[n], t[n])) return !1;
		return !0;
	}
	function wo(e, t, n, r, i, a) {
		return po = a, B = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? Ls : Rs, vo = !1, a = n(r, i), vo = !1, _o && (a = Eo(t, n, r, i)), To(e), a;
	}
	function To(e) {
		D.H = Is;
		var t = mo !== null && mo.next !== null;
		if (po = 0, ho = mo = B = null, go = !1, bo = 0, xo = null, t) throw Error(i(300));
		e === null || ec || (e = e.dependencies, e !== null && ia(e) && (ec = !0));
	}
	function Eo(e, t, n, r) {
		B = e;
		var a = 0;
		do {
			if (_o && (xo = null), bo = 0, _o = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ho = mo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			D.H = zs, o = t(n, r);
		} while (_o);
		return o;
	}
	function H() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? No(t) : t, e = e.useState()[0], (mo === null ? null : mo.memoizedState) !== e && (B.flags |= 1024), t;
	}
	function Do() {
		var e = yo !== 0;
		return yo = 0, e;
	}
	function Oo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ko(e) {
		if (go) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			go = !1;
		}
		po = 0, ho = mo = B = null, _o = !1, bo = yo = 0, xo = null;
	}
	function Ao() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ho === null ? B.memoizedState = ho = e : ho = ho.next = e, ho;
	}
	function jo() {
		if (mo === null) {
			var e = B.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = mo.next;
		var t = ho === null ? B.memoizedState : ho.next;
		if (t !== null) ho = t, mo = e;
		else {
			if (e === null) throw B.alternate === null ? Error(i(467)) : Error(i(310));
			mo = e, e = {
				memoizedState: mo.memoizedState,
				baseState: mo.baseState,
				baseQueue: mo.baseQueue,
				queue: mo.queue,
				next: null
			}, ho === null ? B.memoizedState = ho = e : ho = ho.next = e;
		}
		return ho;
	}
	function Mo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function No(e) {
		var t = bo;
		return bo += 1, xo === null && (xo = []), e = Ma(xo, e, t), t = B, (ho === null ? t.memoizedState : ho.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Ls : Rs), e;
	}
	function Po(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return No(e);
			if (e.$$typeof === b) return oa(e);
		}
		throw Error(i(438, String(e)));
	}
	function Fo(e) {
		var t = null, n = B.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = B.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Mo(), B.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = te;
		return t.index++, n;
	}
	function Io(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Lo(e) {
		return Ro(jo(), mo, e);
	}
	function Ro(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (po & f) === f : (Il & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === _a && (d = !0);
					else if ((po & p) === p) {
						u = u.next, p === _a && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, B.lanes |= p, Ul |= p;
					f = u.action, vo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, B.lanes |= f, Ul |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Or(o, e.memoizedState) && (ec = !0, d && (n = va, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function zo(e) {
		var t = jo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Or(o, t.memoizedState) || (ec = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Bo(e, t, n) {
		var r = B, a = jo(), o = zi;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Or((mo || a).memoizedState, n);
		if (s && (a.memoizedState = n, ec = !0), a = a.queue, us(Uo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || ho !== null && ho.memoizedState.tag & 1) {
			if (r.flags |= 2048, as(9, { destroy: void 0 }, Ho.bind(null, r, a, n, t), null), Pl === null) throw Error(i(349));
			o || po & 127 || Vo(r, t, n);
		}
		return n;
	}
	function Vo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = B.updateQueue, t === null ? (t = Mo(), B.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ho(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Wo(t) && Go(e);
	}
	function Uo(e, t, n) {
		return n(function() {
			Wo(t) && Go(e);
		});
	}
	function Wo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Or(e, n);
		} catch {
			return !0;
		}
	}
	function Go(e) {
		var t = si(e, 2);
		t !== null && fu(t, e, 2);
	}
	function Ko(e) {
		var t = Ao();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), vo) {
				Ge(!0);
				try {
					n();
				} finally {
					Ge(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Io,
			lastRenderedState: e
		}, t;
	}
	function qo(e, t, n, r) {
		return e.baseState = n, Ro(e, mo, typeof r == "function" ? r : Io);
	}
	function Jo(e, t, n, r, a) {
		if (W(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			D.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Yo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Yo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), Xo(e, t, s);
			} catch (n) {
				Qo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), Xo(e, t, a);
		} catch (n) {
			Qo(e, t, n);
		}
	}
	function Xo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Zo(e, t, n);
		}, function(n) {
			return Qo(e, t, n);
		}) : Zo(e, t, n);
	}
	function Zo(e, t, n) {
		t.status = "fulfilled", t.value = n, $o(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yo(e, n)));
	}
	function Qo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, $o(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function $o(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function es(e, t) {
		return t;
	}
	function ts(e, t) {
		if (zi) {
			var n = Pl.formState;
			if (n !== null) {
				a: {
					var r = B;
					if (zi) {
						if (Ri) {
							b: {
								for (var i = Ri, a = Vi; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = cf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Ri = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ui(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Ao(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: es,
			lastRenderedState: t
		}, n.queue = r, n = Ms.bind(null, B, r), r.dispatch = n, r = Ko(!1), a = Ps.bind(null, B, !1, r.queue), r = Ao(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Jo.bind(null, B, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function U(e) {
		return ns(jo(), mo, e);
	}
	function ns(e, t, n) {
		if (t = Ro(e, t, es)[0], e = Lo(Io)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = No(t);
		} catch (e) {
			throw e === Da ? ka : e;
		}
		else r = t;
		t = jo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (B.flags |= 2048, as(9, { destroy: void 0 }, rs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function rs(e, t) {
		e.action = t;
	}
	function is(e) {
		var t = jo(), n = mo;
		if (n !== null) return ns(t, n, e);
		jo(), t = t.memoizedState, n = jo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function as(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = B.updateQueue, t === null && (t = Mo(), B.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function os() {
		return jo().memoizedState;
	}
	function ss(e, t, n, r) {
		var i = Ao();
		B.flags |= e, i.memoizedState = as(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function cs(e, t, n, r) {
		var i = jo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		mo !== null && r !== null && Co(r, mo.memoizedState.deps) ? i.memoizedState = as(t, a, n, r) : (B.flags |= e, i.memoizedState = as(1 | t, a, n, r));
	}
	function ls(e, t) {
		ss(8390656, 8, e, t);
	}
	function us(e, t) {
		cs(2048, 8, e, t);
	}
	function ds(e) {
		B.flags |= 4;
		var t = B.updateQueue;
		if (t === null) t = Mo(), B.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function fs(e) {
		var t = jo().memoizedState;
		return ds({
			ref: t,
			nextImpl: e
		}), function() {
			if (Nl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ps(e, t) {
		return cs(4, 2, e, t);
	}
	function ms(e, t) {
		return cs(4, 4, e, t);
	}
	function hs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function gs(e, t, n) {
		n = n == null ? null : n.concat([e]), cs(4, 4, hs.bind(null, t, e), n);
	}
	function _s() {}
	function vs(e, t) {
		var n = jo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Co(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ys(e, t) {
		var n = jo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Co(t, r[1])) return r[0];
		if (r = e(), vo) {
			Ge(!0);
			try {
				e();
			} finally {
				Ge(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function bs(e, t, n) {
		return n === void 0 || po & 1073741824 && !(Il & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = du(), B.lanes |= e, Ul |= e, n);
	}
	function xs(e, t, n, r) {
		return Or(n, t) ? n : $a.current === null ? !(po & 42) || po & 1073741824 && !(Il & 261930) ? (ec = !0, e.memoizedState = n) : (e = du(), B.lanes |= e, Ul |= e, t) : (e = bs(e, n, r), Or(e, t) || (ec = !0), e);
	}
	function Ss(e, t, n, r, i) {
		var a = le.p;
		le.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		D.T = s, Ps(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ns(e, t, xa(c, r), uu(e)) : Ns(e, t, r, uu(e));
		} catch (n) {
			Ns(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, uu());
		} finally {
			le.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function Cs() {}
	function ws(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Ts(e).queue;
		Ss(e, a, t, ue, n === null ? Cs : function() {
			return Es(e), n(r);
		});
	}
	function Ts(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ue,
			baseState: ue,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Io,
				lastRenderedState: ue
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Io,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Es(e) {
		var t = Ts(e);
		t.next === null && (t = e.alternate.memoizedState), Ns(e, t.next.queue, {}, uu());
	}
	function Ds() {
		return oa(Qf);
	}
	function Os() {
		return jo().memoizedState;
	}
	function ks() {
		return jo().memoizedState;
	}
	function As(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = uu();
					e = Ka(n);
					var r = qa(t, e, n);
					r !== null && (fu(r, t, n), Ja(r, t, n)), t = { cache: pa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function js(e, t, n) {
		var r = uu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, W(e) ? G(t, n) : (n = oi(e, t, n, r), n !== null && (fu(n, e, r), Fs(n, t, r)));
	}
	function Ms(e, t, n) {
		Ns(e, t, n, uu());
	}
	function Ns(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (W(e)) G(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Or(s, o)) return ai(e, t, i, 0), Pl === null && ii(), !1;
			} catch {}
			if (n = oi(e, t, i, r), n !== null) return fu(n, e, r), Fs(n, t, r), !0;
		}
		return !1;
	}
	function Ps(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: ld(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, W(e)) {
			if (t) throw Error(i(479));
		} else t = oi(e, n, r, 2), t !== null && fu(t, e, 2);
	}
	function W(e) {
		var t = e.alternate;
		return e === B || t !== null && t === B;
	}
	function G(e, t) {
		_o = go = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Fs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	var Is = {
		readContext: oa,
		use: Po,
		useCallback: So,
		useContext: So,
		useEffect: So,
		useImperativeHandle: So,
		useLayoutEffect: So,
		useInsertionEffect: So,
		useMemo: So,
		useReducer: So,
		useRef: So,
		useState: So,
		useDebugValue: So,
		useDeferredValue: So,
		useTransition: So,
		useSyncExternalStore: So,
		useId: So,
		useHostTransitionStatus: So,
		useFormState: So,
		useActionState: So,
		useOptimistic: So,
		useMemoCache: So,
		useCacheRefresh: So
	};
	Is.useEffectEvent = So;
	var Ls = {
		readContext: oa,
		use: Po,
		useCallback: function(e, t) {
			return Ao().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: oa,
		useEffect: ls,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ss(4194308, 4, hs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ss(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ss(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Ao();
			t = t === void 0 ? null : t;
			var r = e();
			if (vo) {
				Ge(!0);
				try {
					e();
				} finally {
					Ge(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Ao();
			if (n !== void 0) {
				var i = n(t);
				if (vo) {
					Ge(!0);
					try {
						n(t);
					} finally {
						Ge(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = js.bind(null, B, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Ao();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ko(e);
			var t = e.queue, n = Ms.bind(null, B, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: _s,
		useDeferredValue: function(e, t) {
			return bs(Ao(), e, t);
		},
		useTransition: function() {
			var e = Ko(!1);
			return e = Ss.bind(null, B, e.queue, !0, !1), Ao().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = B, a = Ao();
			if (zi) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Pl === null) throw Error(i(349));
				Il & 127 || Vo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ls(Uo.bind(null, r, o, e), [e]), r.flags |= 2048, as(9, { destroy: void 0 }, Ho.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Ao(), t = Pl.identifierPrefix;
			if (zi) {
				var n = ji, r = Ai;
				n = (r & ~(1 << 32 - Ke(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = yo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = V++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ds,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: function(e) {
			var t = Ao();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ps.bind(null, B, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Fo,
		useCacheRefresh: function() {
			return Ao().memoizedState = As.bind(null, B);
		},
		useEffectEvent: function(e) {
			var t = Ao(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Nl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Rs = {
		readContext: oa,
		use: Po,
		useCallback: vs,
		useContext: oa,
		useEffect: us,
		useImperativeHandle: gs,
		useInsertionEffect: ps,
		useLayoutEffect: ms,
		useMemo: ys,
		useReducer: Lo,
		useRef: os,
		useState: function() {
			return Lo(Io);
		},
		useDebugValue: _s,
		useDeferredValue: function(e, t) {
			return xs(jo(), mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Lo(Io)[0], t = jo().memoizedState;
			return [typeof e == "boolean" ? e : No(e), t];
		},
		useSyncExternalStore: Bo,
		useId: Os,
		useHostTransitionStatus: Ds,
		useFormState: U,
		useActionState: U,
		useOptimistic: function(e, t) {
			return qo(jo(), mo, e, t);
		},
		useMemoCache: Fo,
		useCacheRefresh: ks
	};
	Rs.useEffectEvent = fs;
	var zs = {
		readContext: oa,
		use: Po,
		useCallback: vs,
		useContext: oa,
		useEffect: us,
		useImperativeHandle: gs,
		useInsertionEffect: ps,
		useLayoutEffect: ms,
		useMemo: ys,
		useReducer: zo,
		useRef: os,
		useState: function() {
			return zo(Io);
		},
		useDebugValue: _s,
		useDeferredValue: function(e, t) {
			var n = jo();
			return mo === null ? bs(n, e, t) : xs(n, mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = zo(Io)[0], t = jo().memoizedState;
			return [typeof e == "boolean" ? e : No(e), t];
		},
		useSyncExternalStore: Bo,
		useId: Os,
		useHostTransitionStatus: Ds,
		useFormState: is,
		useActionState: is,
		useOptimistic: function(e, t) {
			var n = jo();
			return mo === null ? (n.baseState = e, [e, n.queue.dispatch]) : qo(n, mo, e, t);
		},
		useMemoCache: Fo,
		useCacheRefresh: ks
	};
	zs.useEffectEvent = fs;
	function Bs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : f({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Vs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = uu(), i = Ka(r);
			i.payload = t, n != null && (i.callback = n), t = qa(e, i, r), t !== null && (fu(t, e, r), Ja(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = uu(), i = Ka(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = qa(e, i, r), t !== null && (fu(t, e, r), Ja(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = uu(), r = Ka(n);
			r.tag = 2, t != null && (r.callback = t), t = qa(e, r, n), t !== null && (fu(t, e, n), Ja(t, e, n));
		}
	};
	function Hs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !kr(n, r) || !kr(i, a) : !0;
	}
	function Us(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Vs.enqueueReplaceState(t, t.state, null);
	}
	function Ws(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = f({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Gs(e) {
		ei(e);
	}
	function Ks(e) {
		console.error(e);
	}
	function qs(e) {
		ei(e);
	}
	function Js(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ys(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Xs(e, t, n) {
		return n = Ka(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Js(e, t);
		}, n;
	}
	function K(e) {
		return e = Ka(e), e.tag = 3, e;
	}
	function Zs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ys(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ys(t, n, r), typeof i != "function" && (eu === null ? eu = new Set([this]) : eu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Qs(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ra(t, n, a, !0), n = io.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return ao === null ? wu() : n.alternate === null && Hl === 0 && (Hl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Aa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Uu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Aa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Uu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Uu(e, r, a), wu(), !1;
		}
		if (zi) return t = io.current, t === null ? (r !== Hi && (t = Error(i(423), { cause: r }), Yi(Si(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Si(r, n), a = Xs(e.stateNode, r, a), L(e, a), Hl !== 4 && (Hl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Hi && (e = Error(i(422), { cause: r }), Yi(Si(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Si(o, n), ql === null ? ql = [o] : ql.push(o), Hl !== 4 && (Hl = 2), t === null) return !0;
		r = Si(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Xs(n.stateNode, r, e), L(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (eu === null || !eu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = K(a), Zs(a, e, n, r), L(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var $s = Error(i(461)), ec = !1;
	function tc(e, t, n, r) {
		t.child = e === null ? Ua(t, null, n, r) : Ha(t, e.child, n, r);
	}
	function q(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return aa(t), r = wo(e, t, n, o, a, i), s = Do(), e !== null && !ec ? (Oo(e, t, i), Tc(e, t, i)) : (zi && s && Pi(t), t.flags |= 1, tc(e, t, r, i), t.child);
	}
	function nc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !pi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, rc(e, t, a, r, i)) : (e = gi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Ec(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? kr : n, n(o, r) && e.ref === t.ref) return Tc(e, t, i);
		}
		return t.flags |= 1, e = mi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function rc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (kr(a, r) && e.ref === t.ref) if (ec = !1, t.pendingProps = r = a, Ec(e, i)) e.flags & 131072 && (ec = !0);
			else return t.lanes = e.lanes, Tc(e, t, i);
		}
		return dc(e, t, n, r, i);
	}
	function ic(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return oc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ta(t, a === null ? null : a.cachePool), a === null ? no() : to(t, a), so(t);
			else return r = t.lanes = 536870912, oc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ta(t, null), no(), co(t)) : (Ta(t, a.cachePool), to(t, a), co(t), t.memoizedState = null);
		return tc(e, t, i, n), t.child;
	}
	function ac(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function oc(e, t, n, r, i) {
		var a = wa();
		return a = a === null ? null : {
			parent: fa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ta(t, null), no(), so(t), e !== null && ra(e, t, r, !0), t.childLanes = i, null;
	}
	function sc(e, t) {
		return t = bc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function cc(e, t, n) {
		return Ha(t, e.child, null, n), e = sc(t, t.pendingProps), e.flags |= 2, lo(t), t.memoizedState = null, e;
	}
	function lc(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (zi) {
				if (r.mode === "hidden") return e = sc(t, r), t.lanes = 536870912, ac(null, e);
				if (z(t), (e = Ri) ? (e = rf(e, Vi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ki === null ? null : {
						id: Ai,
						overflow: ji
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = yi(e), n.return = t, t.child = n, Li = t, Ri = null)) : e = null, e === null) throw Ui(t);
				return t.lanes = 536870912, null;
			}
			return sc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (z(t), a) if (t.flags & 256) t.flags &= -257, t = cc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (ec || ra(e, t, n, !1), a = (n & e.childLanes) !== 0, ec || a) {
				if (r = Pl, r !== null && (s = lt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, si(e, s), fu(r, e, s), $s;
				wu(), t = cc(e, t, n);
			} else e = o.treeContext, Ri = cf(s.nextSibling), Li = t, zi = !0, Bi = null, Vi = !1, e !== null && Ii(t, e), t = sc(t, r), t.flags |= 4096;
			return t;
		}
		return e = mi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function uc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function dc(e, t, n, r, i) {
		return aa(t), n = wo(e, t, n, r, void 0, i), r = Do(), e !== null && !ec ? (Oo(e, t, i), Tc(e, t, i)) : (zi && r && Pi(t), t.flags |= 1, tc(e, t, n, i), t.child);
	}
	function fc(e, t, n, r, i, a) {
		return aa(t), t.updateQueue = null, n = Eo(t, r, n, i), To(e), r = Do(), e !== null && !ec ? (Oo(e, t, a), Tc(e, t, a)) : (zi && r && Pi(t), t.flags |= 1, tc(e, t, n, a), t.child);
	}
	function pc(e, t, n, r, i) {
		if (aa(t), t.stateNode === null) {
			var a = ui, o = n.contextType;
			typeof o == "object" && o && (a = oa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Vs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, I(t), o = n.contextType, a.context = typeof o == "object" && o ? oa(o) : ui, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Bs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Vs.enqueueReplaceState(a, a.state, null), Za(t, r, a, i), Xa(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ws(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ui, typeof u == "object" && u && (o = oa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Us(t, a, r, o), Wa = !1;
			var f = t.memoizedState;
			a.state = f, Za(t, r, a, i), Xa(), l = t.memoizedState, s || f !== l || Wa ? (typeof d == "function" && (Bs(t, n, d, r), l = t.memoizedState), (c = Wa || Hs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ga(e, t), o = t.memoizedProps, u = Ws(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ui, typeof l == "object" && l && (c = oa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Us(t, a, r, c), Wa = !1, f = t.memoizedState, a.state = f, Za(t, r, a, i), Xa();
			var p = t.memoizedState;
			o !== d || f !== p || Wa || e !== null && e.dependencies !== null && ia(e.dependencies) ? (typeof s == "function" && (Bs(t, n, s, r), p = t.memoizedState), (u = Wa || Hs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ia(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, uc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ha(t, e.child, null, i), t.child = Ha(t, null, n, i)) : tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Tc(e, t, i), e;
	}
	function mc(e, t, n, r) {
		return qi(), t.flags |= 256, tc(e, t, n, r), t.child;
	}
	var hc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function gc(e) {
		return {
			baseLanes: e,
			cachePool: Ea()
		};
	}
	function _c(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Kl), e;
	}
	function vc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (uo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (zi) {
				if (a ? oo(t) : co(t), (e = Ri) ? (e = rf(e, Vi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ki === null ? null : {
						id: Ai,
						overflow: ji
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = yi(e), n.return = t, t.child = n, Li = t, Ri = null)) : e = null, e === null) throw Ui(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (co(t), a = t.mode, c = bc({
				mode: "hidden",
				children: c
			}, a), r = _i(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = gc(n), r.childLanes = _c(e, s, n), t.memoizedState = hc, ac(null, r)) : (oo(t), yc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (oo(t), t.flags &= -257, t = xc(e, t, n)) : t.memoizedState === null ? (co(t), c = r.fallback, a = t.mode, r = bc({
				mode: "visible",
				children: r.children
			}, a), c = _i(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ha(t, e.child, null, n), r = t.child, r.memoizedState = gc(n), r.childLanes = _c(e, s, n), t.memoizedState = hc, t = ac(null, r)) : (co(t), t.child = e.child, t.flags |= 128, t = null);
			else if (oo(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Yi({
					value: r,
					source: null,
					stack: null
				}), t = xc(e, t, n);
			} else if (ec || ra(e, t, n, !1), s = (n & e.childLanes) !== 0, ec || s) {
				if (s = Pl, s !== null && (r = lt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, si(e, r), fu(s, e, r), $s;
				af(c) || wu(), t = xc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Ri = cf(c.nextSibling), Li = t, zi = !0, Bi = null, Vi = !1, e !== null && Ii(t, e), t = yc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (co(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = mi(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = _i(c, a, n, null), c.flags |= 2) : c = mi(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, ac(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = gc(n) : (a = c.cachePool, a === null ? a = Ea() : (l = fa._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = _c(e, s, n), t.memoizedState = hc, ac(e.child, r)) : (oo(t), n = e.child, e = n.sibling, n = mi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function yc(e, t) {
		return t = bc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function bc(e, t) {
		return e = fi(22, e, null, t), e.lanes = 0, e;
	}
	function xc(e, t, n) {
		return Ha(t, e.child, null, n), e = yc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Sc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ta(e.return, t, n);
	}
	function Cc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function wc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = uo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, me(uo, o), tc(e, t, r, n), r = zi ? Ei : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Sc(e, n, t);
			else if (e.tag === 19) Sc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && fo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Cc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && fo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Cc(t, !0, n, null, a, r);
				break;
			case "together":
				Cc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Tc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Ul |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (ra(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = mi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = mi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Ec(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && ia(e))) : !0;
	}
	function Dc(e, t, n) {
		switch (t.tag) {
			case 3:
				ye(t, t.stateNode.containerInfo), $i(t, fa, e.memoizedState.cache), qi();
				break;
			case 27:
			case 5:
				xe(t);
				break;
			case 4:
				ye(t, t.stateNode.containerInfo);
				break;
			case 10:
				$i(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, z(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (oo(t), e = Tc(e, t, n), e === null ? null : e.sibling) : vc(e, t, n) : (oo(t), t.flags |= 128, null);
				oo(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (ra(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return wc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), me(uo, uo.current), r) break;
				return null;
			case 22: return t.lanes = 0, ic(e, t, n, t.pendingProps);
			case 24: $i(t, fa, e.memoizedState.cache);
		}
		return Tc(e, t, n);
	}
	function Oc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) ec = !0;
		else {
			if (!Ec(e, n) && !(t.flags & 128)) return ec = !1, Dc(e, t, n);
			ec = !!(e.flags & 131072);
		}
		else ec = !1, zi && t.flags & 1048576 && Ni(t, Ei, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Na(t.elementType), t.type = e, typeof e == "function") pi(e) ? (r = Ws(e, r), t.tag = 1, t = pc(null, t, e, r, n)) : (t.tag = 0, t = dc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === x) {
								t.tag = 11, t = q(null, t, e, r, n);
								break a;
							} else if (a === w) {
								t.tag = 14, t = nc(null, t, e, r, n);
								break a;
							}
						}
						throw t = oe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return dc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Ws(r, t.pendingProps), pc(e, t, r, a, n);
			case 3:
				a: {
					if (ye(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ga(e, t), Za(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, $i(t, fa, r), r !== o.cache && na(t, [fa], n, !0), Xa(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = mc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = Si(Error(i(424)), t), Yi(a), t = mc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Ri = cf(e.firstChild), Li = t, zi = !0, Bi = null, Vi = !0, n = Ua(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (qi(), r === a) {
							t = Tc(e, t, n);
							break a;
						}
						tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return uc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : zi || (n = t.type, e = t.pendingProps, r = Bd(_e.current).createElement(n), r[ht] = t, r[gt] = e, Pd(r, n, e), Ot(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return xe(t), e === null && zi && (r = t.stateNode = ff(t.type, t.pendingProps, _e.current), Li = t, Vi = !0, a = Ri, Zd(t.type) ? (lf = a, Ri = cf(r.firstChild)) : Ri = a), tc(e, t, t.pendingProps.children, n), uc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && zi && ((a = r = Ri) && (r = tf(r, t.type, t.pendingProps, Vi), r === null ? a = !1 : (t.stateNode = r, Li = t, Ri = cf(r.firstChild), Vi = !1, a = !0)), a || Ui(t)), xe(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = wo(e, t, H, null, null, n), Qf._currentValue = a), uc(e, t), tc(e, t, r, n), t.child;
			case 6: return e === null && zi && ((e = n = Ri) && (n = nf(n, t.pendingProps, Vi), n === null ? e = !1 : (t.stateNode = n, Li = t, Ri = null, e = !0)), e || Ui(t)), null;
			case 13: return vc(e, t, n);
			case 4: return ye(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ha(t, null, r, n) : tc(e, t, r, n), t.child;
			case 11: return q(e, t, t.type, t.pendingProps, n);
			case 7: return tc(e, t, t.pendingProps, n), t.child;
			case 8: return tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, $i(t, t.type, r.value), tc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, aa(t), a = oa(a), r = r(a), t.flags |= 1, tc(e, t, r, n), t.child;
			case 14: return nc(e, t, t.type, t.pendingProps, n);
			case 15: return rc(e, t, t.type, t.pendingProps, n);
			case 19: return wc(e, t, n);
			case 31: return lc(e, t, n);
			case 22: return ic(e, t, n, t.pendingProps);
			case 24: return aa(t), r = oa(fa), e === null ? (a = wa(), a === null && (a = Pl, o = pa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, I(t), $i(t, fa, a)) : ((e.lanes & n) !== 0 && (Ga(e, t), Za(t, null, null, n), Xa()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, $i(t, fa, r), r !== a.cache && na(t, [fa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), $i(t, fa, r))), tc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function kc(e) {
		e.flags |= 4;
	}
	function J(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (xu()) e.flags |= 8192;
			else throw Pa = Aa, Oa;
		} else e.flags &= -16777217;
	}
	function Ac(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (xu()) e.flags |= 8192;
		else throw Pa = Aa, Oa;
	}
	function jc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : rt(), e.lanes |= t, $ |= t);
	}
	function Mc(e, t) {
		if (!zi) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Nc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Pc(e, t, n) {
		var r = t.pendingProps;
		switch (Fi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Nc(t), null;
			case 1: return Nc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ea(fa), be(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ki(t) ? kc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ji())), Nc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (kc(t), o === null ? (Nc(t), J(t, a, null, r, n)) : (Nc(t), Ac(t, o))) : o ? o === e.memoizedState ? (Nc(t), t.flags &= -16777217) : (kc(t), Nc(t), Ac(t, o)) : (e = e.memoizedProps, e !== r && kc(t), Nc(t), J(t, a, e, r, n)), null;
			case 27:
				if (Se(t), n = _e.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && kc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Nc(t), null;
					}
					e = he.current, Ki(t) ? Wi(t, e) : (e = ff(a, r, n), t.stateNode = e, kc(t));
				}
				return Nc(t), null;
			case 5:
				if (Se(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && kc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Nc(t), null;
					}
					if (o = he.current, Ki(t)) Wi(t, o);
					else {
						var s = Bd(_e.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[ht] = t, o[gt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Pd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && kc(t);
					}
				}
				return Nc(t), J(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && kc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = _e.current, Ki(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Li, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[ht] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || jd(e.nodeValue, n)), e || Ui(t, !0);
					} else e = Bd(e).createTextNode(r), e[ht] = t, t.stateNode = e;
				}
				return Nc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ki(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[ht] = t;
						} else qi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Nc(t), e = !1;
					} else n = Ji(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Nc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ki(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[ht] = t;
						} else qi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Nc(t), a = !1;
					} else a = Ji(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
				}
				return lo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), jc(t, t.updateQueue), Nc(t), null);
			case 4: return be(), e === null && xd(t.stateNode.containerInfo), Nc(t), null;
			case 10: return ea(t.type), Nc(t), null;
			case 19:
				if (O(uo), r = t.memoizedState, r === null) return Nc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Mc(r, !1);
				else {
					if (Hl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = fo(e), o !== null) {
							for (t.flags |= 128, Mc(r, !1), e = o.updateQueue, t.updateQueue = e, jc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) hi(n, e), n = n.sibling;
							return me(uo, uo.current & 1 | 2), zi && Mi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && Fe() > Ql && (t.flags |= 128, a = !0, Mc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = fo(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, jc(t, e), Mc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !zi) return Nc(t), null;
					} else 2 * Fe() - r.renderingStartTime > Ql && n !== 536870912 && (t.flags |= 128, a = !0, Mc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Nc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Fe(), e.sibling = null, n = uo.current, me(uo, a ? n & 1 | 2 : n & 1), zi && Mi(t, r.treeForkCount), e);
			case 22:
			case 23: return lo(t), ro(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Nc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Nc(t), n = t.updateQueue, n !== null && jc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && O(Ca), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ea(fa), Nc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Fc(e, t) {
		switch (Fi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ea(fa), be(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Se(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (lo(t), t.alternate === null) throw Error(i(340));
					qi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (lo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					qi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return O(uo), null;
			case 4: return be(), null;
			case 10: return ea(t.type), null;
			case 22:
			case 23: return lo(t), ro(), e !== null && O(Ca), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ea(fa), null;
			case 25: return null;
			default: return null;
		}
	}
	function Ic(e, t) {
		switch (Fi(t), t.tag) {
			case 3:
				ea(fa), be();
				break;
			case 26:
			case 27:
			case 5:
				Se(t);
				break;
			case 4:
				be();
				break;
			case 31:
				t.memoizedState !== null && lo(t);
				break;
			case 13:
				lo(t);
				break;
			case 19:
				O(uo);
				break;
			case 10:
				ea(t.type);
				break;
			case 22:
			case 23:
				lo(t), ro(), e !== null && O(Ca);
				break;
			case 24: ea(fa);
		}
	}
	function Lc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Hu(t, t.return, e);
		}
	}
	function Rc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Hu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Hu(t, t.return, e);
		}
	}
	function zc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				R(t, n);
			} catch (t) {
				Hu(e, e.return, t);
			}
		}
	}
	function Bc(e, t, n) {
		n.props = Ws(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Hu(e, t, n);
		}
	}
	function Y(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Hu(e, t, n);
		}
	}
	function Vc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Hu(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Hu(e, t, n);
		}
		else n.current = null;
	}
	function Hc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Hu(e, e.return, t);
		}
	}
	function Uc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[gt] = t;
		} catch (t) {
			Hu(e, e.return, t);
		}
	}
	function Wc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Gc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Wc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Kc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ln));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling;
	}
	function qc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (qc(e, t, n), e = e.sibling; e !== null;) qc(e, t, n), e = e.sibling;
	}
	function Jc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[ht] = e, t[gt] = n;
		} catch (t) {
			Hu(e, e.return, t);
		}
	}
	var Yc = !1, Xc = !1, Zc = !1, Qc = typeof WeakSet == "function" ? WeakSet : Set, $c = null;
	function el(e, t) {
		if (e = e.containerInfo, Rd = sp, e = Nr(e), Pr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (zd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, $c = t; $c !== null;) if (t = $c, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, $c = e;
		else for (; $c !== null;) {
			switch (t = $c, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ws(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Hu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, $c = e;
				break;
			}
			$c = t.return;
		}
	}
	function tl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				ml(e, n), r & 4 && Lc(5, n);
				break;
			case 1:
				if (ml(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Hu(n, n.return, e);
				}
				else {
					var i = Ws(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Hu(n, n.return, e);
					}
				}
				r & 64 && zc(n), r & 512 && Y(n, n.return);
				break;
			case 3:
				if (ml(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						R(e, t);
					} catch (e) {
						Hu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Jc(n);
			case 26:
			case 5:
				ml(e, n), t === null && r & 4 && Hc(n), r & 512 && Y(n, n.return);
				break;
			case 12:
				ml(e, n);
				break;
			case 31:
				ml(e, n), r & 4 && ol(e, n);
				break;
			case 13:
				ml(e, n), r & 4 && sl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ku.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Yc, !r) {
					t = t !== null && t.memoizedState !== null || Xc, i = Yc;
					var a = Xc;
					Yc = r, (Xc = t) && !a ? gl(e, n, (n.subtreeFlags & 8772) != 0) : ml(e, n), Yc = i, Xc = a;
				}
				break;
			case 30: break;
			default: ml(e, n);
		}
	}
	function nl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, nl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ct(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var rl = null, il = !1;
	function X(e, t, n) {
		for (n = n.child; n !== null;) al(e, t, n), n = n.sibling;
	}
	function al(e, t, n) {
		if (k && typeof k.onCommitFiberUnmount == "function") try {
			k.onCommitFiberUnmount(We, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Xc || Vc(n, t), X(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Xc || Vc(n, t);
				var r = rl, i = il;
				Zd(n.type) && (rl = n.stateNode, il = !1), X(e, t, n), pf(n.stateNode), rl = r, il = i;
				break;
			case 5: Xc || Vc(n, t);
			case 6:
				if (r = rl, i = il, rl = null, X(e, t, n), rl = r, il = i, rl !== null) if (il) try {
					(rl.nodeType === 9 ? rl.body : rl.nodeName === "HTML" ? rl.ownerDocument.body : rl).removeChild(n.stateNode);
				} catch (e) {
					Hu(n, t, e);
				}
				else try {
					rl.removeChild(n.stateNode);
				} catch (e) {
					Hu(n, t, e);
				}
				break;
			case 18:
				rl !== null && (il ? (e = rl, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(rl, n.stateNode));
				break;
			case 4:
				r = rl, i = il, rl = n.stateNode.containerInfo, il = !0, X(e, t, n), rl = r, il = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Rc(2, n, t), Xc || Rc(4, n, t), X(e, t, n);
				break;
			case 1:
				Xc || (Vc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Bc(n, t, r)), X(e, t, n);
				break;
			case 21:
				X(e, t, n);
				break;
			case 22:
				Xc = (r = Xc) || n.memoizedState !== null, X(e, t, n), Xc = r;
				break;
			default: X(e, t, n);
		}
	}
	function ol(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Hu(t, t.return, e);
			}
		}
	}
	function sl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Hu(t, t.return, e);
		}
	}
	function Z(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Qc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Qc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function cl(e, t) {
		var n = Z(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = qu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ll(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							rl = c.stateNode, il = !1;
							break a;
						}
						break;
					case 5:
						rl = c.stateNode, il = !1;
						break a;
					case 3:
					case 4:
						rl = c.stateNode.containerInfo, il = !0;
						break a;
				}
				c = c.return;
			}
			if (rl === null) throw Error(i(160));
			al(o, s, a), rl = null, il = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) dl(t, e), t = t.sibling;
	}
	var ul = null;
	function dl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ll(t, e), fl(e), r & 4 && (Rc(3, e, e.return), Lc(3, e), Rc(5, e, e.return));
				break;
			case 1:
				ll(t, e), fl(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 64 && Yc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = ul;
				if (ll(t, e), fl(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[St] || o[ht] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Pd(o, r, n), o[ht] = e, Ot(o), r = o;
									break a;
								case "link":
									var s = Vf("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[ht] = e, Ot(o), r = o;
						}
						e.stateNode = r;
					} else Hf(a, e.type, e.stateNode);
					else e.stateNode = If(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Uc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				ll(t, e), fl(e), r & 512 && (Xc || n === null || Vc(n, n.return)), n !== null && r & 4 && Uc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ll(t, e), fl(e), r & 512 && (Xc || n === null || Vc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						en(a, "");
					} catch (t) {
						Hu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Uc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Zc = !0);
				break;
			case 6:
				if (ll(t, e), fl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Hu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = ul, ul = gf(t.containerInfo), ll(t, e), ul = a, fl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Hu(e, e.return, t);
				}
				Zc && (Zc = !1, pl(e));
				break;
			case 4:
				r = ul, ul = gf(e.stateNode.containerInfo), ll(t, e), fl(e), ul = r;
				break;
			case 12:
				ll(t, e), fl(e);
				break;
			case 31:
				ll(t, e), fl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, cl(e, r)));
				break;
			case 13:
				ll(t, e), fl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Xl = Fe()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, cl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Yc, d = Xc;
				if (Yc = u || a, Xc = d || l, ll(t, e), Xc = d, Yc = u, fl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Yc || Xc || hl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Hu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Hu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								Hu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, cl(e, n))));
				break;
			case 19:
				ll(t, e), fl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, cl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ll(t, e), fl(e);
		}
	}
	function fl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Wc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						qc(e, Gc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (en(o, ""), n.flags &= -33), qc(e, Gc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Kc(e, Gc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Hu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function pl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			pl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function ml(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) tl(e, t.alternate, t), t = t.sibling;
	}
	function hl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Rc(4, t, t.return), hl(t);
					break;
				case 1:
					Vc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Bc(t, t.return, n), hl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Vc(t, t.return), hl(t);
					break;
				case 22:
					t.memoizedState === null && hl(t);
					break;
				case 30:
					hl(t);
					break;
				default: hl(t);
			}
			e = e.sibling;
		}
	}
	function gl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					gl(i, a, n), Lc(4, a);
					break;
				case 1:
					if (gl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Hu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Qa(c[i], s);
						} catch (e) {
							Hu(r, r.return, e);
						}
					}
					n && o & 64 && zc(a), Y(a, a.return);
					break;
				case 27: Jc(a);
				case 26:
				case 5:
					gl(i, a, n), n && r === null && o & 4 && Hc(a), Y(a, a.return);
					break;
				case 12:
					gl(i, a, n);
					break;
				case 31:
					gl(i, a, n), n && o & 4 && ol(i, a);
					break;
				case 13:
					gl(i, a, n), n && o & 4 && sl(i, a);
					break;
				case 22:
					a.memoizedState === null && gl(i, a, n), Y(a, a.return);
					break;
				case 30: break;
				default: gl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function _l(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ma(n));
	}
	function vl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ma(e));
	}
	function yl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) bl(e, t, n, r), t = t.sibling;
	}
	function bl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				yl(e, t, n, r), i & 2048 && Lc(9, t);
				break;
			case 1:
				yl(e, t, n, r);
				break;
			case 3:
				yl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ma(e)));
				break;
			case 12:
				if (i & 2048) {
					yl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Hu(t, t.return, e);
					}
				} else yl(e, t, n, r);
				break;
			case 31:
				yl(e, t, n, r);
				break;
			case 13:
				yl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? yl(e, t, n, r) : (a._visibility |= 2, xl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? yl(e, t, n, r) : Sl(e, t), i & 2048 && _l(o, t);
				break;
			case 24:
				yl(e, t, n, r), i & 2048 && vl(t.alternate, t);
				break;
			default: yl(e, t, n, r);
		}
	}
	function xl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					xl(a, o, s, c, i), Lc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, xl(a, o, s, c, i)) : u._visibility & 2 ? xl(a, o, s, c, i) : Sl(a, o), i && l & 2048 && _l(o.alternate, o);
					break;
				case 24:
					xl(a, o, s, c, i), i && l & 2048 && vl(o.alternate, o);
					break;
				default: xl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Sl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Sl(n, r), i & 2048 && _l(r.alternate, r);
					break;
				case 24:
					Sl(n, r), i & 2048 && vl(r.alternate, r);
					break;
				default: Sl(n, r);
			}
			t = t.sibling;
		}
	}
	var Cl = 8192;
	function wl(e, t, n) {
		if (e.subtreeFlags & Cl) for (e = e.child; e !== null;) Tl(e, t, n), e = e.sibling;
	}
	function Tl(e, t, n) {
		switch (e.tag) {
			case 26:
				wl(e, t, n), e.flags & Cl && e.memoizedState !== null && Gf(n, ul, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				wl(e, t, n);
				break;
			case 3:
			case 4:
				var r = ul;
				ul = gf(e.stateNode.containerInfo), wl(e, t, n), ul = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Cl, Cl = 16777216, wl(e, t, n), Cl = r) : wl(e, t, n));
				break;
			default: wl(e, t, n);
		}
	}
	function El(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Dl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Al(r, e);
			}
			El(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Ol(e), e = e.sibling;
	}
	function Ol(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Dl(e), e.flags & 2048 && Rc(9, e, e.return);
				break;
			case 3:
				Dl(e);
				break;
			case 12:
				Dl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, kl(e)) : Dl(e);
				break;
			default: Dl(e);
		}
	}
	function kl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Al(r, e);
			}
			El(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Rc(8, t, t.return), kl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, kl(t));
					break;
				default: kl(t);
			}
			e = e.sibling;
		}
	}
	function Al(e, t) {
		for (; $c !== null;) {
			var n = $c;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Rc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, $c = r;
			else a: for (n = e; $c !== null;) {
				r = $c;
				var i = r.sibling, a = r.return;
				if (nl(r), r === n) {
					$c = null;
					break a;
				}
				if (i !== null) {
					i.return = a, $c = i;
					break a;
				}
				$c = a;
			}
		}
	}
	var jl = {
		getCacheForType: function(e) {
			var t = oa(fa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return oa(fa).controller.signal;
		}
	}, Ml = typeof WeakMap == "function" ? WeakMap : Map, Nl = 0, Pl = null, Fl = null, Il = 0, Ll = 0, Rl = null, zl = !1, Bl = !1, Q = !1, Vl = 0, Hl = 0, Ul = 0, Wl = 0, Gl = 0, Kl = 0, $ = 0, ql = null, Jl = null, Yl = !1, Xl = 0, Zl = 0, Ql = Infinity, $l = null, eu = null, tu = 0, nu = null, ru = null, iu = 0, au = 0, ou = null, su = null, cu = 0, lu = null;
	function uu() {
		return Nl & 2 && Il !== 0 ? Il & -Il : D.T === null ? ft() : ld();
	}
	function du() {
		if (Kl === 0) if (!(Il & 536870912) || zi) {
			var e = Ze;
			Ze <<= 1, !(Ze & 3932160) && (Ze = 262144), Kl = e;
		} else Kl = 536870912;
		return e = io.current, e !== null && (e.flags |= 32), Kl;
	}
	function fu(e, t, n) {
		(e === Pl && (Ll === 2 || Ll === 9) || e.cancelPendingCommit !== null) && (yu(e, 0), gu(e, Il, Kl, !1)), at(e, n), (!(Nl & 2) || e !== Pl) && (e === Pl && (!(Nl & 2) && (Wl |= n), Hl === 4 && gu(e, Il, Kl, !1)), td(e));
	}
	function pu(e, t, n) {
		if (Nl & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || tt(e, t), a = r ? Du(e, t) : Tu(e, t, !0), o = r;
		do {
			if (a === 0) {
				Bl && !r && gu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !hu(n)) {
					a = Tu(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = ql;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (yu(c, s).flags |= 256), s = Tu(c, s, !1), s !== 2) {
								if (Q && !l) {
									c.errorRecoveryDisabledLanes |= o, Wl |= o, a = 4;
									break a;
								}
								o = Jl, Jl = a, o !== null && (Jl === null ? Jl = o : Jl.push.apply(Jl, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					yu(e, 0), gu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							gu(r, t, Kl, !zl);
							break a;
						case 2:
							Jl = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = Xl + 300 - Fe(), 10 < a)) {
						if (gu(r, t, Kl, !zl), et(r, 0, !0) !== 0) break a;
						iu = t, r.timeoutHandle = Kd(mu.bind(null, r, n, Jl, $l, Yl, t, Kl, Wl, $, zl, o, "Throttled", -0, 0), a);
						break a;
					}
					mu(r, n, Jl, $l, Yl, t, Kl, Wl, $, zl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		td(e);
	}
	function mu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: ln
			}, Tl(t, a, d);
			var m = (a & 62914560) === a ? Xl - Fe() : (a & 4194048) === a ? Zl - Fe() : 0;
			if (m = qf(d, m), m !== null) {
				iu = a, e.cancelPendingCommit = m(Pu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), gu(e, a, o, !l);
				return;
			}
		}
		Pu(e, t, a, n, r, i, o, s, c);
	}
	function hu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Or(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function gu(e, t, n, r) {
		t &= ~Gl, t &= ~Wl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ke(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && st(e, n, t);
	}
	function _u() {
		return Nl & 6 ? !0 : (nd(0, !1), !1);
	}
	function vu() {
		if (Fl !== null) {
			if (Ll === 0) var e = Fl.return;
			else e = Fl, Qi = Zi = null, ko(e), La = null, Ra = 0, e = Fl;
			for (; e !== null;) Ic(e.alternate, e), e = e.return;
			Fl = null;
		}
	}
	function yu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), iu = 0, vu(), Pl = e, Fl = n = mi(e.current, null), Il = t, Ll = 0, Rl = null, zl = !1, Bl = tt(e, t), Q = !1, $ = Kl = Gl = Wl = Ul = Hl = 0, Jl = ql = null, Yl = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ke(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Vl = t, ii(), n;
	}
	function bu(e, t) {
		B = null, D.H = Is, t === Da || t === ka ? (t = Fa(), Ll = 3) : t === Oa ? (t = Fa(), Ll = 4) : Ll = t === $s ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Rl = t, Fl === null && (Hl = 1, Js(e, Si(t, e.current)));
	}
	function xu() {
		var e = io.current;
		return e === null ? !0 : (Il & 4194048) === Il ? ao === null : (Il & 62914560) === Il || Il & 536870912 ? e === ao : !1;
	}
	function Su() {
		var e = D.H;
		return D.H = Is, e === null ? Is : e;
	}
	function Cu() {
		var e = D.A;
		return D.A = jl, e;
	}
	function wu() {
		Hl = 4, zl || (Il & 4194048) !== Il && io.current !== null || (Bl = !0), !(Ul & 134217727) && !(Wl & 134217727) || Pl === null || gu(Pl, Il, Kl, !1);
	}
	function Tu(e, t, n) {
		var r = Nl;
		Nl |= 2;
		var i = Su(), a = Cu();
		(Pl !== e || Il !== t) && ($l = null, yu(e, t)), t = !1;
		var o = Hl;
		a: do
			try {
				if (Ll !== 0 && Fl !== null) {
					var s = Fl, c = Rl;
					switch (Ll) {
						case 8:
							vu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							io.current === null && (t = !0);
							var l = Ll;
							if (Ll = 0, Rl = null, ju(e, s, c, l), n && Bl) {
								o = 0;
								break a;
							}
							break;
						default: l = Ll, Ll = 0, Rl = null, ju(e, s, c, l);
					}
				}
				Eu(), o = Hl;
				break;
			} catch (t) {
				bu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Qi = Zi = null, Nl = r, D.H = i, D.A = a, Fl === null && (Pl = null, Il = 0, ii()), o;
	}
	function Eu() {
		for (; Fl !== null;) ku(Fl);
	}
	function Du(e, t) {
		var n = Nl;
		Nl |= 2;
		var r = Su(), a = Cu();
		Pl !== e || Il !== t ? ($l = null, Ql = Fe() + 500, yu(e, t)) : Bl = tt(e, t);
		a: do
			try {
				if (Ll !== 0 && Fl !== null) {
					t = Fl;
					var o = Rl;
					b: switch (Ll) {
						case 1:
							Ll = 0, Rl = null, ju(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ja(o)) {
								Ll = 0, Rl = null, Au(t);
								break;
							}
							t = function() {
								Ll !== 2 && Ll !== 9 || Pl !== e || (Ll = 7), td(e);
							}, o.then(t, t);
							break a;
						case 3:
							Ll = 7;
							break a;
						case 4:
							Ll = 5;
							break a;
						case 7:
							ja(o) ? (Ll = 0, Rl = null, Au(t)) : (Ll = 0, Rl = null, ju(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Fl.tag) {
								case 26: s = Fl.memoizedState;
								case 5:
								case 27:
									var c = Fl;
									if (s ? Wf(s) : c.stateNode.complete) {
										Ll = 0, Rl = null;
										var l = c.sibling;
										if (l !== null) Fl = l;
										else {
											var u = c.return;
											u === null ? Fl = null : (Fl = u, Mu(u));
										}
										break b;
									}
							}
							Ll = 0, Rl = null, ju(e, t, o, 5);
							break;
						case 6:
							Ll = 0, Rl = null, ju(e, t, o, 6);
							break;
						case 8:
							vu(), Hl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Ou();
				break;
			} catch (t) {
				bu(e, t);
			}
		while (1);
		return Qi = Zi = null, D.H = r, D.A = a, Nl = n, Fl === null ? (Pl = null, Il = 0, ii(), Hl) : 0;
	}
	function Ou() {
		for (; Fl !== null && !Ne();) ku(Fl);
	}
	function ku(e) {
		var t = Oc(e.alternate, e, Vl);
		e.memoizedProps = e.pendingProps, t === null ? Mu(e) : Fl = t;
	}
	function Au(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = fc(n, t, t.pendingProps, t.type, void 0, Il);
				break;
			case 11:
				t = fc(n, t, t.pendingProps, t.type.render, t.ref, Il);
				break;
			case 5: ko(t);
			default: Ic(n, t), t = Fl = hi(t, Vl), t = Oc(n, t, Vl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Mu(e) : Fl = t;
	}
	function ju(e, t, n, r) {
		Qi = Zi = null, ko(t), La = null, Ra = 0;
		var i = t.return;
		try {
			if (Qs(e, i, t, n, Il)) {
				Hl = 1, Js(e, Si(n, e.current)), Fl = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Fl = i, t;
			Hl = 1, Js(e, Si(n, e.current)), Fl = null;
			return;
		}
		t.flags & 32768 ? (zi || r === 1 ? e = !0 : Bl || Il & 536870912 ? e = !1 : (zl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = io.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Nu(t, e)) : Mu(t);
	}
	function Mu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Nu(t, zl);
				return;
			}
			e = t.return;
			var n = Pc(t.alternate, t, Vl);
			if (n !== null) {
				Fl = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Fl = t;
				return;
			}
			Fl = t = e;
		} while (t !== null);
		Hl === 0 && (Hl = 5);
	}
	function Nu(e, t) {
		do {
			var n = Fc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Fl = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Fl = e;
				return;
			}
			Fl = e = n;
		} while (e !== null);
		Hl = 6, Fl = null;
	}
	function Pu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			zu();
		while (tu !== 0);
		if (Nl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= ri, ot(e, n, o, s, c, l), e === Pl && (Fl = Pl = null, Il = 0), ru = t, nu = e, iu = n, au = o, ou = a, su = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Ju(ze, function() {
				return Bu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null, a = le.p, le.p = 2, s = Nl, Nl |= 4;
				try {
					el(e, t, n);
				} finally {
					Nl = s, le.p = a, D.T = r;
				}
			}
			tu = 1, Fu(), Iu(), Lu();
		}
	}
	function Fu() {
		if (tu === 1) {
			tu = 0;
			var e = nu, t = ru, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = D.T, D.T = null;
				var r = le.p;
				le.p = 2;
				var i = Nl;
				Nl |= 4;
				try {
					dl(t, e);
					var a = zd, o = Nr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Mr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Pr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = jr(s, h), v = jr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Rd, zd = Rd = null;
				} finally {
					Nl = i, le.p = r, D.T = n;
				}
			}
			e.current = t, tu = 2;
		}
	}
	function Iu() {
		if (tu === 2) {
			tu = 0;
			var e = nu, t = ru, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = le.p;
				le.p = 2;
				var i = Nl;
				Nl |= 4;
				try {
					tl(e, t.alternate, t);
				} finally {
					Nl = i, le.p = r, D.T = n;
				}
			}
			tu = 3;
		}
	}
	function Lu() {
		if (tu === 4 || tu === 3) {
			tu = 0, Pe();
			var e = nu, t = ru, n = iu, r = su;
			t.subtreeFlags & 10256 || t.flags & 10256 ? tu = 5 : (tu = 0, ru = nu = null, Ru(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (eu = null), dt(n), t = t.stateNode, k && typeof k.onCommitFiberRoot == "function") try {
				k.onCommitFiberRoot(We, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = D.T, i = le.p, le.p = 2, D.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					D.T = t, le.p = i;
				}
			}
			iu & 3 && zu(), td(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === lu ? cu++ : (cu = 0, lu = e) : cu = 0, nd(0, !1);
		}
	}
	function Ru(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ma(t)));
	}
	function zu() {
		return Fu(), Iu(), Lu(), Bu();
	}
	function Bu() {
		if (tu !== 5) return !1;
		var e = nu, t = au;
		au = 0;
		var n = dt(iu), r = D.T, a = le.p;
		try {
			le.p = 32 > n ? 32 : n, D.T = null, n = ou, ou = null;
			var o = nu, s = iu;
			if (tu = 0, ru = nu = null, iu = 0, Nl & 6) throw Error(i(331));
			var c = Nl;
			if (Nl |= 4, Ol(o.current), bl(o, o.current, s, n), Nl = c, nd(0, !1), k && typeof k.onPostCommitFiberRoot == "function") try {
				k.onPostCommitFiberRoot(We, o);
			} catch {}
			return !0;
		} finally {
			le.p = a, D.T = r, Ru(e, t);
		}
	}
	function Vu(e, t, n) {
		t = Si(n, t), t = Xs(e.stateNode, t, 2), e = qa(e, t, 2), e !== null && (at(e, 2), td(e));
	}
	function Hu(e, t, n) {
		if (e.tag === 3) Vu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Vu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (eu === null || !eu.has(r))) {
					e = Si(n, e), n = K(2), r = qa(t, n, 2), r !== null && (Zs(n, r, t, e), at(r, 2), td(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Uu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ml();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Q = !0, i.add(n), e = Wu.bind(null, e, t, n), t.then(e, e));
	}
	function Wu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Pl === e && (Il & n) === n && (Hl === 4 || Hl === 3 && (Il & 62914560) === Il && 300 > Fe() - Xl ? !(Nl & 2) && yu(e, 0) : Gl |= n, $ === Il && ($ = 0)), td(e);
	}
	function Gu(e, t) {
		t === 0 && (t = rt()), e = si(e, t), e !== null && (at(e, t), td(e));
	}
	function Ku(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Gu(e, n);
	}
	function qu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Gu(e, n);
	}
	function Ju(e, t) {
		return je(e, t);
	}
	var Yu = null, Xu = null, Zu = !1, Qu = !1, $u = !1, ed = 0;
	function td(e) {
		e !== Xu && e.next === null && (Xu === null ? Yu = Xu = e : Xu = Xu.next = e), Qu = !0, Zu || (Zu = !0, cd());
	}
	function nd(e, t) {
		if (!$u && Qu) {
			$u = !0;
			do
				for (var n = !1, r = Yu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - Ke(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, sd(r, a));
					} else a = Il, a = et(r, r === Pl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || tt(r, a) || (n = !0, sd(r, a));
					r = r.next;
				}
			while (n);
			$u = !1;
		}
	}
	function rd() {
		id();
	}
	function id() {
		Qu = Zu = !1;
		var e = 0;
		ed !== 0 && Gd() && (e = ed);
		for (var t = Fe(), n = null, r = Yu; r !== null;) {
			var i = r.next, a = ad(r, t);
			a === 0 ? (r.next = null, n === null ? Yu = i : n.next = i, i === null && (Xu = n)) : (n = r, (e !== 0 || a & 3) && (Qu = !0)), r = i;
		}
		tu !== 0 && tu !== 5 || nd(e, !1), ed !== 0 && (ed = 0);
	}
	function ad(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ke(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = nt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Pl, n = Il, n = et(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Ll === 2 || Ll === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Me(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || tt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Me(r), dt(n)) {
				case 2:
				case 8:
					n = Re;
					break;
				case 32:
					n = ze;
					break;
				case 268435456:
					n = Ve;
					break;
				default: n = ze;
			}
			return r = od.bind(null, e), n = je(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Me(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function od(e, t) {
		if (tu !== 0 && tu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (zu() && e.callbackNode !== n) return null;
		var r = Il;
		return r = et(e, e === Pl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (pu(e, r, t), ad(e, Fe()), e.callbackNode != null && e.callbackNode === n ? od.bind(null, e) : null);
	}
	function sd(e, t) {
		if (zu()) return null;
		pu(e, t, !0);
	}
	function cd() {
		Yd(function() {
			Nl & 6 ? je(Le, rd) : id();
		});
	}
	function ld() {
		if (ed === 0) {
			var e = _a;
			e === 0 && (e = Xe, Xe <<= 1, !(Xe & 261888) && (Xe = 256)), ed = e;
		}
		return ed;
	}
	function ud(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : cn("" + e);
	}
	function dd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function fd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = ud((i[gt] || null).action), o = r.submitter;
			o && (t = (t = o[gt] || null) ? ud(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new kn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (ed !== 0) {
								var e = o ? dd(i, o) : new FormData(i);
								ws(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? dd(i, o) : new FormData(i), ws(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var pd = 0; pd < Qr.length; pd++) {
		var md = Qr[pd];
		$r(md.toLowerCase(), "on" + (md[0].toUpperCase() + md.slice(1)));
	}
	$r(Kr, "onAnimationEnd"), $r(N, "onAnimationIteration"), $r(qr, "onAnimationStart"), $r("dblclick", "onDoubleClick"), $r("focusin", "onFocus"), $r("focusout", "onBlur"), $r(Jr, "onTransitionRun"), $r(P, "onTransitionStart"), $r(Yr, "onTransitionCancel"), $r(Xr, "onTransitionEnd"), Mt("onMouseEnter", ["mouseout", "mouseover"]), Mt("onMouseLeave", ["mouseout", "mouseover"]), Mt("onPointerEnter", ["pointerout", "pointerover"]), Mt("onPointerLeave", ["pointerout", "pointerover"]), jt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), jt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), jt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), jt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var hd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), gd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hd));
	function _d(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ei(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ei(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function vd(e, t) {
		var n = t[vt];
		n === void 0 && (n = t[vt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Sd(t, e, 2, !1), n.add(r));
	}
	function yd(e, t, n) {
		var r = 0;
		t && (r |= 4), Sd(n, e, r, t);
	}
	var bd = "_reactListening" + Math.random().toString(36).slice(2);
	function xd(e) {
		if (!e[bd]) {
			e[bd] = !0, kt.forEach(function(t) {
				t !== "selectionchange" && (gd.has(t) || yd(t, !1, e), yd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[bd] || (t[bd] = !0, yd("selectionchange", !1, t));
		}
	}
	function Sd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !vn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Cd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = wt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		hn(function() {
			var r = a, i = dn(n), s = [];
			a: {
				var c = Zr.get(e);
				if (c !== void 0) {
					var l = kn, u = e;
					switch (e) {
						case "keypress": if (wn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = j;
							break;
						case "focusin":
							u = "focus", l = Rn;
							break;
						case "focusout":
							u = "blur", l = Rn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Rn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = In;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ln;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Jn;
							break;
						case Kr:
						case N:
						case qr:
							l = zn;
							break;
						case Xr:
							l = Yn;
							break;
						case "scroll":
						case "scrollend":
							l = jn;
							break;
						case "wheel":
							l = Xn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Bn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = qn;
							break;
						case "toggle":
						case "beforetoggle": l = Zn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = gn(m, p), g != null && d.push(wd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== un && (u = n.relatedTarget || n.fromElement) && (wt(u) || u[_t])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? wt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = In, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = qn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : Et(l), h = u == null ? c : Et(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, wt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Ed, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Dd(s, c, l, d, !1), u !== null && f !== null && Dd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? Et(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = gr;
					else if (ur(c)) if (_r) v = Er;
					else {
						v = wr;
						var y = Cr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && an(r.elementType) && (v = gr) : v = Tr;
					if (v &&= v(e, r)) {
						dr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Xt(c, "number", c.value);
				}
				switch (y = r ? Et(r) : window, e) {
					case "focusin":
						(ur(y) || y.contentEditable === "true") && (Ir = y, Lr = r, Rr = null);
						break;
					case "focusout":
						Rr = Lr = Ir = null;
						break;
					case "mousedown":
						zr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						zr = !1, Br(s, n, i);
						break;
					case "selectionchange": if (Fr) break;
					case "keydown":
					case "keyup": Br(s, n, i);
				}
				var b;
				if ($n) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else or ? ir(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (nr && n.locale !== "ko" && (or || x !== "onCompositionStart" ? x === "onCompositionEnd" && or && (b = Cn()) : (bn = i, xn = "value" in bn ? bn.value : bn.textContent, or = !0)), y = Td(r, x), 0 < y.length && (x = new Vn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = ar(n), b !== null && (x.data = b)))), (b = tr ? sr(e, n) : cr(e, n)) && (x = Td(r, "onBeforeInput"), 0 < x.length && (y = new Vn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), fd(s, e, r, n, i);
			}
			_d(s, t);
		});
	}
	function wd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Td(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = gn(e, n), i != null && r.unshift(wd(e, i, a)), i = gn(e, t), i != null && r.push(wd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Ed(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Dd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = gn(n, a), l != null && o.unshift(wd(n, l, c))) : i || (l = gn(n, a), l != null && o.push(wd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Od = /\r\n?/g, kd = /\u0000|\uFFFD/g;
	function Ad(e) {
		return (typeof e == "string" ? e : "" + e).replace(Od, "\n").replace(kd, "");
	}
	function jd(e, t) {
		return t = Ad(t), Ad(e) === t;
	}
	function Md(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || en(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && en(e, "" + r);
				break;
			case "className":
				Rt(e, "class", r);
				break;
			case "tabIndex":
				Rt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Rt(e, n, r);
				break;
			case "style":
				rn(e, r, o);
				break;
			case "data": if (t !== "object") {
				Rt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = cn("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Md(e, t, "name", a.name, a, null), Md(e, t, "formEncType", a.formEncType, a, null), Md(e, t, "formMethod", a.formMethod, a, null), Md(e, t, "formTarget", a.formTarget, a, null)) : (Md(e, t, "encType", a.encType, a, null), Md(e, t, "method", a.method, a, null), Md(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = cn("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = ln);
				break;
			case "onScroll":
				r != null && vd("scroll", e);
				break;
			case "onScrollEnd":
				r != null && vd("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = cn("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				vd("beforetoggle", e), vd("toggle", e), Lt(e, "popover", r);
				break;
			case "xlinkActuate":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Lt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = on.get(n) || n, Lt(e, n, r));
		}
	}
	function Nd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				rn(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? en(e, r) : (typeof r == "number" || typeof r == "bigint") && en(e, "" + r);
				break;
			case "onScroll":
				r != null && vd("scroll", e);
				break;
			case "onScrollEnd":
				r != null && vd("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = ln);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!At.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[gt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Lt(e, n, r);
			}
		}
	}
	function Pd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				vd("error", e), vd("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Md(e, t, o, s, n, null);
					}
				}
				a && Md(e, t, "srcSet", n.srcSet, n, null), r && Md(e, t, "src", n.src, n, null);
				return;
			case "input":
				vd("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Md(e, t, r, d, n, null);
					}
				}
				Yt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in vd("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Md(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Zt(e, !!r, n, !0) : Zt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in vd("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Md(e, t, s, c, n, null);
				}
				$t(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Md(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				vd("beforetoggle", e), vd("toggle", e), vd("cancel", e), vd("close", e);
				break;
			case "iframe":
			case "object":
				vd("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < hd.length; r++) vd(hd[r], e);
				break;
			case "image":
				vd("error", e), vd("load", e);
				break;
			case "details":
				vd("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": vd("error", e), vd("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Md(e, t, u, r, n, null);
				}
				return;
			default: if (an(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Md(e, t, c, r, n, null));
	}
	function Fd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Md(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Md(e, t, p, m, r, f);
					}
				}
				Jt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Md(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Md(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Zt(e, !!n, n ? [] : "", !1) : Zt(e, !!n, t, !0)) : Zt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Md(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Md(e, t, s, a, r, o);
				}
				Qt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Md(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Md(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Md(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Md(e, t, u, p, r, m);
				}
				return;
			default: if (an(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Md(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Md(e, t, f, p, r, m);
	}
	function Id(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Ld() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Id(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Rd = null, zd = null;
	function Bd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Vd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Hd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ud(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Wd = null;
	function Gd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
	}
	var Kd = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") pf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, pf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[St] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && pf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), Ct(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[St]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Bd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ct(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = le.d;
	le.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = _f.f(), t = _u();
		return e || t;
	}
	function yf(e) {
		var t = Tt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Es(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = qt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), Ot(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + qt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + qt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + qt(n.imageSizes) + "\"]")) : i += "[href=\"" + qt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = f({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), Ot(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + qt(r) + "\"][href=\"" + qt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = f({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Pd(r, "link", e), Ot(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = Dt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = f({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					Ot(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		_f.X(e, t);
		var n = bf;
		if (n && e) {
			var r = Dt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Ot(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		_f.M(e, t);
		var n = bf;
		if (n && e) {
			var r = Dt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Ot(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = _e.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = Dt(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = Dt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = Dt(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + qt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return f({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Pd(t, "link", n), Ot(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + qt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + qt(n.href) + "\"]");
				if (r) return t.instance = r, Ot(r), r;
				var a = f({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Ot(r), Pd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, Ot(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), Ot(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Pd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, Ot(a), a) : (r = n, (a = mf.get(o)) && (r = f({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Ot(a), Pd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[St] || a[ht] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Ot(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), Ot(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: b,
		Provider: null,
		Consumer: null,
		_currentValue: ue,
		_currentValue2: ue,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = it(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = it(0), this.hiddenUpdates = it(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = fi(3, null, null, t), e.current = a, a.stateNode = e, t = pa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, I(a), e;
	}
	function tp(e) {
		return e ? (e = ui, e) : ui;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ka(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = qa(e, r, t), n !== null && (fu(n, e, t), Ja(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = si(e, 67108864);
			t !== null && fu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = uu();
			t = ut(t);
			var n = si(e, t);
			n !== null && fu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = le.p;
		try {
			le.p = 2, up(e, t, n, r);
		} finally {
			le.p = a, D.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = le.p;
		try {
			le.p = 8, up(e, t, n, r);
		} finally {
			le.p = a, D.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) Cd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = Tt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = $e(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ke(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									td(a), !(Nl & 6) && (Ql = Fe() + 500, nd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = si(a, 2), s !== null && fu(s, a, 2), _u(), ip(a, 2);
					}
					if (a = dp(r), a === null && Cd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Cd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = dn(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = wt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ie()) {
				case Le: return 2;
				case Re: return 8;
				case ze:
				case Be: return 32;
				case Ve: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Tt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = wt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				un = r, n.target.dispatchEvent(r), un = null;
			} else return t = Tt(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = Tt(n);
				a !== null && (e.splice(t, 3), t -= 3, ws(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[gt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[gt] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, uu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), _u(), t[_t] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ft();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.7") throw Error(i(527, Lp, "19.2.7"));
	le.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.7",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.2.7"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			We = zp.inject(Rp), k = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Gs, s = Ks, c = qs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[_t] = t.current, xd(e), new Fp(t);
	};
})), D = /* @__PURE__ */ m(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = ce();
}));
//#endregion
//#region src/core/StateHelpers.js
function le(e) {
	return typeof e != "object" || !e ? e : JSON.parse(JSON.stringify(e));
}
function ue(e, t, n) {
	let r = le(e), i = r;
	for (let e = 0; e < t.length - 1; e++) {
		let n = t[e];
		(i[n] === void 0 || i[n] === null) && (i[n] = typeof t[e + 1] == "number" ? [] : {}), i = i[n];
	}
	return i[t[t.length - 1]] = n, r;
}
function de(e, t) {
	let n = le(e), r = n;
	for (let e = 0; e < t.length - 1; e++) {
		let i = t[e];
		if (r[i] === void 0 || r[i] === null) return n;
		r = r[i];
	}
	return delete r[t[t.length - 1]], n;
}
var fe = T((() => {})), pe = /* @__PURE__ */ m(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), O = /* @__PURE__ */ m(((e, t) => {
	t.exports = pe();
}));
//#endregion
//#region src/core/RPGControl.jsx
function me({ children: e }) {
	let [t, n] = (0, ge.useState)(() => {
		let e = window.RPGBridge?.latestSettings;
		return e ? {
			...ye,
			...e
		} : ye;
	}), [r, i] = (0, ge.useState)(be), [a, o] = (0, ge.useState)(!1), s = (0, ge.useRef)(r), c = (0, ge.useRef)(null), l = (0, ge.useRef)(t);
	(0, ge.useEffect)(() => {
		l.current = t, window.RPGBridge && (window.RPGBridge.latestSettings = t);
	}, [t]);
	let [u, d] = (0, ge.useState)({
		isOpen: !1,
		mesId: null,
		historicalData: null
	}), [f, p] = (0, ge.useState)(() => {
		try {
			let e = localStorage.getItem("rpg_tracker_ui_state");
			if (e) return JSON.parse(e);
		} catch (e) {
			console.warn("[RPG Tracker] Failed to load UI state from localStorage:", e);
		}
		return {
			activeTab: "status",
			collapsedChars: {},
			activeInlineTabs: {}
		};
	}), m = (0, ge.useCallback)((e) => {
		p((t) => {
			let n = {
				...t,
				...e
			};
			try {
				localStorage.setItem("rpg_tracker_ui_state", JSON.stringify(n));
			} catch (e) {
				console.warn("[RPG Tracker] Failed to save UI state to localStorage:", e);
			}
			return n;
		});
	}, []), h = (0, ge.useCallback)((e) => {
		window.RPGBridge && typeof window.RPGBridge.saveSettings == "function" && window.RPGBridge.saveSettings(e);
	}, []), _ = (0, ge.useRef)(null), v = (0, ge.useRef)(null), b = (0, ge.useCallback)(() => {
		if (v.current) {
			if (window.RPGBridge && typeof window.RPGBridge.saveChatData == "function") {
				let e = v.current;
				v.current = null, window.RPGBridge.saveChatData(e.data, l.current.maxBackupCount, e.target);
			}
			_.current &&= (clearTimeout(_.current), null);
		}
	}, [t.maxBackupCount]), x = (0, ge.useCallback)((e) => {
		s.current = e, window.RPGBridge && (window.RPGBridge.trackerRevision = (window.RPGBridge.trackerRevision || 0) + 1, window.RPGBridge.currentTrackerData = e, window.RPGBridge.recordChatLocks?.(e)), v.current = {
			data: e,
			target: window.RPGBridge?.createSaveTarget?.() || null
		}, _.current && clearTimeout(_.current), _.current = setTimeout(() => {
			b();
		}, 500);
	}, [b]), S = (0, ge.useCallback)((e) => {
		n((t) => {
			let n = {
				...t,
				...e
			};
			return l.current = n, window.RPGBridge && (window.RPGBridge.latestSettings = n), h(n), n;
		});
	}, [h]), C = (0, ge.useCallback)((e) => {
		i((t) => {
			let n = {
				...t,
				...e
			};
			if (n.characters && l.current?.croppedAvatars) {
				let e = new Set(n.characters.map((e) => e.id)), t = l.current.croppedAvatars, r = !1, i = { ...t };
				Object.keys(t).forEach((t) => {
					e.has(t) || (delete i[t], r = !0);
				}), r && S({ croppedAvatars: i });
			}
			let r = (window.SillyTavern?.getContext?.() || {}).chatId;
			if (r && Array.isArray(n.characters)) {
				let e = JSON.parse(JSON.stringify(l.current.characterSyncs || {})), i = e[r] || {}, a = !1;
				Object.keys(i).forEach((e) => {
					if (/^\d+$/.test(e)) {
						let n = t.characters?.[Number(e)]?.id;
						n && !i[n] && (i[n] = i[e]), delete i[e], a = !0;
					}
				});
				let o = new Set(n.characters.map((e) => e.id));
				Object.keys(i).forEach((e) => {
					o.has(e) || (delete i[e], a = !0);
				}), n.characters.forEach((e) => {
					let t = e.syncedCardType && e.syncedCardAvatar ? {
						syncedCardAvatar: e.syncedCardAvatar,
						syncedCardType: e.syncedCardType,
						name: e.name,
						avatarUrl: e.avatarUrl
					} : null;
					t && JSON.stringify(i[e.id]) !== JSON.stringify(t) ? (i[e.id] = t, a = !0) : !t && i[e.id] && (delete i[e.id], a = !0);
				}), a && (Object.keys(i).length === 0 ? delete e[r] : e[r] = i, S({ characterSyncs: e }));
			}
			return x(n), n;
		});
	}, [x, S]), w = (0, ge.useCallback)((e, t, n) => {
		i((r) => {
			let i = r.characters.map((r) => r.id === e ? ue(r, t, n) : r), a = {
				...r,
				characters: i
			};
			return x(a), a;
		});
	}, [x]), T = (0, ge.useCallback)((e, t) => {
		i((n) => {
			let r = n.characters.map((n) => n.id === e ? de(n, t) : n), i = {
				...n,
				characters: r
			};
			return x(i), i;
		});
	}, [x]), ee = (0, ge.useCallback)((e, t) => {
		i((n) => {
			let r = ue(n.worldState || {}, e, t), i = {
				...n,
				worldState: r
			};
			return x(i), i;
		});
	}, [x]), ne = (0, ge.useCallback)((e, t) => {
		let r = (window.SillyTavern?.getContext?.() || {}).chatId;
		r && i((i) => {
			let a = i.characters.findIndex((t) => t.id === e);
			if (a === -1) return i;
			n((n) => {
				let a = JSON.parse(JSON.stringify(n.characterSyncs || {}));
				a[r] = a[r] || {}, Object.keys(a[r]).forEach((e) => {
					if (/^\d+$/.test(e)) {
						let t = i.characters[Number(e)]?.id;
						t && !a[r][t] && (a[r][t] = a[r][e]), delete a[r][e];
					}
				}), !t || t.type === "Unsync" ? (delete a[r][e], Object.keys(a[r]).length === 0 && delete a[r]) : a[r][e] = {
					syncedCardAvatar: t.avatarFile,
					syncedCardType: t.type,
					name: t.name,
					avatarUrl: t.avatarUrl
				};
				let o = {
					...n,
					characterSyncs: a
				};
				return window.RPGBridge && (window.RPGBridge.latestSettings = o), h(o), o;
			});
			let o = i.characters.map((e, n) => {
				if (n === a) {
					if (!t || t.type === "Unsync") {
						let t = l.current?.croppedAvatars?.[e.id];
						return {
							...e,
							syncedCardAvatar: null,
							syncedCardType: null,
							avatarUrl: t || null
						};
					}
					return {
						...e,
						name: t.name,
						avatarUrl: t.avatarUrl,
						syncedCardAvatar: t.avatarFile,
						syncedCardType: t.type
					};
				}
				return e;
			}), s = {
				...i,
				characters: o
			};
			return x(s), s;
		});
	}, [h, x]), re = (0, ge.useCallback)(async () => {
		if (window.RPGBridge && window.confirm("Are you sure you want to revert manual edits and restore the original AI-generated status for this turn?")) try {
			let e = window.SillyTavern?.getContext?.(), n = e?.chat;
			if (!Array.isArray(n) || n.length === 0) return;
			let r = y(e), a = await te(n, be());
			if (y(window.SillyTavern?.getContext?.()) !== r) return;
			let o = a && (window.RPGBridge.applyChatLocks?.(a) || a);
			o && (s.current = o, window.RPGBridge.currentTrackerData = o, i(o), window.RPGBridge && typeof window.RPGBridge.saveChatData == "function" && window.RPGBridge.saveChatData(o, t.maxBackupCount), alert("Restored to the original turn state successfully."));
		} catch (e) {
			console.error("[RPG Tracker] Reversion failed:", e), alert("Failed to revert state.");
		}
	}, [t.maxBackupCount]);
	(0, ge.useEffect)(() => {
		s.current = r, window.RPGBridge && (window.RPGBridge.currentTrackerData = r);
	}, [r]);
	let E = (e) => {
		let t = window.SillyTavern?.getContext?.() || {}, n = y(t), r = be(), a = c.current === n ? s.current : r;
		c.current = n;
		let o = { ...r };
		for (let e of [
			"systemPromptHeader_merged",
			"systemPromptFooter_merged",
			"systemPromptHeader_separated",
			"systemPromptFooter_separated",
			"globalDefinitions",
			"addons",
			"addCharPrompt",
			"addPlayerCharPrompt",
			"cyoaPrompt",
			"weatherPrompt",
			"worldEventsPrompt"
		]) o[e] = a?.[e] ?? r[e];
		let u = g(o, e);
		u = window.RPGBridge?.applyChatLocks?.(u) || u;
		let d = window.RPGBridge?.getSTSettingsCharacterSyncs?.(t.chatId) || l.current.characterSyncs?.[t.chatId];
		return t.chatId && Array.isArray(u.characters) && u.characters.forEach((e, t) => {
			let n = d?.[e.id] ?? d?.[t];
			n ? Object.assign(e, n) : (e.syncedCardAvatar = null, e.syncedCardType = null, e.avatarUrl = l.current.croppedAvatars?.[e.id] || null);
		}), s.current = u, window.RPGBridge && (window.RPGBridge.trackerRevision = (window.RPGBridge.trackerRevision || 0) + 1, window.RPGBridge.currentTrackerData = u), i(u), u;
	};
	(0, ge.useEffect)(() => {
		window.RPGBridge = {
			...window.RPGBridge || {},
			currentTrackerData: r,
			flushSave: () => {
				b();
			},
			syncSettings: (e) => {
				e && (l.current = {
					...l.current,
					...e
				}, n(l.current));
			},
			prepareChatScope: (e) => {
				if (c.current === e) return;
				v.current = null, _.current && clearTimeout(_.current), c.current = e, window.RPGBridge.historyRevision = (window.RPGBridge.historyRevision || 0) + 1;
				let t = be();
				s.current = t, window.RPGBridge.currentTrackerData = t, i(t);
			},
			syncChatData: (e) => {
				e && E(e);
			},
			setChatConnectionStatus: (e) => {
				o(e);
			},
			triggerHistoryRollback: () => {
				b(), window.RPGBridge.historyRevision = (window.RPGBridge.historyRevision || 0) + 1;
				let e = window.RPGBridge.rehydrateFromHistory?.();
				E(e || be());
			},
			handleManualUpdate: async () => {
				if (window.RPGBridge && typeof window.RPGBridge.triggerManualUpdate == "function") try {
					await window.RPGBridge.triggerManualUpdate();
				} catch (e) {
					console.error("[RPG Tracker] Manual update failed:", e);
				}
			},
			resetToDefault: () => {
				E(be());
			},
			openSnapshotModal: (e, t, n = null) => {
				d({
					isOpen: !0,
					mesId: e,
					historicalData: t,
					existingPayload: n
				});
			},
			closeSnapshotModal: () => {
				d({
					isOpen: !1,
					mesId: null,
					historicalData: null,
					existingPayload: null
				});
			},
			triggerSnapshotRender: () => {
				let e = document.getElementById("chat");
				e && e.dispatchEvent(new Event("DOMSubtreeModified"));
			}
		};
	}, []);
	let ie = t.enabled;
	(0, ge.useEffect)(() => {
		let e = document.getElementById("my-rpg-react-root");
		e && (ie ? e.style.setProperty("display", "block", "important") : e.style.setProperty("display", "none", "important"));
	}, [ie]);
	let ae = {
		isEnabled: ie,
		settings: t,
		trackerData: r,
		isChatConnected: a,
		snapshotModalData: u,
		uiState: f,
		updateUiState: m,
		updateSettings: S,
		updateTrackerData: C,
		patchCharacterField: w,
		deleteCharacterField: T,
		patchWorldField: ee,
		syncCharacterToCard: ne,
		revertToOriginalTurnState: re
	};
	return /* @__PURE__ */ (0, _e.jsx)(ve.Provider, {
		value: ae,
		children: e
	});
}
function he() {
	let e = (0, ge.useContext)(ve);
	if (!e) throw Error("useRPG must be used within an RPGControlProvider");
	return e;
}
var ge, _e, ve, ye, be, xe = T((() => {
	ge = /* @__PURE__ */ b(E()), v(), e(), fe(), w(), _e = O(), ve = (0, ge.createContext)(null), ye = {
		enabled: !0,
		autoUpdate: !0,
		panelPosition: "left",
		theme: "default",
		updateMode: "merged",
		contextMessageLimit: 4,
		keepAllBackups: !1,
		maxBackupCount: 20,
		showUserStats: !0,
		showInfoBox: !0,
		showCharacterThoughts: !0,
		showInventory: !0,
		showQuests: !0,
		presets: [],
		fieldDefinitionPresets: [],
		characterSyncs: {},
		useCustomModel: !1,
		customModel: "",
		fieldSuggestionModels: {},
		customColors: {
			bg: "#1a1a2e",
			accent: "#4a7ba7",
			text: "#ffffff",
			highlight: "#4a9eff",
			border: "#4a7ba7"
		}
	}, be = () => s();
})), Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je = T((() => {
	Se = "_toggleWrapper_1u82c_1", Ce = "_userPositioned_1u82c_27", we = "_toggleButton_1u82c_55", Te = "_dragModeActive_1u82c_103", Ee = "_icon_1u82c_119", De = "_contextMenu_1u82c_131", Oe = "_activeMenuBtn_1u82c_203", ke = "_menuIcon_1u82c_215", Ae = {
		toggleWrapper: Se,
		userPositioned: Ce,
		toggleButton: we,
		dragModeActive: Te,
		icon: Ee,
		contextMenu: De,
		activeMenuBtn: Oe,
		menuIcon: ke
	};
}));
//#endregion
//#region src/Icons.jsx
function Me({ isLocked: e, onClick: t, className: n = "", size: r = 14 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		onClick: t,
		viewBox: "0 0 24 24",
		width: r,
		height: r,
		className: n,
		style: {
			cursor: t ? "pointer" : "default",
			display: "inline-block",
			flexShrink: 0
		},
		children: e ? /* @__PURE__ */ (0, k.jsx)("path", {
			fill: "currentColor",
			d: "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM8.9 6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H8.9V6z"
		}) : /* @__PURE__ */ (0, k.jsx)("path", {
			fill: "currentColor",
			d: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h2c0-1.66 1.34-3 3-3s3 1.34 3 3v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"
		})
	});
}
function Ne({ onClick: e, className: t = "", size: n = 16 }) {
	return /* @__PURE__ */ (0, k.jsxs)("svg", {
		onClick: e,
		viewBox: "0 0 24 24",
		width: n,
		height: n,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: t,
		style: {
			cursor: e ? "pointer" : "default",
			display: "inline-block",
			flexShrink: 0
		},
		children: [/* @__PURE__ */ (0, k.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		}), /* @__PURE__ */ (0, k.jsx)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })]
	});
}
function Pe({ checked: e, onClick: t, className: n = "", size: r = 16 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		onClick: t,
		viewBox: "0 0 24 24",
		width: r,
		height: r,
		className: n,
		style: {
			cursor: t ? "pointer" : "default",
			display: "inline-block",
			flexShrink: 0,
			transition: "color 0.15s, opacity 0.15s"
		},
		children: e ? /* @__PURE__ */ (0, k.jsx)("path", {
			fill: "currentColor",
			d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
		}) : /* @__PURE__ */ (0, k.jsx)("path", {
			fill: "currentColor",
			d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
		})
	});
}
function Fe({ className: e = "", size: t = 18 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "currentColor",
		className: e,
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" })
	});
}
function Ie({ className: e = "", size: t = 18 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "currentColor",
		className: e,
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" })
	});
}
function Le({ className: e = "", size: t = 18 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "currentColor",
		className: e,
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-8-2h4v2h-4V4zm8 15H4V8h16v11z" })
	});
}
function Re({ className: e = "", size: t = 18 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "currentColor",
		className: e,
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" })
	});
}
function ze({ className: e = "", size: t = 18, direction: n = "left" }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		className: e,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: n === "right" ? "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" : "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" })
	});
}
function Be({ className: e = "", size: t = 18 }) {
	return /* @__PURE__ */ (0, k.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		className: e,
		fill: "currentColor",
		children: [
			/* @__PURE__ */ (0, k.jsx)("rect", {
				x: "2",
				y: "5",
				width: "20",
				height: "14",
				rx: "2",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ (0, k.jsx)("circle", {
				cx: "7",
				cy: "10",
				r: "2.2"
			}),
			/* @__PURE__ */ (0, k.jsx)("path", { d: "M4 15.5c0-1.8 1.3-3 3-3s3 1.2 3 3v0.5H4v-0.5z" }),
			/* @__PURE__ */ (0, k.jsx)("rect", {
				x: "12",
				y: "8.5",
				width: "7",
				height: "1.5",
				rx: "0.75"
			}),
			/* @__PURE__ */ (0, k.jsx)("rect", {
				x: "12",
				y: "11.5",
				width: "6",
				height: "1.5",
				rx: "0.75"
			}),
			/* @__PURE__ */ (0, k.jsx)("rect", {
				x: "12",
				y: "14.5",
				width: "7",
				height: "1.5",
				rx: "0.75"
			})
		]
	});
}
function Ve({ className: e = "", size: t = 15 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		className: e,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" })
	});
}
function He({ className: e = "", size: t = 13 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		className: e,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M10 9h4V6h3l-5-5-5 5h3v3zm-1 1H6V7l-5 5 5 5v-3h3v-4zm14 2l-5-5v3h-3v4h3v3l5-5zm-9 3h-4v3H7l5 5 5-5h-3v-3z" })
	});
}
function Ue({ className: e = "", size: t = 13 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		className: e,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" })
	});
}
function We({ className: e = "", size: t = 14 }) {
	return /* @__PURE__ */ (0, k.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "currentColor",
		className: e,
		style: {
			display: "inline-block",
			flexShrink: 0
		},
		children: /* @__PURE__ */ (0, k.jsx)("path", { d: "M8 5v14l11-7z" })
	});
}
var k, Ge = T((() => {
	E(), k = O();
}));
//#endregion
//#region src/tracker/TrackerPanelToggle.jsx
function Ke() {
	let { settings: e, updateSettings: t } = he(), [n, r] = (0, qe.useState)(!1), [i, a] = (0, qe.useState)(!1), o = (0, qe.useRef)(null), s = e.togglePosition, c = e.isPanelOpen || !1;
	if ((0, qe.useEffect)(() => {
		function e(e) {
			o.current && !o.current.contains(e.target) && a(!1);
		}
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, []), c) return null;
	let l = () => {
		n || t({ isPanelOpen: !0 });
	}, u = (e) => {
		e.preventDefault(), a(!0);
	}, d = (e) => {
		if (!n || e.button !== 0) return;
		e.preventDefault();
		let r = e.clientX, i = e.clientY, a = e.currentTarget.getBoundingClientRect(), o = s ? s.x : a.left, c = s ? s.y : a.top, l = (e) => {
			let n = e.clientX - r, a = e.clientY - i;
			t({ togglePosition: {
				x: Math.max(0, o + n),
				y: Math.max(0, c + a)
			} });
		}, u = () => {
			document.removeEventListener("mousemove", l), document.removeEventListener("mouseup", u);
		};
		document.addEventListener("mousemove", l), document.addEventListener("mouseup", u);
	}, f = (e) => {
		if (!n) return;
		let r = e.touches[0], i = r.clientX, a = r.clientY, o = e.currentTarget.getBoundingClientRect(), c = s ? s.x : o.left, l = s ? s.y : o.top, u = (e) => {
			let n = e.touches[0], r = n.clientX - i, o = n.clientY - a;
			t({ togglePosition: {
				x: Math.max(0, c + r),
				y: Math.max(0, l + o)
			} });
		}, d = () => {
			document.removeEventListener("touchmove", u), document.removeEventListener("touchend", d);
		};
		document.addEventListener("touchmove", u, { passive: !0 }), document.addEventListener("touchend", d);
	}, p = () => {
		t({ togglePosition: null }), r(!1), a(!1);
	}, m = s ? {
		left: `${s.x}px`,
		top: `${s.y}px`
	} : {};
	return /* @__PURE__ */ (0, Je.jsxs)("div", {
		className: `${Ae.toggleWrapper} ${n ? Ae.dragModeActive : ""} ${s ? Ae.userPositioned : ""}`,
		style: m,
		onMouseDown: d,
		onTouchStart: f,
		onContextMenu: u,
		children: [/* @__PURE__ */ (0, Je.jsx)("button", {
			className: Ae.toggleButton,
			onClick: l,
			title: n ? "Drag to re-position" : "Open Tracker / Right-click for options",
			children: /* @__PURE__ */ (0, Je.jsx)(Be, {
				className: Ae.icon,
				size: 20
			})
		}), i && /* @__PURE__ */ (0, Je.jsxs)("div", {
			className: Ae.contextMenu,
			ref: o,
			children: [/* @__PURE__ */ (0, Je.jsx)("button", {
				className: n ? Ae.activeMenuBtn : "",
				onClick: () => {
					r(!n), a(!1);
				},
				children: n ? /* @__PURE__ */ (0, Je.jsxs)(Je.Fragment, { children: [/* @__PURE__ */ (0, Je.jsx)(Me, {
					isLocked: !0,
					className: Ae.menuIcon,
					size: 13
				}), "Lock Position"] }) : /* @__PURE__ */ (0, Je.jsxs)(Je.Fragment, { children: [/* @__PURE__ */ (0, Je.jsx)(He, { className: Ae.menuIcon }), "Enable Drag"] })
			}), /* @__PURE__ */ (0, Je.jsxs)("button", {
				onClick: p,
				children: [/* @__PURE__ */ (0, Je.jsx)(Ue, { className: Ae.menuIcon }), "Reset Position"]
			})]
		})]
	});
}
var qe, Je, Ye = T((() => {
	qe = /* @__PURE__ */ b(E()), xe(), je(), Ge(), Je = O();
})), Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt = T((() => {
	Xe = "_panelContainer_13ra3_1", Ze = "_left_13ra3_33", Qe = "_slideIn_13ra3_1", $e = "_right_13ra3_49", et = "_slideInRight_13ra3_1", tt = "_panelInner_13ra3_85", nt = "_collapseButton_13ra3_99", rt = "_collapseIcon_13ra3_169", it = "_panelHeader_13ra3_191", at = "_headerLeftArea_13ra3_211", ot = "_headerRightArea_13ra3_221", st = "_headerButtonRow_13ra3_235", ct = "_brand_13ra3_247", lt = "_headerIcon_13ra3_259", ut = "_headerTitle_13ra3_271", dt = "_headerBtn_13ra3_281", ft = "_headerBtnIcon_13ra3_307", pt = "_scrollContainer_13ra3_319", mt = "_contentWrapper_13ra3_377", ht = "_panelBody_13ra3_405", gt = "_statusDot_13ra3_459", _t = "_statusDotConnected_13ra3_477", vt = "_statusDotDisconnected_13ra3_487", yt = {
		panelContainer: Xe,
		left: Ze,
		slideIn: Qe,
		right: $e,
		slideInRight: et,
		panelInner: tt,
		collapseButton: nt,
		collapseIcon: rt,
		panelHeader: it,
		headerLeftArea: at,
		headerRightArea: ot,
		headerButtonRow: st,
		brand: ct,
		headerIcon: lt,
		headerTitle: ut,
		headerBtn: dt,
		headerBtnIcon: ft,
		scrollContainer: pt,
		contentWrapper: mt,
		panelBody: ht,
		statusDot: gt,
		statusDotConnected: _t,
		statusDotDisconnected: vt
	};
})), xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, A, pn = T((() => {
	xt = "_container_1uttj_1", St = "_topActionBar_1uttj_19", Ct = "_charBlock_1uttj_31", wt = "_blockHeader_1uttj_53", Tt = "_headerLeft_1uttj_67", Et = "_charName_1uttj_83", Dt = "_headerSwitches_1uttj_103", Ot = "_settingsGearBtn_1uttj_115", kt = "_dashboardContainer_1uttj_151", At = "_uniformControlGrid_1uttj_169", jt = "_avatarContainer_1uttj_183", Mt = "_readOnlyAvatar_1uttj_247", Nt = "_avatarImg_1uttj_273", Pt = "_avatarFallback_1uttj_285", Ft = "_statusComponentContainer_1uttj_305", It = "_tabActive_1uttj_313", Lt = "_gaugeGrid_1uttj_325", Rt = "_gaugeCard_1uttj_337", zt = "_gaugeLabelRow_1uttj_357", Bt = "_gaugeName_1uttj_369", Vt = "_gaugeLabelContainer_1uttj_385", Ht = "_lockIcon_1uttj_401", Ut = "_lockIconActive_1uttj_417", Wt = "_smallNumberInput_1uttj_425", Gt = "_gaugeMaxText_1uttj_465", Kt = "_gaugeValues_1uttj_475", qt = "_gaugeMax_1uttj_465", Jt = "_gaugeTrack_1uttj_497", Yt = "_gaugeFill_1uttj_513", Xt = "_integerRowGrid_1uttj_525", Zt = "_integerBlockCard_1uttj_537", Qt = "_integerFieldLeft_1uttj_563", $t = "_integerFieldName_1uttj_603", en = "_integerFieldControlGroup_1uttj_625", tn = "_integerRowBtn_1uttj_641", nn = "_textStack_1uttj_669", rn = "_textBlockCard_1uttj_681", an = "_textBlockLabel_1uttj_703", on = "_textBlockInputWrapper_1uttj_731", sn = "_textBlockInput_1uttj_731", cn = "_dangerText_1uttj_789", ln = "_dangerTrack_1uttj_791", un = "_dangerFlash_1uttj_793", dn = "_flashDanger_1uttj_1", fn = "_cropperCanvasWrapper_1uttj_807", A = {
		container: xt,
		topActionBar: St,
		charBlock: Ct,
		blockHeader: wt,
		headerLeft: Tt,
		charName: Et,
		headerSwitches: Dt,
		settingsGearBtn: Ot,
		dashboardContainer: kt,
		uniformControlGrid: At,
		avatarContainer: jt,
		readOnlyAvatar: Mt,
		avatarImg: Nt,
		avatarFallback: Pt,
		statusComponentContainer: Ft,
		tabActive: It,
		gaugeGrid: Lt,
		gaugeCard: Rt,
		gaugeLabelRow: zt,
		gaugeName: Bt,
		gaugeLabelContainer: Vt,
		lockIcon: Ht,
		lockIconActive: Ut,
		smallNumberInput: Wt,
		gaugeMaxText: Gt,
		gaugeValues: Kt,
		gaugeMax: qt,
		gaugeTrack: Jt,
		gaugeFill: Yt,
		integerRowGrid: Xt,
		integerBlockCard: Zt,
		integerFieldLeft: Qt,
		integerFieldName: $t,
		integerFieldControlGroup: en,
		integerRowBtn: tn,
		textStack: nn,
		textBlockCard: rn,
		textBlockLabel: an,
		textBlockInputWrapper: on,
		textBlockInput: sn,
		dangerText: cn,
		dangerTrack: ln,
		dangerFlash: un,
		flashDanger: dn,
		cropperCanvasWrapper: fn
	};
})), mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, Wn, Gn, Kn, j, qn = T((() => {
	mn = "_tabContentStack_3eitu_1", hn = "_inlineTabContent_3eitu_15", gn = "_slideDownIn_3eitu_1", _n = "_inlineHeaderLabelRow_3eitu_43", vn = "_inlineSheetTitle_3eitu_57", yn = "_appearanceGrid_3eitu_69", bn = "_appearanceRow_3eitu_81", xn = "_lockIcon_3eitu_93", Sn = "_fieldLabel_3eitu_101", Cn = "_appearanceInputWrapper_3eitu_123", wn = "_relationTargetCard_3eitu_135", Tn = "_relationTargetHeader_3eitu_157", En = "_targetHeaderLeft_3eitu_173", Dn = "_syncBadge_3eitu_189", On = "_targetNameText_3eitu_213", kn = "_lockIconActive_3eitu_243", An = "_flexCenterGap_3eitu_251", jn = "_relationSectionMyPerspective_3eitu_263", Mn = "_relationSectionTargetPerspective_3eitu_281", Nn = "_relationSectionSubTitle_3eitu_301", Pn = "_relationMetricsGrid_3eitu_315", Fn = "_gaugeCard_3eitu_329", In = "_gaugeLabelRow_3eitu_349", Ln = "_gaugeName_3eitu_361", Rn = "_gaugeValues_3eitu_379", zn = "_gaugeTrackWrapper_3eitu_391", Bn = "_gaugeZeroMarker_3eitu_409", Vn = "_gaugeFill_3eitu_427", Hn = "_emptyPlaceholder_3eitu_445", Un = "_textBlockInput_3eitu_459", Wn = "_readOnlyBlock_3eitu_503", Gn = "_readOnlyNumberValue_3eitu_523", Kn = "_emptyPlaceholderInline_3eitu_549", j = {
		tabContentStack: mn,
		inlineTabContent: hn,
		slideDownIn: gn,
		inlineHeaderLabelRow: _n,
		inlineSheetTitle: vn,
		appearanceGrid: yn,
		appearanceRow: bn,
		lockIcon: xn,
		fieldLabel: Sn,
		appearanceInputWrapper: Cn,
		relationTargetCard: wn,
		relationTargetHeader: Tn,
		targetHeaderLeft: En,
		syncBadge: Dn,
		targetNameText: On,
		lockIconActive: kn,
		flexCenterGap: An,
		relationSectionMyPerspective: jn,
		relationSectionTargetPerspective: Mn,
		relationSectionSubTitle: Nn,
		relationMetricsGrid: Pn,
		gaugeCard: Fn,
		gaugeLabelRow: In,
		gaugeName: Ln,
		gaugeValues: Rn,
		gaugeTrackWrapper: zn,
		gaugeZeroMarker: Bn,
		gaugeFill: Vn,
		emptyPlaceholder: Hn,
		textBlockInput: Un,
		readOnlyBlock: Wn,
		readOnlyNumberValue: Gn,
		emptyPlaceholderInline: Kn
	};
}));
//#endregion
//#region src/utils.jsx
function Jn(e, t = "Card") {
	if (!e || typeof e != "string") return null;
	if (e.startsWith("http://") || e.startsWith("https://") || e.startsWith("data:")) return e;
	let n = String(e);
	n.includes("/") && (n = n.split("/").pop());
	try {
		n = decodeURIComponent(n);
	} catch {}
	let r = n.toLowerCase();
	if (r === "default.png" || r === "ghost.png" || r === "user.png" || r === "system.png" || r === "default-user" || r === "default" || r === "user-default.png" || r === "user-default" || r === "none" || r === "") return null;
	if (t === "Card") {
		if (typeof window.getAvatarPath == "function") {
			let t = window.getAvatarPath(e);
			if (t && (t.startsWith("http") || t.startsWith("/") || t.startsWith("."))) return t;
		}
		return `/characters/${encodeURIComponent(n)}`;
	}
	if (t === "Persona") {
		if (window.RPGBridge && typeof window.RPGBridge.getThumbnailUrl == "function") {
			let e = window.RPGBridge.getThumbnailUrl("persona", n);
			if (e) return e;
		}
		return /\.[a-zA-Z0-9]{2,5}$/.test(n) || (n += ".png"), `/api/images/avatars/${encodeURIComponent(n)}`;
	}
	return null;
}
function Yn({ value: e, onChange: t, placeholder: n, className: r, style: i, disabled: a }) {
	let o = (0, $n.useRef)(null), [s, c] = (0, $n.useState)(!1), l = () => {
		let t = o.current;
		t && (t.style.height = "auto", !e || String(e).trim() === "" ? t.style.height = "" : t.style.height = `${t.scrollHeight}px`);
	};
	return (0, $n.useEffect)(() => {
		l();
	}, [e]), /* @__PURE__ */ (0, er.jsx)("textarea", {
		ref: o,
		className: r,
		style: {
			overflowY: "hidden",
			boxSizing: "border-box",
			resize: s && !a ? "vertical" : "none",
			...i
		},
		value: e || "",
		onChange: (e) => {
			t(e.target.value), l();
		},
		onFocus: () => {
			a || (c(!0), l());
		},
		onBlur: () => c(!1),
		placeholder: n,
		rows: 1,
		disabled: a
	});
}
function Xn({ checked: e, onChange: t, label: n, disabled: r = !1, title: i, className: a = "" }) {
	return /* @__PURE__ */ (0, er.jsxs)("label", {
		className: `rpg-switch-row ${a}`.trim(),
		title: i,
		children: [n && /* @__PURE__ */ (0, er.jsx)("span", { children: n }), /* @__PURE__ */ (0, er.jsxs)("div", {
			className: "rpg-switch",
			children: [/* @__PURE__ */ (0, er.jsx)("input", {
				type: "checkbox",
				checked: !!e,
				disabled: r,
				onChange: (e) => t && t(e.target.checked, e)
			}), /* @__PURE__ */ (0, er.jsx)("span", { className: "rpg-slider" })]
		})]
	});
}
function Zn({ onMoveUp: e, onMoveDown: t, isFirst: n = !1, isLast: r = !1, disabled: i = !1 }) {
	return /* @__PURE__ */ (0, er.jsxs)("div", {
		style: {
			display: "inline-flex",
			gap: "2px",
			alignItems: "center"
		},
		children: [/* @__PURE__ */ (0, er.jsx)("button", {
			type: "button",
			className: "rpg-btn-sort",
			disabled: i || n,
			onClick: (t) => {
				t.stopPropagation(), e && e(t);
			},
			title: "Move Up",
			children: "▲"
		}), /* @__PURE__ */ (0, er.jsx)("button", {
			type: "button",
			className: "rpg-btn-sort",
			disabled: i || r,
			onClick: (e) => {
				e.stopPropagation(), t && t(e);
			},
			title: "Move Down",
			children: "▼"
		})]
	});
}
function Qn({ isExpanded: e, onClick: t, className: n = "", title: r, style: i }) {
	return /* @__PURE__ */ (0, er.jsx)("button", {
		type: "button",
		className: `rpg-accordion-arrow ${e ? "expanded" : ""} ${n}`.trim(),
		onClick: (e) => {
			e.stopPropagation(), t && t(e);
		},
		title: r,
		style: i,
		children: "▶"
	});
}
var $n, er, tr = T((() => {
	$n = /* @__PURE__ */ b(E()), er = O();
}));
//#endregion
//#region src/tracker/StatusComponent.jsx
function nr({ char: e, characters: t = [], activeTabs: n, onOpenEditor: r }) {
	let { patchCharacterField: i, uiState: a, updateUiState: o } = he(), s = a.collapsedRelations || {}, c = (t) => {
		let n = `${e.id}_${t}`, r = s[n] === !0;
		o({ collapsedRelations: {
			...s,
			[n]: !r
		} });
	}, l = e.profile || {
		race: "",
		height: "",
		hair: "",
		eye: "",
		personality: ""
	}, u = e.relations || {}, d = Object.entries(u).filter(([e, t]) => t.isInject !== !1);
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: j.tabContentStack,
		children: [n.profile && /* @__PURE__ */ (0, M.jsxs)("div", {
			className: j.inlineTabContent,
			children: [/* @__PURE__ */ (0, M.jsx)("div", {
				className: j.inlineHeaderLabelRow,
				children: /* @__PURE__ */ (0, M.jsx)("span", {
					className: j.inlineSheetTitle,
					children: "Profile"
				})
			}), /* @__PURE__ */ (0, M.jsx)("div", {
				className: j.appearanceGrid,
				children: Object.keys(l).map((t) => {
					let n = e.profileLocks?.[t] || !1;
					return /* @__PURE__ */ (0, M.jsxs)("div", {
						className: j.appearanceRow,
						children: [
							/* @__PURE__ */ (0, M.jsx)(Me, {
								isLocked: n,
								onClick: () => i(e.id, ["profileLocks", t], !n),
								className: `${j.lockIcon} ${n ? j.lockIconActive : ""}`
							}),
							/* @__PURE__ */ (0, M.jsx)("span", {
								className: j.fieldLabel,
								children: t.charAt(0).toUpperCase() + t.slice(1)
							}),
							/* @__PURE__ */ (0, M.jsx)("div", {
								className: j.appearanceInputWrapper,
								children: /* @__PURE__ */ (0, M.jsx)(Yn, {
									className: j.textBlockInput,
									value: l[t] || "",
									onChange: (n) => i(e.id, ["profile", t], n),
									placeholder: `Enter ${t}...`
								})
							})
						]
					}, t);
				})
			})]
		}), n.relations && /* @__PURE__ */ (0, M.jsxs)("div", {
			className: j.inlineTabContent,
			children: [/* @__PURE__ */ (0, M.jsxs)("div", {
				className: j.inlineHeaderLabelRow,
				children: [/* @__PURE__ */ (0, M.jsx)("span", {
					className: j.inlineSheetTitle,
					children: "Relations"
				}), /* @__PURE__ */ (0, M.jsx)("button", {
					type: "button",
					className: "rpg-btn-sm",
					onClick: () => r && r("relations"),
					children: "Open Editor"
				})]
			}), d.length === 0 ? /* @__PURE__ */ (0, M.jsx)("p", {
				className: j.emptyPlaceholder,
				children: "No recorded relations."
			}) : d.map(([n, r]) => {
				let a = n.trim().toLowerCase(), o = t.find((e) => (e.name || "").trim().toLowerCase() === a), l = !!o, u = s[`${e.id}_${n}`] === !0, d = Object.entries(r.values || {}).map(([e, t]) => {
					let n = typeof t == "object" && !!t;
					return {
						name: e,
						value: Number(n ? t.value : t) || 0,
						min: n && t.min !== void 0 ? t.min : -100,
						max: n && t.max !== void 0 ? t.max : 100,
						colorNegative: n && t.colorNegative ? t.colorNegative : "#e74c3c",
						colorPositive: n && t.colorPositive ? t.colorPositive : "#2ecc71"
					};
				}), f = "", p = {};
				if (l) {
					let t = (e.name || "New Character").trim().toLowerCase(), n = Object.keys(o.relations || {}).find((e) => e.trim().toLowerCase() === t), r = n ? o.relations[n] : {};
					f = r.text || "", p = r.values || {};
				} else f = r.targetText || "", p = r.targetValues || {};
				let m = Object.entries(p).map(([e, t]) => {
					let n = typeof t == "object" && !!t;
					return {
						name: e,
						value: Number(n ? t.value : t) || 0,
						min: n && t.min !== void 0 ? t.min : -100,
						max: n && t.max !== void 0 ? t.max : 100,
						colorNegative: n && t.colorNegative ? t.colorNegative : "#e74c3c",
						colorPositive: n && t.colorPositive ? t.colorPositive : "#2ecc71"
					};
				});
				return /* @__PURE__ */ (0, M.jsxs)("div", {
					className: j.relationTargetCard,
					children: [/* @__PURE__ */ (0, M.jsxs)("div", {
						className: j.relationTargetHeader,
						children: [/* @__PURE__ */ (0, M.jsxs)("div", {
							className: j.targetHeaderLeft,
							children: [
								/* @__PURE__ */ (0, M.jsx)(Qn, {
									isExpanded: u,
									onClick: () => c(n)
								}),
								/* @__PURE__ */ (0, M.jsx)("strong", {
									className: j.targetNameText,
									children: n
								}),
								l && /* @__PURE__ */ (0, M.jsx)("span", {
									className: j.syncBadge,
									children: "Synced"
								})
							]
						}), /* @__PURE__ */ (0, M.jsx)("div", {
							className: j.flexCenterGap,
							children: /* @__PURE__ */ (0, M.jsx)(Me, {
								isLocked: r.isLocked,
								onClick: () => i(e.id, [
									"relations",
									n,
									"isLocked"
								], !r.isLocked),
								className: `${j.lockIcon} ${r.isLocked ? j.lockIconActive : ""}`
							})
						})]
					}), u && /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [/* @__PURE__ */ (0, M.jsxs)("div", {
						className: j.relationSectionMyPerspective,
						children: [
							/* @__PURE__ */ (0, M.jsxs)("span", {
								className: j.relationSectionSubTitle,
								children: [
									e.name || "Character",
									" ➔ ",
									n
								]
							}),
							/* @__PURE__ */ (0, M.jsx)("div", {
								className: j.relationDescriptionArea,
								children: /* @__PURE__ */ (0, M.jsx)("div", {
									className: `${j.textBlockInput} ${j.readOnlyBlock}`,
									children: r.text || /* @__PURE__ */ (0, M.jsx)("span", {
										className: j.emptyPlaceholderInline,
										children: "No description defined."
									})
								})
							}),
							d.length > 0 && /* @__PURE__ */ (0, M.jsx)("div", {
								className: j.relationMetricsGrid,
								children: d.map((e) => {
									let t = e.min, n = e.max, r = Number(e.value), i = "0%", a = "0%", o = e.colorPositive;
									if (t < 0 && n > 0) {
										let s = n - t, c = Math.abs(t) / s * 100;
										if (r >= 0) i = `${c}%`, a = `${Math.min(100 - c, r / s * 100)}%`, o = e.colorPositive;
										else {
											let t = Math.abs(r) / s * 100;
											i = `${Math.max(0, c - t)}%`, a = `${Math.min(c, t)}%`, o = e.colorNegative;
										}
									} else {
										let s = n - t || 1, c = Math.min(100, Math.max(0, (r - t) / s * 100));
										i = "0%", a = `${c}%`, o = e.colorPositive;
									}
									return /* @__PURE__ */ (0, M.jsxs)("div", {
										className: j.gaugeCard,
										children: [/* @__PURE__ */ (0, M.jsxs)("div", {
											className: j.gaugeLabelRow,
											children: [/* @__PURE__ */ (0, M.jsx)("span", {
												className: j.gaugeName,
												children: e.name
											}), /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeValues,
												children: /* @__PURE__ */ (0, M.jsx)("span", {
													className: j.readOnlyNumberValue,
													children: e.value
												})
											})]
										}), /* @__PURE__ */ (0, M.jsxs)("div", {
											className: j.gaugeTrackWrapper,
											children: [t < 0 && n > 0 && /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeZeroMarker,
												style: { left: `${Math.abs(t) / (n - t) * 100}%` }
											}), /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeFill,
												style: {
													left: i,
													width: a,
													backgroundColor: o
												}
											})]
										})]
									}, e.name);
								})
							})
						]
					}), /* @__PURE__ */ (0, M.jsxs)("div", {
						className: j.relationSectionTargetPerspective,
						children: [
							/* @__PURE__ */ (0, M.jsxs)("span", {
								className: j.relationSectionSubTitle,
								children: [
									n,
									" ➔ ",
									e.name || "Character"
								]
							}),
							/* @__PURE__ */ (0, M.jsx)("div", {
								className: j.relationDescriptionArea,
								children: /* @__PURE__ */ (0, M.jsx)("div", {
									className: `${j.textBlockInput} ${j.readOnlyBlock}`,
									children: f || /* @__PURE__ */ (0, M.jsx)("span", {
										className: j.emptyPlaceholderInline,
										children: "No description defined."
									})
								})
							}),
							m.length > 0 && /* @__PURE__ */ (0, M.jsx)("div", {
								className: j.relationMetricsGrid,
								children: m.map((e) => {
									let t = e.min, n = e.max, r = Number(e.value), i = "0%", a = "0%", o = e.colorPositive;
									if (t < 0 && n > 0) {
										let s = n - t, c = Math.abs(t) / s * 100;
										if (r >= 0) i = `${c}%`, a = `${Math.min(100 - c, r / s * 100)}%`, o = e.colorPositive;
										else {
											let t = Math.abs(r) / s * 100;
											i = `${Math.max(0, c - t)}%`, a = `${Math.min(c, t)}%`, o = e.colorNegative;
										}
									} else {
										let s = n - t || 1, c = Math.min(100, Math.max(0, (r - t) / s * 100));
										i = "0%", a = `${c}%`, o = e.colorPositive;
									}
									return /* @__PURE__ */ (0, M.jsxs)("div", {
										className: j.gaugeCard,
										children: [/* @__PURE__ */ (0, M.jsxs)("div", {
											className: j.gaugeLabelRow,
											children: [/* @__PURE__ */ (0, M.jsx)("span", {
												className: j.gaugeName,
												children: e.name
											}), /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeValues,
												children: /* @__PURE__ */ (0, M.jsx)("span", {
													className: j.readOnlyNumberValue,
													children: e.value
												})
											})]
										}), /* @__PURE__ */ (0, M.jsxs)("div", {
											className: j.gaugeTrackWrapper,
											children: [t < 0 && n > 0 && /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeZeroMarker,
												style: { left: `${Math.abs(t) / (n - t) * 100}%` }
											}), /* @__PURE__ */ (0, M.jsx)("div", {
												className: j.gaugeFill,
												style: {
													left: i,
													width: a,
													backgroundColor: o
												}
											})]
										})]
									}, e.name);
								})
							})
						]
					})] })]
				}, n);
			})]
		})]
	});
}
var M, rr = T((() => {
	E(), qn(), Ge(), xe(), tr(), M = O();
})), ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, _r, vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur, Wr, Gr, Kr, N, qr = T((() => {
	ir = "_tabContentStack_ofn4r_1", ar = "_inlineTabContent_ofn4r_15", or = "_slideDownIn_ofn4r_1", sr = "_inlineHeaderLabelRow_ofn4r_43", cr = "_inlineSheetTitle_ofn4r_57", lr = "_flexCenterGap_ofn4r_69", ur = "_lockIcon_ofn4r_81", dr = "_lockIconActive_ofn4r_97", fr = "_sidebarInventoryGrid_ofn4r_107", pr = "_sidebarSection_ofn4r_119", mr = "_sidebarSectionHeader_ofn4r_131", hr = "_sidebarSectionTitleRow_ofn4r_145", gr = "_sidebarSectionTitle_ofn4r_145", _r = "_sideBySideRow_ofn4r_173", vr = "_sidebarEquipSlot_ofn4r_185", yr = "_sidebarStorageSlot_ofn4r_185", br = "_slotSmallLabel_ofn4r_209", xr = "_itemInfoStack_ofn4r_221", Sr = "_itemSidebarText_ofn4r_231", Cr = "_containerBadge_ofn4r_247", wr = "_itemSidebarDescText_ofn4r_275", Tr = "_itemSidebarDescTextIndented_ofn4r_287", Er = "_sidebarStorageHeaderRow_ofn4r_299", Dr = "_sidebarStorageList_ofn4r_313", Or = "_storageItemBlock_ofn4r_325", kr = "_itemMainLine_ofn4r_337", Ar = "_itemBullet_ofn4r_351", jr = "_qtyBadge_ofn4r_363", Mr = "_currencyBadge_ofn4r_381", Nr = "_assetBadge_ofn4r_405", Pr = "_emptyTextIndicator_ofn4r_427", Fr = "_questContainer_ofn4r_439", Ir = "_questContentBlock_ofn4r_453", Lr = "_questCompleted_ofn4r_475", Rr = "_textStrike_ofn4r_483", zr = "_questHeaderRow_ofn4r_491", Br = "_questTitleInputText_ofn4r_505", Vr = "_sideQuestHeader_ofn4r_523", Hr = "_questsListContainer_ofn4r_535", Ur = "_questSideHeaderRow_ofn4r_547", Wr = "_questSideIndex_ofn4r_561", Gr = "_emptyPlaceholder_ofn4r_573", Kr = "_textBlockInput_ofn4r_587", N = {
		tabContentStack: ir,
		inlineTabContent: ar,
		slideDownIn: or,
		inlineHeaderLabelRow: sr,
		inlineSheetTitle: cr,
		flexCenterGap: lr,
		lockIcon: ur,
		lockIconActive: dr,
		sidebarInventoryGrid: fr,
		sidebarSection: pr,
		sidebarSectionHeader: mr,
		sidebarSectionTitleRow: hr,
		sidebarSectionTitle: gr,
		sideBySideRow: _r,
		sidebarEquipSlot: vr,
		sidebarStorageSlot: yr,
		slotSmallLabel: br,
		itemInfoStack: xr,
		itemSidebarText: Sr,
		containerBadge: Cr,
		itemSidebarDescText: wr,
		itemSidebarDescTextIndented: Tr,
		sidebarStorageHeaderRow: Er,
		sidebarStorageList: Dr,
		storageItemBlock: Or,
		itemMainLine: kr,
		itemBullet: Ar,
		qtyBadge: jr,
		currencyBadge: Mr,
		assetBadge: Nr,
		emptyTextIndicator: Pr,
		questContainer: Fr,
		questContentBlock: Ir,
		questCompleted: Lr,
		textStrike: Rr,
		questHeaderRow: zr,
		questTitleInputText: Br,
		sideQuestHeader: Vr,
		questsListContainer: Hr,
		questSideHeaderRow: Ur,
		questSideIndex: Wr,
		emptyPlaceholder: Gr,
		textBlockInput: Kr
	};
}));
//#endregion
//#region src/tracker/PlayerComponent.jsx
function Jr({ char: e, activeTabs: t, onOpenEditor: n }) {
	let { patchCharacterField: r } = he(), i = e.inventory || {
		equipment: {
			right_hand: null,
			left_hand: null
		},
		storage: {
			backpack: [],
			pouch: []
		},
		storageLocks: {}
	}, a = e.quests || {
		main: {
			name: "",
			desc: ""
		},
		sides: []
	}, o = (t, n) => {
		r(e.id, [
			"quests",
			"main",
			t
		], n);
	}, s = () => {
		let t = a.sides || [];
		r(e.id, ["quests", "sides"], [...t, {
			id: `quest_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
			name: "",
			desc: "",
			isCompleted: !1,
			isLocked: !1
		}]);
	}, c = (t, n, i) => {
		let o = (a.sides || []).findIndex((e) => e.id === t);
		o !== -1 && r(e.id, [
			"quests",
			"sides",
			o,
			n
		], i);
	}, l = (t) => {
		let n = a.sides || [];
		r(e.id, ["quests", "sides"], n.filter((e) => e.id !== t));
	};
	return /* @__PURE__ */ (0, P.jsxs)("div", {
		className: N.tabContentStack,
		children: [t.inventory && /* @__PURE__ */ (0, P.jsxs)("div", {
			className: N.inlineTabContent,
			children: [/* @__PURE__ */ (0, P.jsxs)("div", {
				className: N.inlineHeaderLabelRow,
				children: [/* @__PURE__ */ (0, P.jsx)("span", {
					className: N.inlineSheetTitle,
					children: "Inventory"
				}), /* @__PURE__ */ (0, P.jsx)("div", {
					className: N.flexCenterGap,
					children: /* @__PURE__ */ (0, P.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => n && n("inventory"),
						children: "Open Editor"
					})
				})]
			}), /* @__PURE__ */ (0, P.jsxs)("div", {
				className: N.sidebarInventoryGrid,
				children: [/* @__PURE__ */ (0, P.jsxs)("div", {
					className: N.sidebarSection,
					children: [/* @__PURE__ */ (0, P.jsxs)("div", {
						className: N.sidebarSectionHeader,
						children: [/* @__PURE__ */ (0, P.jsxs)("div", {
							className: N.sidebarSectionTitleRow,
							children: [/* @__PURE__ */ (0, P.jsx)(Me, {
								isLocked: i.equipIsLocked,
								onClick: () => r(e.id, ["inventory", "equipIsLocked"], !i.equipIsLocked),
								className: `${N.lockIcon} ${i.equipIsLocked ? N.lockIconActive : ""}`
							}), /* @__PURE__ */ (0, P.jsx)("span", {
								className: N.sidebarSectionTitle,
								children: "Equipment"
							})]
						}), /* @__PURE__ */ (0, P.jsx)(Xn, {
							label: "Inject",
							title: "Toggle Prompt Injection",
							checked: i.equipIsInject !== !1,
							onChange: (t) => r(e.id, ["inventory", "equipIsInject"], t)
						})]
					}), /* @__PURE__ */ (0, P.jsx)("div", {
						className: N.sideBySideRow,
						children: Object.entries(i.equipment || {}).map(([e, t]) => /* @__PURE__ */ (0, P.jsxs)("div", {
							className: N.sidebarEquipSlot,
							title: t?.desc || "",
							children: [/* @__PURE__ */ (0, P.jsx)("span", {
								className: N.slotSmallLabel,
								children: e.charAt(0).toUpperCase() + e.slice(1).replace("_", " ")
							}), /* @__PURE__ */ (0, P.jsxs)("div", {
								className: N.itemInfoStack,
								children: [/* @__PURE__ */ (0, P.jsxs)("span", {
									className: N.itemSidebarText,
									children: [t ? t.name : "Empty", t && t.isContainer && /* @__PURE__ */ (0, P.jsx)("span", {
										className: N.containerBadge,
										children: "Container"
									})]
								}), t && t.desc && /* @__PURE__ */ (0, P.jsx)("span", {
									className: N.itemSidebarDescText,
									children: t.desc
								})]
							})]
						}, e))
					})]
				}), /* @__PURE__ */ (0, P.jsxs)("div", {
					className: N.sidebarSection,
					children: [/* @__PURE__ */ (0, P.jsxs)("div", {
						className: N.sidebarSectionHeader,
						children: [/* @__PURE__ */ (0, P.jsx)("div", {
							className: N.sidebarSectionTitleRow,
							children: /* @__PURE__ */ (0, P.jsx)("span", {
								className: N.sidebarSectionTitle,
								children: "Storage Containers"
							})
						}), /* @__PURE__ */ (0, P.jsx)(Xn, {
							label: "Inject",
							title: "Toggle Prompt Injection",
							checked: i.storageIsInject !== !1,
							onChange: (t) => r(e.id, ["inventory", "storageIsInject"], t)
						})]
					}), /* @__PURE__ */ (0, P.jsx)("div", {
						className: N.sideBySideRow,
						children: Object.entries(i.storage || {}).map(([t, n]) => {
							let a = Array.isArray(n) ? n : [], o = i.storageLocks?.[t] || !1;
							return /* @__PURE__ */ (0, P.jsxs)("div", {
								className: N.sidebarStorageSlot,
								children: [/* @__PURE__ */ (0, P.jsxs)("div", {
									className: N.sidebarStorageHeaderRow,
									children: [/* @__PURE__ */ (0, P.jsxs)("span", {
										className: N.slotSmallLabel,
										style: { margin: 0 },
										children: [
											t.charAt(0).toUpperCase() + t.slice(1),
											" (",
											a.length,
											")"
										]
									}), /* @__PURE__ */ (0, P.jsx)(Me, {
										isLocked: o,
										onClick: () => r(e.id, [
											"inventory",
											"storageLocks",
											t
										], !o),
										className: `${N.lockIcon} ${o ? N.lockIconActive : ""}`,
										size: 11
									})]
								}), /* @__PURE__ */ (0, P.jsxs)("div", {
									className: N.sidebarStorageList,
									children: [a.map((e, t) => {
										let n = e.type || "general";
										return /* @__PURE__ */ (0, P.jsxs)("div", {
											className: `${N.storageItemBlock} ${N[n]}`,
											title: e.desc || "",
											children: [/* @__PURE__ */ (0, P.jsxs)("div", {
												className: N.itemMainLine,
												children: [
													/* @__PURE__ */ (0, P.jsx)("span", {
														className: N.itemBullet,
														children: "•"
													}),
													/* @__PURE__ */ (0, P.jsx)("span", {
														className: N.itemSidebarText,
														children: e.name || "(Unnamed)"
													}),
													n === "general" && e.quantity > 1 && /* @__PURE__ */ (0, P.jsxs)("span", {
														className: N.qtyBadge,
														children: ["x", e.quantity]
													}),
													n === "currency" && /* @__PURE__ */ (0, P.jsx)("span", {
														className: N.currencyBadge,
														children: e.quantity === void 0 ? 0 : e.quantity
													}),
													n === "asset" && /* @__PURE__ */ (0, P.jsxs)("span", {
														className: N.assetBadge,
														children: [
															e.assetValue?.amount || 0,
															" ",
															e.assetValue?.currencyName || "Gold"
														]
													})
												]
											}), n !== "currency" && e.desc && /* @__PURE__ */ (0, P.jsx)("span", {
												className: N.itemSidebarDescTextIndented,
												children: e.desc
											})]
										}, e.id || t);
									}), a.length === 0 && /* @__PURE__ */ (0, P.jsx)("span", {
										className: N.emptyTextIndicator,
										children: "No items"
									})]
								})]
							}, t);
						})
					})]
				})]
			})]
		}), t.quests && /* @__PURE__ */ (0, P.jsxs)("div", {
			className: N.inlineTabContent,
			children: [
				/* @__PURE__ */ (0, P.jsx)("div", {
					className: N.inlineHeaderLabelRow,
					children: /* @__PURE__ */ (0, P.jsx)("span", {
						className: N.inlineSheetTitle,
						children: "Quest"
					})
				}),
				/* @__PURE__ */ (0, P.jsx)("div", {
					className: N.questContainer,
					children: /* @__PURE__ */ (0, P.jsxs)("div", {
						className: `${N.questContentBlock} ${a.main?.isCompleted ? N.questCompleted : ""}`,
						children: [/* @__PURE__ */ (0, P.jsxs)("div", {
							className: N.questHeaderRow,
							children: [
								/* @__PURE__ */ (0, P.jsx)(Pe, {
									checked: a.main?.isCompleted || !1,
									onClick: () => o("isCompleted", !a.main?.isCompleted)
								}),
								/* @__PURE__ */ (0, P.jsx)("input", {
									type: "text",
									className: `${N.textBlockInput} ${N.questTitleInputText} ${a.main?.isCompleted ? N.textStrike : ""}`,
									value: a.main?.name || "",
									onChange: (e) => o("name", e.target.value),
									placeholder: "Main Quest Title..."
								}),
								/* @__PURE__ */ (0, P.jsx)(Me, {
									isLocked: a.main?.isLocked,
									onClick: () => o("isLocked", !a.main?.isLocked),
									className: `${N.lockIcon} ${a.main?.isLocked ? N.lockIconActive : ""}`
								})
							]
						}), /* @__PURE__ */ (0, P.jsx)("div", {
							className: a.main?.isCompleted ? N.textStrike : "",
							children: /* @__PURE__ */ (0, P.jsx)(Yn, {
								className: N.textBlockInput,
								value: a.main?.desc || "",
								onChange: (e) => o("desc", e),
								placeholder: "Quest details..."
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, P.jsxs)("div", {
					className: `${N.inlineHeaderLabelRow} ${N.sideQuestHeader}`,
					children: [/* @__PURE__ */ (0, P.jsx)("span", {
						className: N.inlineSheetTitle,
						children: "Side Quests"
					}), /* @__PURE__ */ (0, P.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: s,
						children: "+ Add Side"
					})]
				}),
				/* @__PURE__ */ (0, P.jsx)("div", {
					className: N.questsListContainer,
					children: !a.sides || a.sides.length === 0 ? /* @__PURE__ */ (0, P.jsx)("p", {
						className: N.emptyPlaceholder,
						children: "No active side quests."
					}) : a.sides.map((e, t) => /* @__PURE__ */ (0, P.jsxs)("div", {
						className: `${N.questContentBlock} ${e.isCompleted ? N.questCompleted : ""}`,
						children: [
							/* @__PURE__ */ (0, P.jsxs)("div", {
								className: N.questSideHeaderRow,
								children: [/* @__PURE__ */ (0, P.jsxs)("span", {
									className: N.questSideIndex,
									children: ["Side Quest ", t + 1]
								}), /* @__PURE__ */ (0, P.jsx)("button", {
									type: "button",
									className: "rpg-btn-del-text",
									onClick: () => l(e.id),
									children: "×"
								})]
							}),
							/* @__PURE__ */ (0, P.jsxs)("div", {
								className: N.questHeaderRow,
								children: [
									/* @__PURE__ */ (0, P.jsx)(Pe, {
										checked: e.isCompleted || !1,
										onClick: () => c(e.id, "isCompleted", !e.isCompleted)
									}),
									/* @__PURE__ */ (0, P.jsx)("input", {
										type: "text",
										className: `${N.textBlockInput} ${N.questTitleInputText} ${e.isCompleted ? N.textStrike : ""}`,
										value: e.name || "",
										onChange: (t) => c(e.id, "name", t.target.value),
										placeholder: "Side Quest Title..."
									}),
									/* @__PURE__ */ (0, P.jsx)(Me, {
										isLocked: e.isLocked,
										onClick: () => c(e.id, "isLocked", !e.isLocked),
										className: `${N.lockIcon} ${e.isLocked ? N.lockIconActive : ""}`
									})
								]
							}),
							/* @__PURE__ */ (0, P.jsx)("div", {
								className: e.isCompleted ? N.textStrike : "",
								children: /* @__PURE__ */ (0, P.jsx)(Yn, {
									className: N.textBlockInput,
									value: e.desc || "",
									onChange: (t) => c(e.id, "desc", t),
									placeholder: "Quest details..."
								})
							})
						]
					}, e.id))
				})
			]
		})]
	});
}
var P, Yr = T((() => {
	E(), qr(), Ge(), xe(), tr(), P = O();
})), Xr, Zr, Qr, $r, ei, ti, ni, ri, ii, ai, oi, si, ci, li, ui, di, fi, pi, mi = T((() => {
	Xr = "_presetBar_1gqp4_1", Zr = "_presetInputContainer_1gqp4_12", Qr = "_fieldLabel_1gqp4_20", $r = "_presetNameInput_1gqp4_26", ei = "_nameInput_1gqp4_27", ti = "_notice_1gqp4_43", ni = "_noticeError_1gqp4_58", ri = "_refreshButton_1gqp4_62", ii = "_presetDropdown_1gqp4_78", ai = "_presetDropdownItem_1gqp4_88", oi = "_presetDropdownItemLoadArea_1gqp4_101", si = "_presetItemName_1gqp4_121", ci = "_presetDropdownEmpty_1gqp4_128", li = "_listHint_1gqp4_135", ui = "_charItem_1gqp4_142", di = "_actions_1gqp4_157", fi = "_charIdBadge_1gqp4_164", pi = {
		presetBar: Xr,
		presetInputContainer: Zr,
		fieldLabel: Qr,
		presetNameInput: $r,
		nameInput: ei,
		notice: ti,
		noticeError: ni,
		refreshButton: ri,
		presetDropdown: ii,
		presetDropdownItem: ai,
		presetDropdownItemLoadArea: oi,
		presetItemName: si,
		presetDropdownEmpty: ci,
		listHint: li,
		charItem: ui,
		actions: di,
		charIdBadge: fi
	};
}));
//#endregion
//#region src/editor/SortOrder.js
function hi(e, t, n) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function gi(e, t, n = (e) => e.id) {
	let r = new Set(t.map(n)), i = e.filter((e) => r.has(n(e))).map(n);
	if (i.length !== t.length || r.size !== t.length || new Set(i).size !== t.length) return e;
	let a = 0;
	return e.map((e) => r.has(n(e)) ? t[a++] : e);
}
var _i = T((() => {})), vi, yi, bi, xi, Si, Ci = T((() => {
	vi = "_list_tbwy5_1", yi = "_handle_tbwy5_26", bi = "_preview_tbwy5_60", xi = "_srOnly_tbwy5_76", Si = {
		list: vi,
		handle: yi,
		preview: bi,
		srOnly: xi
	};
}));
//#endregion
//#region src/editor/SortableList.jsx
function wi({ items: e, onReorder: t, children: n, label: r, disabled: i = !1, getId: a = Di, getLabel: o = Oi, sessionKey: s }) {
	let c = (0, Ti.useId)(), l = (0, Ti.useRef)(null), u = (0, Ti.useRef)(/* @__PURE__ */ new Map()), d = (0, Ti.useRef)(/* @__PURE__ */ new Map()), f = (0, Ti.useRef)(null), p = (0, Ti.useRef)(null), m = (0, Ti.useRef)(null);
	m.current = {
		items: e,
		onReorder: t,
		getId: a,
		getLabel: o,
		disabled: i,
		sessionKey: s
	};
	let [h, g] = (0, Ti.useState)(null), [_, v] = (0, Ti.useState)(""), y = () => {
		let e = f.current;
		g(e?.active ? { ...e } : null);
	}, b = (e = !1) => {
		let t = f.current;
		if (!t) return;
		f.current = null, cancelAnimationFrame(p.current), p.current = null, g(null);
		let { items: n, getId: r, getLabel: i, onReorder: a } = m.current, o = n.findIndex((e) => r(e) === t.id);
		if (!(o < 0 || !t.active)) {
			if (e || m.current.disabled || t.sessionKey !== m.current.sessionKey) v(`Reordering ${i(n[o])} cancelled.`);
			else {
				let e = Math.min(t.toIndex, n.length - 1), r = hi(n, o, e);
				r !== n && a(r), v(`${i(n[o])} moved to position ${e + 1} of ${n.length}.`);
			}
			t.mode === "keyboard" && requestAnimationFrame(() => d.current.get(t.id)?.focus());
		}
	};
	(0, Ti.useEffect)(() => {
		let e = () => {
			let e = f.current;
			if (!e?.active || e.mode !== "pointer") return;
			let { items: t, getId: n } = m.current, r = t.findIndex((t) => n(t) === e.id);
			if (r < 0) {
				b(!0);
				return;
			}
			let i = t.length;
			for (let r = 0; r < t.length; r++) {
				let a = u.current.get(n(t[r]))?.getBoundingClientRect();
				if (a && e.y < a.top + a.height / 2) {
					i = r;
					break;
				}
			}
			e.toIndex = i > r ? i - 1 : i, y();
		}, t = () => {
			let n = f.current;
			if (!n?.active || n.mode !== "pointer") return;
			let r = n.scroller;
			if (r) {
				let t = r.getBoundingClientRect(), i = Math.min(48, t.height / 4), a = 0;
				n.y < t.top + i ? a = -Math.min(16, (t.top + i - n.y) / 3) : n.y > t.bottom - i && (a = Math.min(16, (n.y - t.bottom + i) / 3)), a && (r.scrollTop += a, e());
			}
			p.current = requestAnimationFrame(t);
		}, n = (n) => {
			let r = f.current;
			if (!(r?.mode !== "pointer" || r.pointerId !== n.pointerId)) {
				if (m.current.disabled) {
					b(!0);
					return;
				}
				if (r.x = n.clientX, r.y = n.clientY, !r.active) {
					if (Math.hypot(r.x - r.startX, r.y - r.startY) < 6) return;
					r.active = !0, v(`Moving ${r.name}. Release to place it, or press Escape to cancel.`), p.current = requestAnimationFrame(t);
				}
				n.preventDefault(), e();
			}
		}, r = (e) => {
			f.current?.mode === "pointer" && f.current.pointerId === e.pointerId && b();
		}, i = (e) => {
			f.current?.pointerId === e.pointerId && b(!0);
		}, a = (e) => {
			e.key === "Escape" && f.current && (e.preventDefault(), e.stopPropagation(), b(!0));
		}, o = () => b(!0);
		return window.addEventListener("pointermove", n, { passive: !1 }), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", i), window.addEventListener("keydown", a, !0), window.addEventListener("blur", o), () => {
			window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", i), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", o), cancelAnimationFrame(p.current), f.current = null;
		};
	}, []), (0, Ti.useEffect)(() => {
		f.current && (i || f.current.sessionKey !== s || !e.some((e) => a(e) === f.current.id)) && b(!0);
	}, [
		e,
		a,
		i,
		s
	]);
	let x = (t, n) => {
		if (i || e.length < 2 || t.button !== 0 || t.isPrimary === !1) return;
		t.preventDefault(), f.current && b(!0), t.currentTarget.focus({ preventScroll: !0 });
		let r = a(n), c = l.current?.parentElement;
		for (; c && !/(auto|scroll)/.test(getComputedStyle(c).overflowY);) c = c.parentElement;
		f.current = {
			mode: "pointer",
			id: r,
			sessionKey: s,
			name: o(n),
			active: !1,
			pointerId: t.pointerId,
			startX: t.clientX,
			startY: t.clientY,
			x: t.clientX,
			y: t.clientY,
			toIndex: e.findIndex((e) => a(e) === r),
			scroller: c
		};
		try {
			t.currentTarget.setPointerCapture?.(t.pointerId);
		} catch {}
	}, S = (t, n) => {
		if (i || e.length < 2) return;
		let r = a(n), c = f.current;
		if (t.key === " " || t.key === "Enter") t.preventDefault(), c?.mode === "keyboard" && c.id === r ? b() : (c && b(!0), f.current = {
			mode: "keyboard",
			id: r,
			sessionKey: s,
			name: o(n),
			active: !0,
			toIndex: e.findIndex((e) => a(e) === r)
		}, y(), v(`Picked up ${o(n)}. Use arrow keys to move, Space to place, or Escape to cancel.`));
		else if (t.key === "Tab" && c?.mode === "keyboard") b(!0);
		else if (c?.mode === "keyboard" && c.id === r && [
			"ArrowUp",
			"ArrowDown",
			"Home",
			"End"
		].includes(t.key)) {
			t.preventDefault();
			let r = t.key === "Home" ? 0 : t.key === "End" ? e.length - 1 : c.toIndex + (t.key === "ArrowUp" ? -1 : 1);
			c.toIndex = Math.max(0, Math.min(e.length - 1, r)), y();
			let i = e[c.toIndex];
			u.current.get(a(i))?.scrollIntoView({ block: "nearest" }), v(`${o(n)}, position ${c.toIndex + 1} of ${e.length}.`);
		}
	}, C = h ? e.findIndex((e) => a(e) === h.id) : -1;
	return /* @__PURE__ */ (0, Ei.jsxs)("div", {
		className: Si.list,
		ref: l,
		role: "list",
		"aria-label": r,
		children: [
			/* @__PURE__ */ (0, Ei.jsx)("span", {
				className: Si.srOnly,
				id: c,
				children: "Drag to reorder. With a keyboard, press Space to pick up, use arrow keys, then Space to place or Escape to cancel."
			}),
			e.map((t, r) => {
				let s = a(t), l = h && h.toIndex !== C && r === h.toIndex ? h.toIndex > C ? "after" : "before" : void 0, f = {
					ref: (e) => {
						e ? u.current.set(s, e) : u.current.delete(s);
					},
					role: "listitem",
					"data-sortable-id": s,
					"data-dragging": h?.id === s || void 0,
					"data-drop-position": l
				}, p = /* @__PURE__ */ (0, Ei.jsx)("button", {
					type: "button",
					className: Si.handle,
					ref: (e) => {
						e ? d.current.set(s, e) : d.current.delete(s);
					},
					"aria-label": `Reorder ${o(t)}`,
					"aria-describedby": c,
					"aria-pressed": h?.id === s,
					title: `Drag to reorder ${o(t)}; keyboard: Space, arrows, Space`,
					disabled: i || e.length < 2,
					onPointerDown: (e) => x(e, t),
					onKeyDown: (e) => S(e, t),
					onClick: (e) => e.preventDefault(),
					children: /* @__PURE__ */ (0, Ei.jsx)("span", {
						"aria-hidden": "true",
						children: "⠿"
					})
				});
				return /* @__PURE__ */ (0, Ei.jsx)(Ti.Fragment, { children: n(t, {
					itemProps: f,
					dragHandle: p,
					index: r
				}) }, s);
			}),
			h?.mode === "pointer" && /* @__PURE__ */ (0, Ei.jsx)("div", {
				className: Si.preview,
				"aria-hidden": "true",
				style: {
					left: Math.min(h.x + 12, window.innerWidth - 180),
					top: Math.min(h.y + 12, window.innerHeight - 44)
				},
				children: h.name
			}),
			/* @__PURE__ */ (0, Ei.jsx)("span", {
				className: Si.srOnly,
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				children: _
			})
		]
	});
}
var Ti, Ei, Di, Oi, ki = T((() => {
	Ti = /* @__PURE__ */ b(E()), _i(), Ci(), Ei = O(), Di = (e) => e.id, Oi = (e) => e.name || String(e.id);
})), Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki, qi, Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, fa, pa, ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra, za, Ba, F, Va = T((() => {
	Ai = "_headerNav_943y0_1", ji = "_charNameInput_943y0_15", Mi = "_statEditorDetail_943y0_37", Ni = "_sectionWrapper_943y0_49", Pi = "_sectionHeaderLine_943y0_63", Fi = "_emptySectionText_943y0_89", Ii = "_schemaItem_943y0_103", Li = "_itemExpanded_943y0_119", Ri = "_itemHeader_943y0_129", zi = "_headerLeftZone_943y0_145", Bi = "_headerRightZone_943y0_157", Vi = "_itemFields_943y0_169", Hi = "_inlineRow_943y0_187", Ui = "_fixedBadge_943y0_265", Wi = "_appearanceSection_943y0_285", Gi = "_relationsTabBody_943y0_293", Ki = "_inventoryTabBody_943y0_295", qi = "_tabHeaderRow_943y0_309", Ji = "_relationCard_943y0_335", Yi = "_relationCardHeader_943y0_355", Xi = "_metricBlock_943y0_379", Zi = "_metricHeaderRow_943y0_399", Qi = "_metricValueGroup_943y0_415", $i = "_metricValueInput_943y0_429", ea = "_metricConfigRow_943y0_463", ta = "_invSection_943y0_483", na = "_invSectionTitle_943y0_491", ra = "_invEquipGrid_943y0_505", ia = "_invStorageGrid_943y0_507", aa = "_invSlotCard_943y0_519", oa = "_slotHeader_943y0_541", sa = "_emptyText_943y0_555", ca = "_invStorageBox_943y0_569", la = "_invStorageItemsList_943y0_589", ua = "_invItemRow_943y0_603", da = "_itemTitleLine_943y0_623", fa = "_itemDescLine_943y0_639", pa = "_itemQtyBox_943y0_657", ma = "_itemQtyInputRefactored_943y0_673", ha = "_itemTypeSelectWrapper_943y0_723", ga = "_assetValueGroup_943y0_737", _a = "_assetAmountInput_943y0_753", va = "_assetCurrencyInput_943y0_779", ya = "_limitInput_943y0_805", ba = "_nameInput_943y0_829", xa = "_descTextarea_943y0_851", Sa = "_metricNameInput_943y0_877", Ca = "_metricLimitInput_943y0_903", wa = "_colorPickerInput_943y0_925", Ta = "_syncBadge_943y0_943", Ea = "_metricLimitWrapper_943y0_961", Da = "_metricLimitLabel_943y0_973", Oa = "_flexCenterGroup_943y0_983", ka = "_flexCenterGroupSmall_943y0_995", Aa = "_flexColumnFull_943y0_1007", ja = "_flexItemLine_943y0_1021", Ma = "_slotInputOuter_943y0_1033", Na = "_slotRenameInputRefactored_943y0_1049", Pa = "_itemTitleInputRefactored_943y0_1071", Fa = "_itemDescInputRefactored_943y0_1115", Ia = "_flatHeaderRow_943y0_1153", La = "_flatHeaderTitle_943y0_1173", Ra = "_accordionSeparator_943y0_1185", za = "_dragHandleIconWrapper_943y0_1199", Ba = "_spacedHeaderButtonGroup_943y0_1245", F = {
		headerNav: Ai,
		charNameInput: ji,
		statEditorDetail: Mi,
		sectionWrapper: Ni,
		sectionHeaderLine: Pi,
		emptySectionText: Fi,
		schemaItem: Ii,
		itemExpanded: Li,
		itemHeader: Ri,
		headerLeftZone: zi,
		headerRightZone: Bi,
		itemFields: Vi,
		inlineRow: Hi,
		fixedBadge: Ui,
		appearanceSection: Wi,
		relationsTabBody: Gi,
		inventoryTabBody: Ki,
		tabHeaderRow: qi,
		relationCard: Ji,
		relationCardHeader: Yi,
		metricBlock: Xi,
		metricHeaderRow: Zi,
		metricValueGroup: Qi,
		metricValueInput: $i,
		metricConfigRow: ea,
		invSection: ta,
		invSectionTitle: na,
		invEquipGrid: ra,
		invStorageGrid: ia,
		invSlotCard: aa,
		slotHeader: oa,
		emptyText: sa,
		invStorageBox: ca,
		invStorageItemsList: la,
		invItemRow: ua,
		itemTitleLine: da,
		itemDescLine: fa,
		itemQtyBox: pa,
		itemQtyInputRefactored: ma,
		itemTypeSelectWrapper: ha,
		assetValueGroup: ga,
		assetAmountInput: _a,
		assetCurrencyInput: va,
		limitInput: ya,
		nameInput: ba,
		descTextarea: xa,
		metricNameInput: Sa,
		metricLimitInput: Ca,
		colorPickerInput: wa,
		syncBadge: Ta,
		metricLimitWrapper: Ea,
		metricLimitLabel: Da,
		flexCenterGroup: Oa,
		flexCenterGroupSmall: ka,
		flexColumnFull: Aa,
		flexItemLine: ja,
		slotInputOuter: Ma,
		slotRenameInputRefactored: Na,
		itemTitleInputRefactored: Pa,
		itemDescInputRefactored: Fa,
		flatHeaderRow: Ia,
		flatHeaderTitle: La,
		accordionSeparator: Ra,
		dragHandleIconWrapper: za,
		spacedHeaderButtonGroup: Ba
	};
}));
//#endregion
//#region src/editor/StatusSpecsTab.jsx
function Ha({ type: e = "consumable", min: t = 0, max: n = 100, color: r = "#e74c3c", disabled: i = !1, onChange: a }) {
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: F.itemFields,
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.inlineRow,
				children: [/* @__PURE__ */ (0, I.jsx)("label", { children: "Type" }), /* @__PURE__ */ (0, I.jsxs)("select", {
					value: e,
					disabled: i,
					onChange: (e) => a && a("type", e.target.value),
					className: "rpg-select-custom",
					children: [
						/* @__PURE__ */ (0, I.jsx)("option", {
							value: "consumable",
							children: "Consumable (Max ➔ 0)"
						}),
						/* @__PURE__ */ (0, I.jsx)("option", {
							value: "stacking",
							children: "Stacking (0 ➔ Max)"
						}),
						/* @__PURE__ */ (0, I.jsx)("option", {
							value: "integer",
							children: "Integer"
						}),
						/* @__PURE__ */ (0, I.jsx)("option", {
							value: "text",
							children: "Text"
						})
					]
				})]
			}),
			e !== "text" && /* @__PURE__ */ (0, I.jsxs)(I.Fragment, { children: [/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.inlineRow,
				children: [/* @__PURE__ */ (0, I.jsx)("label", { children: "Min Limit" }), /* @__PURE__ */ (0, I.jsx)("input", {
					type: "number",
					disabled: i,
					value: t ?? 0,
					onChange: (e) => a && a("min", Number(e.target.value))
				})]
			}), /* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.inlineRow,
				children: [/* @__PURE__ */ (0, I.jsx)("label", { children: "Max Limit" }), /* @__PURE__ */ (0, I.jsx)("input", {
					type: "number",
					disabled: i,
					value: n ?? 100,
					onChange: (e) => a && a("max", Number(e.target.value))
				})]
			})] }),
			["consumable", "stacking"].includes(e) && /* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.inlineRow,
				children: [/* @__PURE__ */ (0, I.jsx)("label", { children: "Visual Color" }), /* @__PURE__ */ (0, I.jsx)("input", {
					type: "color",
					disabled: i,
					value: r || (e === "stacking" ? "#3498db" : "#e74c3c"),
					onChange: (e) => a && a("color", e.target.value)
				})]
			})
		]
	});
}
function Ua({ charId: e, targetChar: t, localCharacters: n, setLocalCharacters: r, expandedIds: i, setExpandedIds: a, updateSchemaField: o, handleUpdateNestedField: s }) {
	let [c, l] = (0, Wa.useState)("0~100"), [u, d] = (0, Wa.useState)(0), [f, p] = (0, Wa.useState)(100), [m, h] = (0, Wa.useState)("0~100"), [g, _] = (0, Wa.useState)(0), [v, y] = (0, Wa.useState)(100), b = (t.statusSchema || []).filter((e) => e.type !== "relation_schema"), x = (e) => ({
		gauge: e.filter((e) => ["stacking", "consumable"].includes(e.type)),
		integer: e.filter((e) => e.type === "integer"),
		text: e.filter((e) => e.type === "text")
	}), S = (e) => {
		a((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, C = (i, o = 0, s = 100) => {
		let c = (t?.statusSchema || []).map((e) => e.id), l = "NewField", u = l, d = 1;
		for (; c.includes(u);) u = `${l}_${d}`, d++;
		let f = {
			id: u,
			name: u === l ? "NewField" : `NewField ${d - 1}`,
			type: i,
			min: i === "text" ? null : o,
			max: i === "text" ? null : s,
			color: i === "stacking" ? "#3498db" : i === "consumable" ? "#e74c3c" : void 0,
			isLocked: !1,
			isInject: !0
		};
		r(n.map((t) => t.id === e ? {
			...t,
			statusSchema: [...t.statusSchema || [], f],
			status: {
				...t.status,
				[u]: i === "text" ? "" : 0
			}
		} : t)), a((e) => ({
			...e,
			[u]: !0
		}));
	}, w = (t, n) => {
		let i = n.trim();
		i && r((n) => n.map((n) => {
			if (n.id !== e) return n;
			let r = (n.statusSchema || []).some((e) => e.id !== t && (e.name || e.id).trim().toLowerCase() === i.toLowerCase());
			return r && alert(`The status field name "${i}" already exists.`), {
				...n,
				statusSchema: (n.statusSchema || []).map((e) => e.id === t ? {
					...e,
					name: r ? t : i
				} : e)
			};
		}));
	}, T = (t) => {
		r(n.map((n) => {
			if (n.id !== e) return n;
			let r = { ...n.status };
			return delete r[t], {
				...n,
				statusSchema: (n.statusSchema || []).filter((e) => e.id !== t),
				status: r
			};
		}));
	}, ee = (t) => {
		r((n) => n.map((n) => n.id === e ? {
			...n,
			statusSchema: gi(n.statusSchema || [], t)
		} : n));
	}, te = (t) => {
		r((n) => n.map((n) => n.id === e ? {
			...n,
			profile: Object.fromEntries(t.map((e) => [e, n.profile[e]]))
		} : n));
	}, ne = x(b), re = t.profile ? Object.keys(t.profile) : [
		"race",
		"height",
		"hair",
		"eye",
		"personality"
	];
	return /* @__PURE__ */ (0, I.jsxs)("div", {
		className: F.statEditorDetail,
		children: [
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.sectionWrapper,
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: F.sectionHeaderLine,
					children: [/* @__PURE__ */ (0, I.jsx)("h5", { children: "Consumables & Stackings" }), /* @__PURE__ */ (0, I.jsxs)("div", {
						className: F.flexCenterGroup,
						children: [
							/* @__PURE__ */ (0, I.jsxs)("select", {
								value: c,
								onChange: (e) => {
									l(e.target.value), e.target.value !== "custom" && (d(0), p(100));
								},
								className: "rpg-select-custom",
								children: [/* @__PURE__ */ (0, I.jsx)("option", {
									value: "0~100",
									children: "0~100"
								}), /* @__PURE__ */ (0, I.jsx)("option", {
									value: "custom",
									children: "custom"
								})]
							}),
							/* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.metricLimitWrapper,
								children: [
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.metricLimitLabel,
										children: "min"
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "number",
										value: u,
										disabled: c !== "custom",
										onChange: (e) => d(Number(e.target.value)),
										className: F.limitInput
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.metricLimitLabel,
										children: "max"
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "number",
										value: f,
										disabled: c !== "custom",
										onChange: (e) => p(Number(e.target.value)),
										className: F.limitInput
									})
								]
							}),
							/* @__PURE__ */ (0, I.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: () => C("consumable", u, f),
								children: "+Add"
							})
						]
					})]
				}), ne.gauge.length === 0 ? /* @__PURE__ */ (0, I.jsx)("p", {
					className: F.emptySectionText,
					children: "No gauge fields defined."
				}) : /* @__PURE__ */ (0, I.jsx)(wi, {
					items: ne.gauge,
					onReorder: ee,
					label: "Gauge fields",
					children: (e, { itemProps: t, dragHandle: n }) => /* @__PURE__ */ (0, I.jsxs)("div", {
						...t,
						className: `${F.schemaItem} ${i[e.id] ? F.itemExpanded : ""}`,
						children: [/* @__PURE__ */ (0, I.jsxs)("div", {
							className: F.itemHeader,
							children: [/* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerLeftZone,
								children: [
									n,
									/* @__PURE__ */ (0, I.jsx)(Qn, {
										isExpanded: !!i[e.id],
										onClick: () => S(e.id)
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "text",
										value: e.name,
										onChange: (t) => o(e.id, "name", t.target.value),
										onBlur: (t) => w(e.id, t.target.value),
										className: F.nameInput
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.fixedBadge,
										children: e.type.toUpperCase()
									})
								]
							}), /* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerRightZone,
								children: [/* @__PURE__ */ (0, I.jsx)(Xn, {
									label: "Inject",
									checked: e.isInject !== !1,
									onChange: (t) => o(e.id, "isInject", t),
									title: "Toggle Prompt Injection"
								}), /* @__PURE__ */ (0, I.jsx)("button", {
									type: "button",
									className: "rpg-btn-del",
									onClick: () => T(e.id),
									children: "×"
								})]
							})]
						}), i[e.id] && /* @__PURE__ */ (0, I.jsx)(Ha, {
							type: e.type,
							min: e.min,
							max: e.max,
							color: e.color,
							onChange: (t, n) => o(e.id, t, n)
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.sectionWrapper,
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: F.sectionHeaderLine,
					children: [/* @__PURE__ */ (0, I.jsx)("h5", { children: "Integer" }), /* @__PURE__ */ (0, I.jsxs)("div", {
						className: F.flexCenterGroup,
						children: [
							/* @__PURE__ */ (0, I.jsxs)("select", {
								value: m,
								onChange: (e) => {
									h(e.target.value), e.target.value === "0~25" ? (_(0), y(25)) : e.target.value === "0~100" && (_(0), y(100));
								},
								className: "rpg-select-custom",
								children: [
									/* @__PURE__ */ (0, I.jsx)("option", {
										value: "0~25",
										children: "0~25"
									}),
									/* @__PURE__ */ (0, I.jsx)("option", {
										value: "0~100",
										children: "0~100"
									}),
									/* @__PURE__ */ (0, I.jsx)("option", {
										value: "custom",
										children: "custom"
									})
								]
							}),
							/* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.metricLimitWrapper,
								children: [
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.metricLimitLabel,
										children: "min"
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "number",
										value: g,
										disabled: m !== "custom",
										onChange: (e) => _(Number(e.target.value)),
										className: F.limitInput
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.metricLimitLabel,
										children: "max"
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "number",
										value: v,
										disabled: m !== "custom",
										onChange: (e) => y(Number(e.target.value)),
										className: F.limitInput
									})
								]
							}),
							/* @__PURE__ */ (0, I.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: () => C("integer", g, v),
								children: "+Add"
							})
						]
					})]
				}), ne.integer.length === 0 ? /* @__PURE__ */ (0, I.jsx)("p", {
					className: F.emptySectionText,
					children: "No integer fields defined."
				}) : /* @__PURE__ */ (0, I.jsx)(wi, {
					items: ne.integer,
					onReorder: ee,
					label: "Integer fields",
					children: (e, { itemProps: t, dragHandle: n }) => /* @__PURE__ */ (0, I.jsxs)("div", {
						...t,
						className: `${F.schemaItem} ${i[e.id] ? F.itemExpanded : ""}`,
						children: [/* @__PURE__ */ (0, I.jsxs)("div", {
							className: F.itemHeader,
							children: [/* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerLeftZone,
								children: [
									n,
									/* @__PURE__ */ (0, I.jsx)(Qn, {
										isExpanded: !!i[e.id],
										onClick: () => S(e.id)
									}),
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "text",
										value: e.name,
										placeholder: "Field Name",
										onChange: (t) => o(e.id, "name", t.target.value),
										onBlur: (t) => w(e.id, t.target.value),
										className: F.nameInput
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.fixedBadge,
										children: "INT"
									})
								]
							}), /* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerRightZone,
								children: [/* @__PURE__ */ (0, I.jsx)(Xn, {
									label: "Inject",
									checked: e.isInject !== !1,
									onChange: (t) => o(e.id, "isInject", t),
									title: "Toggle Prompt Injection"
								}), /* @__PURE__ */ (0, I.jsx)("button", {
									type: "button",
									className: "rpg-btn-del",
									onClick: () => T(e.id),
									children: "×"
								})]
							})]
						}), i[e.id] && /* @__PURE__ */ (0, I.jsx)(Ha, {
							type: e.type,
							min: e.min,
							max: e.max,
							color: e.color,
							onChange: (t, n) => o(e.id, t, n)
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.sectionWrapper,
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: F.sectionHeaderLine,
					children: [/* @__PURE__ */ (0, I.jsx)("h5", { children: "Text" }), /* @__PURE__ */ (0, I.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => C("text"),
						children: "+ Add Text"
					})]
				}), ne.text.length === 0 ? /* @__PURE__ */ (0, I.jsx)("p", {
					className: F.emptySectionText,
					children: "No custom text fields defined."
				}) : /* @__PURE__ */ (0, I.jsx)(wi, {
					items: ne.text,
					onReorder: ee,
					label: "Text fields",
					children: (e, { itemProps: t, dragHandle: n }) => /* @__PURE__ */ (0, I.jsx)("div", {
						...t,
						className: F.schemaItem,
						children: /* @__PURE__ */ (0, I.jsxs)("div", {
							className: F.itemHeader,
							children: [/* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerLeftZone,
								children: [
									n,
									/* @__PURE__ */ (0, I.jsx)("input", {
										type: "text",
										value: e.name,
										placeholder: "Field Name",
										onChange: (t) => o(e.id, "name", t.target.value),
										onBlur: (t) => w(e.id, t.target.value),
										className: F.nameInput
									}),
									/* @__PURE__ */ (0, I.jsx)("span", {
										className: F.fixedBadge,
										children: "TEXT"
									})
								]
							}), /* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.headerRightZone,
								children: [/* @__PURE__ */ (0, I.jsx)(Xn, {
									label: "Inject",
									checked: e.isInject !== !1,
									onChange: (t) => o(e.id, "isInject", t),
									title: "Toggle Prompt Injection"
								}), /* @__PURE__ */ (0, I.jsx)("button", {
									type: "button",
									className: "rpg-btn-del",
									onClick: () => T(e.id),
									children: "×"
								})]
							})]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, I.jsxs)("div", {
				className: F.sectionWrapper,
				children: [/* @__PURE__ */ (0, I.jsxs)("div", {
					className: F.sectionHeaderLine,
					children: [/* @__PURE__ */ (0, I.jsx)("h5", { children: "Profile" }), /* @__PURE__ */ (0, I.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => {
							let e = t.profile || {}, n = "NewField", r = n, i = 1;
							for (; e[r] !== void 0;) r = `${n}_${i}`, i++;
							s("profile", r, "");
						},
						children: "+ Add Field"
					})]
				}), /* @__PURE__ */ (0, I.jsx)("div", {
					className: F.appearanceSection,
					children: re.length === 0 ? /* @__PURE__ */ (0, I.jsx)("p", {
						className: F.emptySectionText,
						children: "No profile fields defined."
					}) : /* @__PURE__ */ (0, I.jsx)(wi, {
						items: re,
						getId: (e) => e,
						getLabel: (e) => e,
						onReorder: te,
						label: "Profile fields",
						children: (i, { itemProps: a, dragHandle: o }) => /* @__PURE__ */ (0, I.jsx)("div", {
							...a,
							className: F.schemaItem,
							children: /* @__PURE__ */ (0, I.jsxs)("div", {
								className: F.itemHeader,
								children: [/* @__PURE__ */ (0, I.jsxs)("div", {
									className: F.headerLeftZone,
									children: [
										o,
										/* @__PURE__ */ (0, I.jsx)("input", {
											type: "text",
											defaultValue: i,
											placeholder: "Field Name",
											onBlur: (a) => {
												let o = a.target.value.trim();
												if (!o) {
													a.target.value = i;
													return;
												}
												if (o !== i && t.profile?.[o] !== void 0) {
													alert(`The profile field name "${o}" already exists.`), a.target.value = i;
													return;
												}
												if (o !== i) {
													let a = { ...t.profile || {} }, s = { ...t.profileLocks || {} }, c = { ...t.profileInjects || {} }, l = Object.keys(a), u = {}, d = {}, f = {};
													l.forEach((e) => {
														e === i ? (u[o] = a[i], d[o] = s[i], f[o] = c[i]) : (u[e] = a[e], d[e] = s[e], f[e] = c[e]);
													}), r(n.map((t) => t.id === e ? {
														...t,
														profile: u,
														profileLocks: d,
														profileInjects: f
													} : t));
												}
											},
											className: F.nameInput
										}),
										/* @__PURE__ */ (0, I.jsx)("span", {
											className: F.fixedBadge,
											children: "TEXT"
										})
									]
								}), /* @__PURE__ */ (0, I.jsxs)("div", {
									className: F.headerRightZone,
									children: [/* @__PURE__ */ (0, I.jsx)(Xn, {
										label: "Inject",
										checked: t.profileInjects?.[i] !== !1,
										onChange: (e) => {
											let n = { ...t.profileInjects || {} };
											n[i] = e, s("profileInjects", null, n);
										},
										title: "Toggle Prompt Injection"
									}), /* @__PURE__ */ (0, I.jsx)("button", {
										type: "button",
										className: "rpg-btn-del",
										onClick: () => {
											let a = { ...t.profile || {} }, o = { ...t.profileLocks || {} }, s = { ...t.profileInjects || {} };
											delete a[i], delete o[i], delete s[i], r(n.map((t) => t.id === e ? {
												...t,
												profile: a,
												profileLocks: o,
												profileInjects: s
											} : t));
										},
										children: "×"
									})]
								})]
							})
						})
					})
				})]
			})
		]
	});
}
var Wa, I, Ga = T((() => {
	Wa = /* @__PURE__ */ b(E()), Va(), tr(), ki(), _i(), I = O();
}));
//#endregion
//#region src/editor/RelationsTab.jsx
function Ka({ colorNegative: e = "#e74c3c", colorPositive: t = "#2ecc71", min: n = -100, max: r = 100, disabled: i = !1, onChange: a }) {
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: F.metricConfigRow,
		style: {
			borderTop: "none",
			paddingTop: 0
		},
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.flexCenterGroupSmall,
				title: "Negative Color",
				children: [/* @__PURE__ */ (0, L.jsx)("span", {
					className: F.metricLimitLabel,
					children: "Col(-):"
				}), /* @__PURE__ */ (0, L.jsx)("input", {
					type: "color",
					disabled: i,
					value: e,
					onChange: (e) => a && a("colorNegative", e.target.value),
					className: F.colorPickerInput
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.flexCenterGroupSmall,
				title: "Positive Color",
				children: [/* @__PURE__ */ (0, L.jsx)("span", {
					className: F.metricLimitLabel,
					children: "Col(+):"
				}), /* @__PURE__ */ (0, L.jsx)("input", {
					type: "color",
					disabled: i,
					value: t,
					onChange: (e) => a && a("colorPositive", e.target.value),
					className: F.colorPickerInput
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.flexCenterGroupSmall,
				children: [/* @__PURE__ */ (0, L.jsx)("span", {
					className: F.metricLimitLabel,
					children: "Min:"
				}), /* @__PURE__ */ (0, L.jsx)("input", {
					type: "number",
					disabled: i,
					value: n ?? -100,
					onChange: (e) => a && a("min", Number(e.target.value)),
					className: F.metricLimitInput
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.flexCenterGroupSmall,
				children: [/* @__PURE__ */ (0, L.jsx)("span", {
					className: F.metricLimitLabel,
					children: "Max:"
				}), /* @__PURE__ */ (0, L.jsx)("input", {
					type: "number",
					disabled: i,
					value: r ?? 100,
					onChange: (e) => a && a("max", Number(e.target.value)),
					className: F.metricLimitInput
				})]
			})
		]
	});
}
function qa({ charId: e, targetChar: t, localCharacters: n, setLocalCharacters: r, expandedIds: i, setExpandedIds: a }) {
	let [o, s] = (0, Ja.useState)("-100~100"), [c, l] = (0, Ja.useState)(-100), [u, d] = (0, Ja.useState)(100), f = (t, i, a) => {
		r(n.map((n) => {
			if (n.id !== e) return n;
			let r = { ...n.relations || {} };
			if (i === "add") return r[t] || (r[t] = {
				text: "",
				targetText: "",
				isLocked: !1,
				isInject: !0,
				values: { Affection: {
					value: 0,
					min: c,
					max: u,
					colorNegative: "#e74c3c",
					colorPositive: "#2ecc71"
				} },
				targetValues: {}
			}), {
				...n,
				relations: r
			};
			if (i === "remove") return delete r[t], {
				...n,
				relations: r
			};
			let o = r[t] ? JSON.parse(JSON.stringify(r[t])) : {
				text: "",
				targetText: "",
				isLocked: !1,
				isInject: !0,
				values: {},
				targetValues: {}
			};
			if (i === "updateField") o.text = a.value;
			else if (i === "updateMetricValue") {
				let e = o.values[a.field];
				typeof e == "object" && e ? o.values[a.field] = {
					...e,
					value: a.value
				} : o.values[a.field] = {
					value: a.value,
					min: -100,
					max: 100,
					colorNegative: "#e74c3c",
					colorPositive: "#2ecc71"
				};
			} else if (i === "updateMetricConfig") {
				let e = a.metric, t = o.values[e], n = typeof t == "object" && t ? t : {
					value: t || 0,
					min: -100,
					max: 100,
					colorNegative: "#e74c3c",
					colorPositive: "#2ecc71"
				};
				o.values[e] = {
					...n,
					...a.config
				};
			} else if (i === "renameMetric") {
				let e = { ...o.values };
				e[a.newKey] = e[a.oldKey], delete e[a.oldKey], o.values = e;
			} else if (i === "removeMetric") {
				let e = { ...o.values };
				delete e[a.metric], o.values = e;
			} else i === "addMetric" && (o.values = {
				...o.values || {},
				[a.metric]: {
					value: 0,
					min: c,
					max: u,
					colorNegative: "#e74c3c",
					colorPositive: "#2ecc71"
				}
			});
			return r[t] = o, {
				...n,
				relations: r
			};
		}));
	}, p = (i, a, o) => {
		let s = n.find((e) => (e.name || "").trim().toLowerCase() === i.trim().toLowerCase()), l = (t.name || "New Character").trim();
		r(n.map((t) => {
			if (s && t.id === s.id) {
				let e = { ...t.relations || {} }, n = Object.keys(e).find((e) => e.trim().toLowerCase() === l.toLowerCase()) || l, r = e[n] ? JSON.parse(JSON.stringify(e[n])) : {
					text: "",
					isLocked: !1,
					isInject: !0,
					values: {}
				};
				if (a === "updateField") r.text = o.value;
				else if (a === "updateMetricValue") {
					let e = r.values[o.field];
					typeof e == "object" && e ? r.values[o.field] = {
						...e,
						value: o.value
					} : r.values[o.field] = {
						value: o.value,
						min: -100,
						max: 100,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					};
				} else if (a === "updateMetricConfig") {
					let e = r.values[o.metric], t = typeof e == "object" && e ? e : {
						value: e || 0,
						min: -100,
						max: 100,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					};
					r.values[o.metric] = {
						...t,
						...o.config
					};
				} else if (a === "renameMetric") {
					let e = { ...r.values };
					e[o.newKey] = e[o.oldKey], delete e[o.oldKey], r.values = e;
				} else if (a === "removeMetric") {
					let e = { ...r.values };
					delete e[o.metric], r.values = e;
				} else a === "addMetric" && (r.values = {
					...r.values || {},
					[o.metric]: {
						value: 0,
						min: c,
						max: u,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					}
				});
				return e[n] = r, {
					...t,
					relations: e
				};
			}
			if (!s && t.id === e) {
				let e = { ...t.relations || {} }, n = e[i] ? JSON.parse(JSON.stringify(e[i])) : {
					text: "",
					targetText: "",
					isLocked: !1,
					isInject: !0,
					values: {},
					targetValues: {}
				};
				if (a === "updateField") n.targetText = o.value;
				else if (a === "updateMetricValue") {
					n.targetValues = n.targetValues || {};
					let e = n.targetValues[o.field];
					typeof e == "object" && e ? n.targetValues[o.field] = {
						...e,
						value: o.value
					} : n.targetValues[o.field] = {
						value: o.value,
						min: -100,
						max: 100,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					};
				} else if (a === "updateMetricConfig") {
					n.targetValues = n.targetValues || {};
					let e = o.metric, t = n.targetValues[e], r = typeof t == "object" && t ? t : {
						value: t || 0,
						min: -100,
						max: 100,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					};
					n.targetValues[e] = {
						...r,
						...o.config
					};
				} else if (a === "renameMetric") {
					n.targetValues = n.targetValues || {};
					let e = { ...n.targetValues };
					e[o.newKey] = e[o.oldKey], delete e[o.oldKey], n.targetValues = e;
				} else if (a === "removeMetric") {
					n.targetValues = n.targetValues || {};
					let e = { ...n.targetValues };
					delete e[o.metric], n.targetValues = e;
				} else a === "addMetric" && (n.targetValues = {
					...n.targetValues || {},
					[o.metric]: {
						value: 0,
						min: c,
						max: u,
						colorNegative: "#e74c3c",
						colorPositive: "#2ecc71"
					}
				});
				return e[i] = n, {
					...t,
					relations: e
				};
			}
			return t;
		}));
	}, m = (t, i) => {
		r(n.map((n) => {
			if (n.id !== e) return n;
			let r = n.relations || {}, a = Object.keys(r), o = a.indexOf(t);
			if (o === -1) return n;
			let s = [...a];
			if (i === "up" && o > 0) {
				let e = s[o];
				s[o] = s[o - 1], s[o - 1] = e;
			} else if (i === "down" && o < a.length - 1) {
				let e = s[o];
				s[o] = s[o + 1], s[o + 1] = e;
			} else return n;
			let c = {};
			return s.forEach((e) => {
				c[e] = r[e];
			}), {
				...n,
				relations: c
			};
		}));
	}, h = Object.entries(t.relations || {}), g = h.length;
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: F.relationsTabBody,
		children: [/* @__PURE__ */ (0, L.jsxs)("div", {
			className: F.tabHeaderRow,
			children: [/* @__PURE__ */ (0, L.jsx)("span", { children: "Relations" }), /* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.flexCenterGroup,
				children: [
					/* @__PURE__ */ (0, L.jsxs)("select", {
						value: o,
						onChange: (e) => {
							s(e.target.value), e.target.value === "-100~100" && (l(-100), d(100));
						},
						className: "rpg-select-custom",
						children: [/* @__PURE__ */ (0, L.jsx)("option", {
							value: "-100~100",
							children: "-100~100"
						}), /* @__PURE__ */ (0, L.jsx)("option", {
							value: "custom",
							children: "custom"
						})]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: F.metricLimitWrapper,
						children: [
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: F.metricLimitLabel,
								children: "min"
							}),
							/* @__PURE__ */ (0, L.jsx)("input", {
								type: "number",
								value: c,
								disabled: o !== "custom",
								onChange: (e) => l(Number(e.target.value)),
								className: F.limitInput
							}),
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: F.metricLimitLabel,
								children: "max"
							}),
							/* @__PURE__ */ (0, L.jsx)("input", {
								type: "number",
								value: u,
								disabled: o !== "custom",
								onChange: (e) => d(Number(e.target.value)),
								className: F.limitInput
							})
						]
					}),
					/* @__PURE__ */ (0, L.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => {
							let e = Object.keys(t.relations || {}), n = "NewTarget", r = n, i = 1;
							for (; e.includes(r);) r = `${n}_${i}`, i++;
							f(r, "add");
						},
						children: "+ Add Target"
					})
				]
			})]
		}), g === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: F.emptySectionText,
			children: "No relations recorded."
		}) : h.map(([o, s], c) => {
			let l = !!i[`relation_${o}`], u = n.map((e) => e.name?.trim().toLowerCase()).filter(Boolean).includes(o?.trim().toLowerCase()), d = "", h = {};
			if (u) {
				let e = n.find((e) => e.name?.trim().toLowerCase() === o.trim().toLowerCase()), r = (t.name || "New Character").trim().toLowerCase(), i = Object.keys(e?.relations || {}).find((e) => e.trim().toLowerCase() === r), a = i ? e.relations[i] : {};
				d = a.text || "", h = a.values || {};
			} else d = s.targetText || "", h = s.targetValues || {};
			return /* @__PURE__ */ (0, L.jsxs)("div", {
				className: F.relationCard,
				children: [/* @__PURE__ */ (0, L.jsxs)("div", {
					className: F.relationCardHeader,
					children: [
						/* @__PURE__ */ (0, L.jsx)(Qn, {
							isExpanded: l,
							onClick: () => a((e) => ({
								...e,
								[`relation_${o}`]: !e[`relation_${o}`]
							}))
						}),
						/* @__PURE__ */ (0, L.jsx)("input", {
							type: "text",
							defaultValue: o,
							onBlur: (i) => {
								let a = i.target.value.trim();
								if (!a) {
									i.target.value = o;
									return;
								}
								if (a !== o && (t.relations || {})[a] !== void 0) {
									alert(`The relation target "${a}" already exists.`), i.target.value = o;
									return;
								}
								if (a !== o) {
									let i = { ...t.relations || {} };
									i[a] = i[o], delete i[o], r(n.map((t) => t.id === e ? {
										...t,
										relations: i
									} : t));
								}
							},
							className: F.nameInput,
							style: {
								flex: 1,
								fontWeight: "bold",
								marginLeft: "6px"
							}
						}),
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: F.flexItemLine,
							children: [
								/* @__PURE__ */ (0, L.jsx)(Zn, {
									isFirst: c === 0,
									isLast: c === g - 1,
									onMoveUp: () => m(o, "up"),
									onMoveDown: () => m(o, "down")
								}),
								u && /* @__PURE__ */ (0, L.jsx)("span", {
									className: F.syncBadge,
									children: "Synced"
								}),
								/* @__PURE__ */ (0, L.jsx)(Xn, {
									label: "Inject",
									title: "Toggle Prompt Injection",
									checked: s.isInject !== !1,
									onChange: (i) => {
										let a = { ...t.relations || {} };
										a[o] = {
											...s,
											isInject: i
										}, r(n.map((t) => t.id === e ? {
											...t,
											relations: a
										} : t));
									}
								}),
								/* @__PURE__ */ (0, L.jsx)("button", {
									type: "button",
									className: "rpg-btn-del",
									onClick: () => f(o, "remove"),
									children: "×"
								})
							]
						})
					]
				}), l && /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsxs)("div", {
					className: F.sectionWrapper,
					style: {
						borderLeft: "3px solid var(--rpg-text)",
						marginBottom: "10px"
					},
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: F.sectionHeaderLine,
							children: [/* @__PURE__ */ (0, L.jsxs)("span", {
								style: {
									fontSize: "11px",
									fontWeight: "bold",
									color: "var(--rpg-text)"
								},
								children: [
									t.name,
									" ➔ ",
									o
								]
							}), /* @__PURE__ */ (0, L.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: () => {
									let e = Object.keys(s.values || {}), t = "NewMetric", n = 1;
									for (; e.includes(t);) t = `NewMetric_${n++}`;
									f(o, "addMetric", { metric: t });
								},
								children: "+ Add Metric"
							})]
						}),
						/* @__PURE__ */ (0, L.jsx)("textarea", {
							value: s.text || "",
							placeholder: `How ${t.name} feels about ${o}...`,
							onChange: (e) => f(o, "updateField", { value: e.target.value }),
							className: F.descTextarea
						}),
						Object.entries(s.values || {}).map(([e, t]) => {
							let n = typeof t == "object" && !!t, r = n ? t.value : t, i = n && t.min !== void 0 ? t.min : -100, a = n && t.max !== void 0 ? t.max : 100, c = n && t.colorNegative ? t.colorNegative : "#e74c3c", l = n && t.colorPositive ? t.colorPositive : "#2ecc71";
							return /* @__PURE__ */ (0, L.jsxs)("div", {
								className: F.metricBlock,
								style: { marginTop: "6px" },
								children: [/* @__PURE__ */ (0, L.jsxs)("div", {
									className: F.metricHeaderRow,
									children: [/* @__PURE__ */ (0, L.jsx)("input", {
										type: "text",
										defaultValue: e,
										onBlur: (t) => {
											let n = t.target.value.trim();
											if (!n) {
												t.target.value = e;
												return;
											}
											let r = n.replace(/[^\p{L}\p{N}_]/gu, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "") || `NewMetric_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
											if (r !== e) {
												if ((s.values || {})[r] !== void 0) {
													alert(`Metric "${n}" already exists.`), t.target.value = e;
													return;
												}
												f(o, "renameMetric", {
													oldKey: e,
													newKey: r
												});
											}
										},
										className: F.metricNameInput
									}), /* @__PURE__ */ (0, L.jsxs)("div", {
										className: F.metricValueGroup,
										children: [/* @__PURE__ */ (0, L.jsx)("input", {
											type: "number",
											value: r === void 0 ? 0 : r,
											onChange: (t) => f(o, "updateMetricValue", {
												field: e,
												value: Number(t.target.value)
											}),
											className: F.metricValueInput
										}), /* @__PURE__ */ (0, L.jsx)("button", {
											type: "button",
											className: "rpg-btn-del",
											onClick: () => f(o, "removeMetric", { metric: e }),
											children: "×"
										})]
									})]
								}), /* @__PURE__ */ (0, L.jsx)(Ka, {
									colorNegative: c,
									colorPositive: l,
									min: i,
									max: a,
									onChange: (t, n) => f(o, "updateMetricConfig", {
										metric: e,
										config: { [t]: n }
									})
								})]
							}, e);
						})
					]
				}), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: F.sectionWrapper,
					style: { borderLeft: "3px solid var(--rpg-text)" },
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: F.sectionHeaderLine,
							children: [/* @__PURE__ */ (0, L.jsxs)("span", {
								style: {
									fontSize: "11px",
									fontWeight: "bold",
									color: "var(--rpg-text)"
								},
								children: [
									o,
									" ➔ ",
									t.name
								]
							}), /* @__PURE__ */ (0, L.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: () => {
									let e = Object.keys(h || {}), t = "NewMetric", n = 1;
									for (; e.includes(t);) t = `NewMetric_${n++}`;
									p(o, "addMetric", { metric: t });
								},
								children: "+ Add Metric"
							})]
						}),
						/* @__PURE__ */ (0, L.jsx)("textarea", {
							value: d,
							placeholder: `How ${o} feels about ${t.name}...`,
							onChange: (e) => p(o, "updateField", { value: e.target.value }),
							className: F.descTextarea
						}),
						Object.entries(h || {}).map(([e, t]) => {
							let n = typeof t == "object" && !!t, r = n ? t.value : t, i = n && t.min !== void 0 ? t.min : -100, a = n && t.max !== void 0 ? t.max : 100, s = n && t.colorNegative ? t.colorNegative : "#e74c3c", c = n && t.colorPositive ? t.colorPositive : "#2ecc71";
							return /* @__PURE__ */ (0, L.jsxs)("div", {
								className: F.metricBlock,
								style: { marginTop: "6px" },
								children: [/* @__PURE__ */ (0, L.jsxs)("div", {
									className: F.metricHeaderRow,
									children: [/* @__PURE__ */ (0, L.jsx)("input", {
										type: "text",
										defaultValue: e,
										onBlur: (t) => {
											let n = t.target.value.trim();
											if (!n) {
												t.target.value = e;
												return;
											}
											let r = n.replace(/[^\p{L}\p{N}_]/gu, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "") || `NewMetric_${Date.now()}`;
											if (r !== e) {
												if ((h || {})[r] !== void 0) {
													alert(`Metric "${n}" already exists.`), t.target.value = e;
													return;
												}
												p(o, "renameMetric", {
													oldKey: e,
													newKey: r
												});
											}
										},
										className: F.metricNameInput
									}), /* @__PURE__ */ (0, L.jsxs)("div", {
										className: F.metricValueGroup,
										children: [/* @__PURE__ */ (0, L.jsx)("input", {
											type: "number",
											value: r === void 0 ? 0 : r,
											onChange: (t) => p(o, "updateMetricValue", {
												field: e,
												value: Number(t.target.value)
											}),
											className: F.metricValueInput
										}), /* @__PURE__ */ (0, L.jsx)("button", {
											type: "button",
											className: "rpg-btn-del",
											onClick: () => p(o, "removeMetric", { metric: e }),
											children: "×"
										})]
									})]
								}), /* @__PURE__ */ (0, L.jsx)(Ka, {
									colorNegative: s,
									colorPositive: c,
									min: i,
									max: a,
									onChange: (t, n) => p(o, "updateMetricConfig", {
										metric: e,
										config: { [t]: n }
									})
								})]
							}, e);
						})
					]
				})] })]
			}, o);
		})]
	});
}
var Ja, L, Ya = T((() => {
	Ja = /* @__PURE__ */ b(E()), Va(), tr(), L = O();
}));
//#endregion
//#region src/editor/InventoryTab.jsx
function Xa({ type: e, size: t = 16, ...n }) {
	return e === "container" ? /* @__PURE__ */ (0, R.jsx)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		...n,
		children: /* @__PURE__ */ (0, R.jsx)("path", { d: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" })
	}) : e === "currency" ? /* @__PURE__ */ (0, R.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		...n,
		children: [
			/* @__PURE__ */ (0, R.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "8"
			}),
			/* @__PURE__ */ (0, R.jsx)("line", {
				x1: "12",
				y1: "8",
				x2: "12",
				y2: "16"
			}),
			/* @__PURE__ */ (0, R.jsx)("line", {
				x1: "8",
				y1: "12",
				x2: "16",
				y2: "12"
			})
		]
	}) : e === "asset" ? /* @__PURE__ */ (0, R.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		...n,
		children: [/* @__PURE__ */ (0, R.jsx)("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }), /* @__PURE__ */ (0, R.jsx)("polyline", { points: "9 22 9 12 15 12 15 22" })]
	}) : /* @__PURE__ */ (0, R.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		...n,
		children: [
			/* @__PURE__ */ (0, R.jsx)("polyline", { points: "21 8 21 21 3 21 3 8" }),
			/* @__PURE__ */ (0, R.jsx)("rect", {
				x: "1",
				y: "3",
				width: "22",
				height: "5"
			}),
			/* @__PURE__ */ (0, R.jsx)("line", {
				x1: "10",
				y1: "12",
				x2: "14",
				y2: "12"
			})
		]
	});
}
function Za({ charId: e, targetChar: t, localCharacters: n, setLocalCharacters: r, expandedIds: i, setExpandedIds: a, handleUpdateNestedField: o }) {
	let s = (0, Qa.useRef)(null), [c, l] = (0, Qa.useState)(!0), [u, d] = (0, Qa.useState)(!0), f = () => {
		s.current &&= (clearInterval(s.current), null);
	}, p = (e, t, n, r, i) => {
		let a = JSON.stringify({
			loc: t,
			key: n,
			index: r,
			item: i
		});
		e.dataTransfer && (e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("application/json", a), e.dataTransfer.setData("text/plain", "rpg_tracker_item"));
	}, m = () => {
		f();
	}, h = (i, a, o, s = null) => {
		i.preventDefault(), i.stopPropagation(), f();
		let c = i.dataTransfer.getData("application/json");
		if (!c) return;
		let l;
		try {
			l = JSON.parse(c);
		} catch {
			return;
		}
		let u = { ...t.inventory?.equipment || {} }, d = { ...t.inventory?.storage || {} };
		if (l.loc === "container" && a === "storage" && l.item.storageKey === o) return;
		if (l.loc === "container" && a === "equipment") {
			let t = l.item.storageKey, i = {
				id: `container_${t}_${Date.now()}`,
				name: t,
				isContainer: !0,
				storageKey: t,
				type: "general",
				desc: "Equipped storage container."
			};
			if (!u[o]) u[o] = i;
			else {
				let e = Object.entries(u), t = e.findIndex(([e]) => e === o), n = new Set(Object.keys(u)), r = "Slot", a = 1;
				for (; n.has(r);) r = `Slot_${a++}`;
				let c = s === "before" ? Math.max(0, t) : t + 1;
				e.splice(c, 0, [r, i]);
				let l = {};
				e.forEach(([e, t]) => {
					l[e] = t;
				}), Object.keys(u).forEach((e) => delete u[e]), Object.assign(u, l);
			}
			r(n.map((t) => t.id === e ? {
				...t,
				inventory: {
					...t.inventory || {},
					equipment: u
				}
			} : t));
			return;
		}
		let p = { ...l.item };
		if (p.isContainer && a === "storage") return;
		let m = Number(l.item.quantity) || 1, h = l.item.type === "general" || l.item.type === "currency", g = !1, _ = m;
		if (h && m > 1) {
			let e = prompt(`Enter quantity to move (Max: ${m}):`, m);
			if (e === null) return;
			let t = parseInt(e, 10);
			if (isNaN(t) || t <= 0) {
				alert("Invalid quantity.");
				return;
			}
			t < m && (g = !0, _ = Math.min(t, m));
		}
		if (l.loc === "equipment") g ? u[l.key] = {
			...u[l.key],
			quantity: m - _
		} : u[l.key] = null;
		else {
			let e = [...d[l.key] || []];
			g ? e[l.index] = {
				...e[l.index],
				quantity: m - _
			} : e.splice(l.index, 1), d[l.key] = e;
		}
		if (p.quantity = _, a === "equipment") {
			let e = u[o];
			if (e && e.name?.trim().toLowerCase() === p.name?.trim().toLowerCase() && h) {
				let t = Number(e.quantity) || 1;
				u[o] = {
					...e,
					quantity: t + _
				};
			} else if (!e) u[o] = p;
			else {
				let e = Object.entries(u), t = e.findIndex(([e]) => e === o), n = new Set(Object.keys(u)), r = "Slot", i = 1;
				for (; n.has(r);) r = `Slot_${i++}`;
				let a = s === "before" ? Math.max(0, t) : t + 1;
				e.splice(a, 0, [r, p]);
				let c = {};
				e.forEach(([e, t]) => {
					c[e] = t;
				}), Object.keys(u).forEach((e) => delete u[e]), Object.assign(u, c);
			}
		} else {
			d[o] || (d[o] = []);
			let e = [...d[o] || []], t = e.findIndex((e) => e.name?.trim().toLowerCase() === p.name?.trim().toLowerCase());
			t !== -1 && h ? e[t] = {
				...e[t],
				quantity: (Number(e[t].quantity) || 0) + _
			} : s == null ? e.push(p) : e.splice(s, 0, p), d[o] = e;
		}
		r(n.map((t) => t.id === e ? {
			...t,
			inventory: {
				...t.inventory || {},
				equipment: u,
				storage: d
			}
		} : t));
	}, g = (t, i) => {
		r(n.map((n) => {
			if (n.id !== e) return n;
			let r = n.inventory?.equipment || {}, a = Object.keys(r), o = a.indexOf(t);
			if (o === -1) return n;
			let s = [...a];
			if (i === "up" && o > 0) {
				let e = s[o];
				s[o] = s[o - 1], s[o - 1] = e;
			} else if (i === "down" && o < a.length - 1) {
				let e = s[o];
				s[o] = s[o + 1], s[o + 1] = e;
			} else return n;
			let c = {};
			return s.forEach((e) => {
				c[e] = r[e];
			}), {
				...n,
				inventory: {
					...n.inventory || {},
					equipment: c
				}
			};
		}));
	}, _ = (t, i) => {
		r(n.map((n) => {
			if (n.id !== e) return n;
			let r = n.inventory?.storage || {}, a = Object.keys(r), o = a.indexOf(t);
			if (o === -1) return n;
			let s = [...a];
			if (i === "up" && o > 0) {
				let e = s[o];
				s[o] = s[o - 1], s[o - 1] = e;
			} else if (i === "down" && o < a.length - 1) {
				let e = s[o];
				s[o] = s[o + 1], s[o + 1] = e;
			} else return n;
			let c = {};
			return s.forEach((e) => {
				c[e] = r[e];
			}), {
				...n,
				inventory: {
					...n.inventory || {},
					storage: c
				}
			};
		}));
	}, v = (e) => {
		e.preventDefault(), e.stopPropagation();
		let t = e.clientY, n = e.currentTarget.closest("[class*=\"editorBody\"], [class*=\"panelBody\"], [class*=\"rpg-modal-body\"]");
		if (!n) return;
		let r = n.getBoundingClientRect();
		t < r.top + 50 ? s.current ||= setInterval(() => {
			n.scrollTop -= 10;
		}, 16) : t > r.bottom - 50 ? s.current ||= setInterval(() => {
			n.scrollTop += 10;
		}, 16) : f();
	};
	return /* @__PURE__ */ (0, R.jsxs)("div", {
		className: F.inventoryTabBody,
		onDragOver: v,
		children: [
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: F.flatHeaderRow,
				children: [/* @__PURE__ */ (0, R.jsxs)("div", {
					className: F.headerLeftZone,
					onClick: () => l(!c),
					style: { cursor: "pointer" },
					children: [/* @__PURE__ */ (0, R.jsx)(Qn, { isExpanded: c }), /* @__PURE__ */ (0, R.jsx)("span", {
						className: F.flatHeaderTitle,
						children: "Equipment Slots"
					})]
				}), /* @__PURE__ */ (0, R.jsx)("button", {
					type: "button",
					className: "rpg-btn-sm",
					onClick: () => {
						let e = { ...t.inventory?.equipment || {} }, n = "Slot", r = 1;
						for (; e[n] !== void 0;) n = `Slot_${r++}`;
						e[n] = null, o("inventory", "equipment", e);
					},
					children: "+ Add Slot"
				})]
			}),
			c && /* @__PURE__ */ (0, R.jsx)("div", {
				className: F.invEquipGrid,
				children: (() => {
					let e = Object.entries(t.inventory?.equipment || {}), n = e.length;
					return e.map(([e, r], i) => {
						let a = r?.isContainer ? "container" : r?.type || "general";
						return /* @__PURE__ */ (0, R.jsxs)("div", {
							className: F.invSlotCard,
							onDragEnter: v,
							onDragOver: v,
							onDrop: (t) => {
								let n = t.currentTarget.getBoundingClientRect();
								h(t, "equipment", e, t.clientY - n.top < n.height / 2 ? "before" : "after");
							},
							children: [/* @__PURE__ */ (0, R.jsxs)("div", {
								className: F.slotHeader,
								children: [/* @__PURE__ */ (0, R.jsx)("div", {
									className: F.slotInputOuter,
									children: /* @__PURE__ */ (0, R.jsx)("input", {
										type: "text",
										className: F.slotRenameInputRefactored,
										defaultValue: e,
										onBlur: (n) => {
											let r = n.target.value.trim();
											if (!r) {
												n.target.value = e;
												return;
											}
											if (r !== e && (t.inventory?.equipment || {})[r] !== void 0) {
												alert(`Slot "${r}" already exists.`), n.target.value = e;
												return;
											}
											if (r !== e) {
												let n = { ...t.inventory?.equipment || {} };
												n[r] = n[e], delete n[e], o("inventory", "equipment", n);
											}
										}
									})
								}), /* @__PURE__ */ (0, R.jsxs)("div", {
									className: F.flexCenterGroupSmall,
									style: { gap: "4px" },
									children: [/* @__PURE__ */ (0, R.jsx)(Zn, {
										onMoveUp: () => g(e, "up"),
										onMoveDown: () => g(e, "down"),
										isFirst: i === 0,
										isLast: i === n - 1
									}), /* @__PURE__ */ (0, R.jsx)("button", {
										type: "button",
										className: "rpg-btn-del",
										style: {
											padding: "2px 5px",
											fontSize: "9px"
										},
										onClick: () => {
											if (window.confirm(`Are you sure you want to delete the equipment slot "${e}"?`)) {
												let n = { ...t.inventory?.equipment || {} };
												delete n[e], o("inventory", "equipment", n);
											}
										},
										children: "×"
									})]
								})]
							}), r ? /* @__PURE__ */ (0, R.jsx)("div", {
								className: F.invItemRow,
								style: {
									border: "none",
									background: "rgba(255,255,255,0.03)",
									padding: "8px"
								},
								children: /* @__PURE__ */ (0, R.jsxs)("div", {
									className: F.flexColumnFull,
									style: { gap: "6px" },
									children: [
										/* @__PURE__ */ (0, R.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												width: "100%",
												gap: "8px"
											},
											children: [/* @__PURE__ */ (0, R.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													gap: "8px",
													flex: 1,
													minWidth: 0
												},
												children: [/* @__PURE__ */ (0, R.jsx)("div", {
													draggable: !0,
													onDragStart: (t) => p(t, "equipment", e, null, r),
													onDragEnd: m,
													className: F.dragHandleIconWrapper,
													title: "Drag to move.",
													children: /* @__PURE__ */ (0, R.jsx)(Xa, { type: r.isContainer ? "container" : a })
												}), /* @__PURE__ */ (0, R.jsx)(Yn, {
													className: F.itemTitleInputRefactored,
													value: r.name || "",
													placeholder: "Item name...",
													onChange: (n) => {
														let r = { ...t.inventory?.equipment || {} };
														r[e] = {
															...r[e] || {},
															name: n
														}, o("inventory", "equipment", r);
													}
												})]
											}), /* @__PURE__ */ (0, R.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													gap: "6px",
													flexShrink: 0
												},
												children: [/* @__PURE__ */ (0, R.jsx)("div", {
													className: F.itemTypeSelectWrapper,
													children: /* @__PURE__ */ (0, R.jsx)("select", {
														className: "rpg-select-custom",
														value: a,
														disabled: r.isContainer,
														onChange: (n) => {
															let r = { ...t.inventory?.equipment || {} }, i = n.target.value;
															r[e].type = i, i === "currency" ? (delete r[e].desc, delete r[e].assetValue, r[e].quantity = r[e].quantity || 1) : i === "asset" ? (delete r[e].quantity, r[e].assetValue = r[e].assetValue || {
																amount: 0,
																currencyName: "Gold"
															}, r[e].desc = r[e].desc || "") : (r[e].quantity = r[e].quantity || 1, r[e].desc = r[e].desc || "", delete r[e].assetValue), o("inventory", "equipment", r);
														},
														children: r.isContainer ? /* @__PURE__ */ (0, R.jsx)("option", {
															value: "container",
															children: "Container"
														}) : /* @__PURE__ */ (0, R.jsxs)(R.Fragment, { children: [
															/* @__PURE__ */ (0, R.jsx)("option", {
																value: "general",
																children: "General"
															}),
															/* @__PURE__ */ (0, R.jsx)("option", {
																value: "currency",
																children: "Currency"
															}),
															/* @__PURE__ */ (0, R.jsx)("option", {
																value: "asset",
																children: "Asset"
															})
														] })
													})
												}), /* @__PURE__ */ (0, R.jsx)("button", {
													type: "button",
													className: "rpg-btn-del",
													style: {
														padding: "2px 6px",
														fontSize: "11px",
														height: "22px",
														display: "flex",
														alignItems: "center",
														justifyContent: "center"
													},
													onClick: () => {
														if (window.confirm("Are you sure you want to delete this equipped item?")) {
															let n = { ...t.inventory?.equipment || {} };
															n[e] = null, o("inventory", "equipment", n);
														}
													},
													children: "×"
												})]
											})]
										}),
										/* @__PURE__ */ (0, R.jsxs)("div", {
											style: {
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												width: "100%",
												gap: "8px"
											},
											children: [/* @__PURE__ */ (0, R.jsx)("input", {
												type: "text",
												className: F.slotRenameInputRefactored,
												style: {
													flex: 1,
													minWidth: 0,
													fontSize: "10.5px",
													padding: "3px 6px",
													height: "22px",
													boxSizing: "border-box"
												},
												value: r.id || "",
												placeholder: "Item ID...",
												title: "Unique Item ID",
												onChange: (n) => {
													let r = { ...t.inventory?.equipment || {} };
													r[e] = {
														...r[e] || {},
														id: n.target.value.trim()
													}, o("inventory", "equipment", r);
												}
											}), /* @__PURE__ */ (0, R.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													gap: "6px",
													flexShrink: 0
												},
												children: [
													a === "general" && !r.isContainer && /* @__PURE__ */ (0, R.jsx)("div", {
														className: F.itemQtyBox,
														children: /* @__PURE__ */ (0, R.jsx)("input", {
															type: "number",
															className: F.itemQtyInputRefactored,
															value: r.quantity || 1,
															onChange: (n) => {
																let r = { ...t.inventory?.equipment || {} };
																r[e].quantity = Number(n.target.value) || 0, o("inventory", "equipment", r);
															}
														})
													}),
													a === "currency" && /* @__PURE__ */ (0, R.jsx)("div", {
														className: F.itemQtyBox,
														children: /* @__PURE__ */ (0, R.jsx)("input", {
															type: "number",
															className: F.itemQtyInputRefactored,
															value: r.quantity === void 0 ? 0 : r.quantity,
															onChange: (n) => {
																let r = { ...t.inventory?.equipment || {} };
																r[e].quantity = Number(n.target.value) || 0, o("inventory", "equipment", r);
															}
														})
													}),
													a === "asset" && /* @__PURE__ */ (0, R.jsxs)("div", {
														className: F.assetValueGroup,
														children: [/* @__PURE__ */ (0, R.jsx)("input", {
															type: "number",
															className: F.assetAmountInput,
															value: r.assetValue?.amount === void 0 ? 0 : r.assetValue.amount,
															onChange: (n) => {
																let r = { ...t.inventory?.equipment || {} };
																r[e].assetValue = {
																	...r[e].assetValue || {},
																	amount: Number(n.target.value) || 0
																}, o("inventory", "equipment", r);
															}
														}), /* @__PURE__ */ (0, R.jsx)("input", {
															type: "text",
															className: F.assetCurrencyInput,
															value: r.assetValue?.currencyName || "Gold",
															onChange: (n) => {
																let r = { ...t.inventory?.equipment || {} };
																r[e].assetValue = {
																	...r[e].assetValue || {},
																	currencyName: n.target.value
																}, o("inventory", "equipment", r);
															}
														})]
													})
												]
											})]
										}),
										a !== "currency" && /* @__PURE__ */ (0, R.jsx)("div", {
											style: {
												width: "100%",
												marginTop: "1px"
											},
											children: /* @__PURE__ */ (0, R.jsx)(Yn, {
												className: F.itemDescInputRefactored,
												value: r.desc || "",
												placeholder: "Description...",
												onChange: (n) => {
													let r = { ...t.inventory?.equipment || {} };
													r[e] = {
														...r[e] || {},
														desc: n
													}, o("inventory", "equipment", r);
												}
											})
										})
									]
								})
							}) : /* @__PURE__ */ (0, R.jsx)("span", {
								className: F.emptyText,
								children: "Empty"
							})]
						}, e);
					});
				})()
			}),
			/* @__PURE__ */ (0, R.jsx)("div", { className: F.accordionSeparator }),
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: F.flatHeaderRow,
				children: [/* @__PURE__ */ (0, R.jsxs)("div", {
					className: F.headerLeftZone,
					onClick: () => d(!u),
					style: { cursor: "pointer" },
					children: [/* @__PURE__ */ (0, R.jsx)(Qn, { isExpanded: u }), /* @__PURE__ */ (0, R.jsx)("span", {
						className: F.flatHeaderTitle,
						children: "Containers & Items"
					})]
				}), /* @__PURE__ */ (0, R.jsx)("button", {
					type: "button",
					className: "rpg-btn-sm",
					onClick: () => {
						let e = { ...t.inventory?.storage || {} }, n = "Container", r = 1;
						for (; e[n] !== void 0;) n = `Container_${r++}`;
						e[n] = [], o("inventory", "storage", e);
					},
					children: "+ Add Container"
				})]
			}),
			u && /* @__PURE__ */ (0, R.jsx)("div", {
				className: F.invStorageGrid,
				children: (() => {
					let s = Object.entries(t.inventory?.storage || {}), c = s.length;
					return s.map(([s, l], u) => {
						let d = Array.isArray(l) ? l : [], m = i[`storage_${s}`] !== !1;
						return /* @__PURE__ */ (0, R.jsxs)("div", {
							className: F.invStorageBox,
							onDragEnter: v,
							onDragOver: v,
							onDrop: (e) => h(e, "storage", s),
							children: [/* @__PURE__ */ (0, R.jsxs)("div", {
								className: F.slotHeader,
								style: {
									cursor: "default",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									width: "100%"
								},
								children: [/* @__PURE__ */ (0, R.jsxs)("div", {
									className: F.slotInputOuter,
									style: {
										display: "flex",
										alignItems: "center",
										gap: "6px",
										flex: 1
									},
									children: [
										/* @__PURE__ */ (0, R.jsx)("div", {
											draggable: !0,
											onDragStart: (e) => p(e, "container", null, null, {
												name: s,
												isContainer: !0,
												storageKey: s
											}),
											onDragEnd: f,
											className: F.dragHandleIconWrapper,
											title: "Drag to equip.",
											children: /* @__PURE__ */ (0, R.jsx)(Xa, { type: "container" })
										}),
										/* @__PURE__ */ (0, R.jsx)(Qn, {
											isExpanded: m,
											onClick: () => {
												a((e) => ({
													...e,
													[`storage_${s}`]: e[`storage_${s}`] === !1
												}));
											}
										}),
										/* @__PURE__ */ (0, R.jsx)("input", {
											type: "text",
											className: F.slotRenameInputRefactored,
											defaultValue: s,
											onBlur: (i) => {
												let a = i.target.value.trim();
												if (!a) {
													i.target.value = s;
													return;
												}
												if (a !== s && (t.inventory?.storage || {})[a] !== void 0) {
													alert(`Container "${a}" already exists.`), i.target.value = s;
													return;
												}
												if (a !== s) {
													let i = { ...t.inventory?.storage || {} };
													i[a] = i[s], delete i[s];
													let o = { ...t.inventory?.storageLocks || {} };
													o[a] = o[s] || !1, delete o[s];
													let c = { ...t.inventory?.equipment || {} }, l = !1;
													Object.entries(c).forEach(([e, t]) => {
														t && t.isContainer && t.storageKey === s && (c[e] = {
															...t,
															name: a,
															storageKey: a
														}, l = !0);
													}), r(n.map((t) => {
														if (t.id !== e) return t;
														let n = {
															...t.inventory || {},
															storage: i,
															storageLocks: o
														};
														return l && (n.equipment = c), {
															...t,
															inventory: n
														};
													}));
												}
											}
										})
									]
								}), /* @__PURE__ */ (0, R.jsxs)("div", {
									className: F.spacedHeaderButtonGroup,
									style: {
										display: "flex",
										alignItems: "center",
										gap: "6px"
									},
									children: [
										/* @__PURE__ */ (0, R.jsx)(Zn, {
											onMoveUp: () => _(s, "up"),
											onMoveDown: () => _(s, "down"),
											isFirst: u === 0,
											isLast: u === c - 1
										}),
										/* @__PURE__ */ (0, R.jsx)("button", {
											type: "button",
											className: "rpg-btn-sm",
											onClick: () => {
												let e = { ...t.inventory?.storage || {} };
												e[s] || (e[s] = []), e[s] = [{
													id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
													name: "",
													desc: "",
													quantity: 1,
													type: "general"
												}, ...e[s]], o("inventory", "storage", e);
											},
											children: "+ Item"
										}),
										/* @__PURE__ */ (0, R.jsx)("button", {
											type: "button",
											className: "rpg-btn-del",
											onClick: () => {
												let i = { ...t.inventory?.storage || {} };
												if (i[s]?.length > 0 && !window.confirm(`The container "${s}" contains items. Do you want to delete it?`)) return;
												delete i[s];
												let a = { ...t.inventory?.storageLocks || {} };
												delete a[s];
												let o = { ...t.inventory?.equipment || {} };
												Object.entries(o).forEach(([e, t]) => {
													t && t.isContainer && t.storageKey === s && (o[e] = null);
												}), r(n.map((t) => t.id === e ? {
													...t,
													inventory: {
														...t.inventory || {},
														storage: i,
														storageLocks: a,
														equipment: o
													}
												} : t));
											},
											children: "×"
										})
									]
								})]
							}), m && /* @__PURE__ */ (0, R.jsx)("div", {
								className: F.invStorageItemsList,
								children: d.length === 0 ? /* @__PURE__ */ (0, R.jsx)("span", {
									className: F.emptyText,
									children: "Empty container"
								}) : d.map((e, n) => {
									let r = e.type || "general";
									return /* @__PURE__ */ (0, R.jsx)("div", {
										className: F.invItemRow,
										onDragEnter: v,
										onDragOver: v,
										onDrop: (e) => {
											e.stopPropagation(), h(e, "storage", s, n);
										},
										style: { padding: "8px" },
										children: /* @__PURE__ */ (0, R.jsxs)("div", {
											className: F.flexColumnFull,
											style: { gap: "6px" },
											children: [
												/* @__PURE__ */ (0, R.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														justifyContent: "space-between",
														width: "100%",
														gap: "8px"
													},
													children: [/* @__PURE__ */ (0, R.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: "8px",
															flex: 1,
															minWidth: 0
														},
														children: [/* @__PURE__ */ (0, R.jsx)("div", {
															draggable: !0,
															onDragStart: (t) => p(t, "storage", s, n, e),
															onDragEnd: f,
															className: F.dragHandleIconWrapper,
															title: "Drag to move.",
															children: /* @__PURE__ */ (0, R.jsx)(Xa, { type: r })
														}), /* @__PURE__ */ (0, R.jsx)(Yn, {
															className: F.itemTitleInputRefactored,
															value: e.name,
															placeholder: "Item name...",
															onChange: (e) => {
																let r = { ...t.inventory?.storage || {} };
																r[s][n].name = e, o("inventory", "storage", r);
															}
														})]
													}), /* @__PURE__ */ (0, R.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: "6px",
															flexShrink: 0
														},
														children: [/* @__PURE__ */ (0, R.jsx)("div", {
															className: F.itemTypeSelectWrapper,
															children: /* @__PURE__ */ (0, R.jsxs)("select", {
																className: "rpg-select-custom",
																value: r,
																onChange: (e) => {
																	let r = { ...t.inventory?.storage || {} }, i = e.target.value;
																	r[s][n].type = i, i === "currency" ? (delete r[s][n].desc, delete r[s][n].assetValue, r[s][n].quantity = r[s][n].quantity || 1) : i === "asset" ? (delete r[s][n].quantity, r[s][n].assetValue = r[s][n].assetValue || {
																		amount: 0,
																		currencyName: "Gold"
																	}, r[s][n].desc = r[s][n].desc || "") : (r[s][n].quantity = r[s][n].quantity || 1, r[s][n].desc = r[s][n].desc || "", delete r[s][n].assetValue), o("inventory", "storage", r);
																},
																children: [
																	/* @__PURE__ */ (0, R.jsx)("option", {
																		value: "general",
																		children: "General"
																	}),
																	/* @__PURE__ */ (0, R.jsx)("option", {
																		value: "currency",
																		children: "Currency"
																	}),
																	/* @__PURE__ */ (0, R.jsx)("option", {
																		value: "asset",
																		children: "Asset"
																	})
																]
															})
														}), /* @__PURE__ */ (0, R.jsx)("button", {
															type: "button",
															className: "rpg-btn-del",
															style: {
																padding: "2px 6px",
																fontSize: "11px",
																height: "22px",
																display: "flex",
																alignItems: "center",
																justifyContent: "center"
															},
															onClick: () => {
																if (window.confirm("Are you sure you want to delete this item from the container?")) {
																	let e = { ...t.inventory?.storage || {} };
																	e[s].splice(n, 1), o("inventory", "storage", e);
																}
															},
															children: "×"
														})]
													})]
												}),
												/* @__PURE__ */ (0, R.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														justifyContent: "space-between",
														width: "100%",
														gap: "8px"
													},
													children: [/* @__PURE__ */ (0, R.jsx)("input", {
														type: "text",
														className: F.slotRenameInputRefactored,
														style: {
															flex: 1,
															minWidth: 0,
															fontSize: "10.5px",
															padding: "3px 6px",
															height: "22px",
															boxSizing: "border-box"
														},
														value: e.id || "",
														placeholder: "Item ID...",
														title: "Unique Item ID",
														onChange: (e) => {
															let r = { ...t.inventory?.storage || {} };
															r[s][n].id = e.target.value.trim(), o("inventory", "storage", r);
														}
													}), /* @__PURE__ */ (0, R.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: "6px",
															flexShrink: 0
														},
														children: [
															r === "general" && /* @__PURE__ */ (0, R.jsx)("div", {
																className: F.itemQtyBox,
																children: /* @__PURE__ */ (0, R.jsx)("input", {
																	type: "number",
																	className: F.itemQtyInputRefactored,
																	value: e.quantity || 1,
																	onChange: (e) => {
																		let r = { ...t.inventory?.storage || {} };
																		r[s][n].quantity = Number(e.target.value) || 0, o("inventory", "storage", r);
																	}
																})
															}),
															r === "currency" && /* @__PURE__ */ (0, R.jsx)("div", {
																className: F.itemQtyBox,
																children: /* @__PURE__ */ (0, R.jsx)("input", {
																	type: "number",
																	className: F.itemQtyInputRefactored,
																	value: e.quantity === void 0 ? 0 : e.quantity,
																	onChange: (e) => {
																		let r = { ...t.inventory?.storage || {} };
																		r[s][n].quantity = Number(e.target.value) || 0, o("inventory", "storage", r);
																	}
																})
															}),
															r === "asset" && /* @__PURE__ */ (0, R.jsxs)("div", {
																className: F.assetValueGroup,
																children: [/* @__PURE__ */ (0, R.jsx)("input", {
																	type: "number",
																	className: F.assetAmountInput,
																	value: e.assetValue?.amount === void 0 ? 0 : e.assetValue.amount,
																	placeholder: "Value",
																	onChange: (e) => {
																		let r = { ...t.inventory?.storage || {} };
																		r[s][n].assetValue = {
																			...r[s][n].assetValue || {},
																			amount: Number(e.target.value) || 0
																		}, o("inventory", "storage", r);
																	}
																}), /* @__PURE__ */ (0, R.jsx)("input", {
																	type: "text",
																	className: F.assetCurrencyInput,
																	value: e.assetValue?.currencyName || "Gold",
																	placeholder: "Unit",
																	onChange: (e) => {
																		let r = { ...t.inventory?.storage || {} };
																		r[s][n].assetValue = {
																			...r[s][n].assetValue || {},
																			currencyName: e.target.value
																		}, o("inventory", "storage", r);
																	}
																})]
															})
														]
													})]
												}),
												r !== "currency" && /* @__PURE__ */ (0, R.jsx)("div", {
													style: {
														width: "100%",
														marginTop: "1px"
													},
													children: /* @__PURE__ */ (0, R.jsx)(Yn, {
														className: F.itemDescInputRefactored,
														value: e.desc || "",
														placeholder: "Description...",
														onChange: (e) => {
															let r = { ...t.inventory?.storage || {} };
															r[s][n].desc = e, o("inventory", "storage", r);
														}
													})
												})
											]
										})
									}, e.id || n);
								})
							})]
						}, s);
					});
				})()
			})
		]
	});
}
var Qa, R, $a = T((() => {
	Qa = /* @__PURE__ */ b(E()), Va(), tr(), R = O();
}));
//#endregion
//#region src/editor/CardSyncComponent.jsx
async function eo(e, t) {
	if (!e) return !1;
	let n = window.SillyTavern?.getContext?.() || {}, r = Array.isArray(window.characters) ? window.characters : Array.isArray(n.characters) ? n.characters : [];
	if (r.length === 0) return !1;
	let i = r.findIndex((t) => t.avatar === e);
	if (i === -1) return !1;
	let a = r[i];
	try {
		if (window.RPGBridge && typeof window.RPGBridge.writeExtensionFieldNatively == "function" && await window.RPGBridge.writeExtensionFieldNatively(i, "rpg_tracker", t)) return a.data ||= {}, a.data.extensions || (a.data.extensions = {}), t === null ? delete a.data.extensions.rpg_tracker : a.data.extensions.rpg_tracker = t, a.extensions && (t === null ? delete a.extensions.rpg_tracker : a.extensions.rpg_tracker = t), !0;
		let e = JSON.parse(JSON.stringify(a.data?.extensions || a.extensions || {}));
		t === null ? delete e.rpg_tracker : e.rpg_tracker = t;
		let n = (e, t = "") => a.data && a.data[e] !== void 0 ? a.data[e] : a[e] === void 0 ? t : a[e], r = {
			avatar: a.avatar,
			name: n("name", a.name),
			description: n("description"),
			personality: n("personality"),
			scenario: n("scenario"),
			first_mes: n("first_mes"),
			mes_example: n("mes_example"),
			creator_notes: n("creator_notes"),
			system_prompt: n("system_prompt"),
			post_history_instructions: n("post_history_instructions"),
			alternate_greetings: n("alternate_greetings", []),
			tags: n("tags", []),
			creator: n("creator"),
			character_version: n("character_version"),
			extensions: e
		};
		return (await fetch("/api/characters/edit", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...window.RPGBridge?.getRequestHeaders?.() || {}
			},
			body: JSON.stringify(r)
		})).ok ? (a.data ||= {}, a.data.extensions = e, a.extensions &&= e, !0) : !1;
	} catch (e) {
		return console.error("[RPG Tracker] Exception during savePresetToSillyTavernCard:", e), !1;
	}
}
function to({ onSync: e, isSynced: t }) {
	let [n, r] = (0, no.useState)(!1), [i, a] = (0, no.useState)([]), o = (0, no.useRef)(null);
	return (0, no.useEffect)(() => {
		function e(e) {
			o.current && !o.current.contains(e.target) && r(!1);
		}
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, []), /* @__PURE__ */ (0, ro.jsxs)("div", {
		ref: o,
		style: {
			position: "relative",
			display: "inline-block"
		},
		children: [/* @__PURE__ */ (0, ro.jsxs)("button", {
			type: "button",
			className: "rpg-btn",
			style: {
				height: "28px",
				gap: "6px"
			},
			onClick: () => {
				let e = window.SillyTavern?.getContext?.() || {}, i = [], o = Array.isArray(e.characters) ? e.characters : Array.isArray(window.characters) ? window.characters : [], s = e.name2 || window.name2, c = window.character_avatar, l = e.character_id === void 0 ? window.character_id : e.character_id;
				t && i.push({
					id: "unsync_action",
					name: "Unsync",
					type: "Unsync",
					avatarFile: null,
					avatarUrl: null,
					preset: null
				});
				let u = e.name1 || window.name1;
				if (u) {
					let t = e.user_avatar || window.user_avatar || "default.png";
					i.push({
						id: "persona_user",
						name: u,
						type: "Persona",
						avatarFile: t,
						avatarUrl: Jn(t, "Persona"),
						preset: null
					});
				}
				let d = [], f = e.groupId || window.groupId;
				if (f) {
					let t = (Array.isArray(e.groups) ? e.groups : Array.isArray(window.groups) ? window.groups : []).find((e) => e.id === f);
					t && Array.isArray(t.members) && (d = [...t.members]);
				} else {
					if (c && d.push(c), e.character_avatar && !d.includes(e.character_avatar) && d.push(e.character_avatar), typeof l == "number" || typeof l == "string") {
						let e = o[l];
						e && e.avatar && !d.includes(e.avatar) && d.push(e.avatar);
					}
					if (s) {
						let e = o.find((e) => e.name === s);
						e && e.avatar && !d.includes(e.avatar) && d.push(e.avatar);
					}
				}
				o.length > 0 && o.forEach((e) => {
					e && e.name && d.includes(e.avatar) && i.push({
						id: `char_card_${e.avatar || e.name}`,
						name: e.name,
						type: "Card",
						avatarFile: e.avatar || null,
						avatarUrl: Jn(e.avatar, "Card"),
						preset: e.data?.extensions?.rpg_tracker || null
					});
				}), a(i), r(!n);
			},
			children: [/* @__PURE__ */ (0, ro.jsx)("span", { children: "Sync Card" }), /* @__PURE__ */ (0, ro.jsx)("span", { style: {
				width: "6px",
				height: "6px",
				borderRadius: "50%",
				backgroundColor: t ? "#2ecc71" : "#e74c3c",
				boxShadow: t ? "0 0 6px #2ecc71" : "0 0 6px #e74c3c",
				display: "inline-block",
				flexShrink: 0
			} })]
		}), n && /* @__PURE__ */ (0, ro.jsx)("div", {
			style: {
				position: "absolute",
				top: "calc(100% + 4px)",
				left: 0,
				background: "var(--rpg-bg)",
				border: "1px solid var(--rpg-border)",
				borderRadius: "6px",
				minWidth: "240px",
				boxShadow: "0 6px 16px rgba(0, 0, 0, 0.6)",
				zIndex: 9999,
				padding: "4px 0"
			},
			children: i.length === 0 ? /* @__PURE__ */ (0, ro.jsx)("div", {
				style: {
					padding: "8px 12px",
					fontSize: "11px",
					opacity: .5,
					textAlign: "center"
				},
				children: "No active cards in chat."
			}) : i.map((t) => {
				let n = t.type === "Unsync";
				return /* @__PURE__ */ (0, ro.jsxs)("div", {
					style: {
						padding: "8px 12px",
						fontSize: "11.5px",
						cursor: "pointer",
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						color: n ? "#ff6b6b" : "var(--rpg-text)",
						borderBottom: n ? "1px solid rgba(255, 255, 255, 0.1)" : "none",
						fontWeight: n ? "bold" : "normal"
					},
					onMouseEnter: (e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)",
					onMouseLeave: (e) => e.currentTarget.style.background = "transparent",
					onClick: () => {
						e(t), r(!1);
					},
					children: [/* @__PURE__ */ (0, ro.jsx)("span", {
						style: {
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap",
							marginRight: "8px"
						},
						children: t.name
					}), /* @__PURE__ */ (0, ro.jsx)("span", {
						style: {
							fontSize: "9px",
							opacity: .6,
							border: n ? "1px solid rgba(231, 76, 60, 0.4)" : "1px solid rgba(255, 255, 255, 0.15)",
							padding: "1px 4px",
							borderRadius: "3px",
							background: n ? "rgba(231, 76, 60, 0.15)" : "rgba(0,0,0,0.2)"
						},
						children: t.type
					})]
				}, t.id);
			})
		})]
	});
}
var no, ro, io = T((() => {
	no = /* @__PURE__ */ b(E()), tr(), ro = O();
}));
//#endregion
//#region src/editor/StatusEditor.jsx
function ao({ charId: e, initialTab: n = "status", onClose: r, characters: a, onUpdateCharacters: s }) {
	let { trackerData: c, updateTrackerData: l, syncCharacterToCard: u } = he(), [d, p] = (0, oo.useState)(() => JSON.parse(JSON.stringify(a && a.length > 0 ? a : c.characters && c.characters.length > 0 ? c.characters : f()))), [m, h] = (0, oo.useState)({}), [g, _] = (0, oo.useState)(n), [v, y] = (0, oo.useState)(null);
	(0, oo.useEffect)(() => {
		p(JSON.parse(JSON.stringify(a && a.length > 0 ? a : c.characters && c.characters.length > 0 ? c.characters : f())));
	}, [a?.length ? a : c.characters, e]);
	let b = d.find((t) => t.id === e), x = window.SillyTavern?.getContext?.(), S = b ? b.name : "";
	if (b && b.avatarUrl, x && b) {
		if (b.syncedCardType === "Persona") S = x.name1 || window.name1 || b.name, Jn(x.user_avatar || window.user_avatar || "default.png", "Persona");
		else if (b.syncedCardAvatar && b.syncedCardType === "Card") {
			let e = (Array.isArray(x.characters) ? x.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === b.syncedCardAvatar);
			e && (S = e.name, Jn(e.avatar, "Card"));
		}
	}
	let w = v !== null, T = w ? v : b, ee = w ? [v] : d, te = (e) => {
		w ? y((t) => (typeof e == "function" ? e([t]) : e)[0]) : p(e);
	}, ne = (e, t, n) => {
		te((r) => r.map((r) => r.id === T.id ? ue(r, t === null ? [e] : [e, t], n) : r));
	}, re = (e, t, n) => {
		te((r) => r.map((r) => r.id === T.id ? {
			...r,
			statusSchema: (r.statusSchema || []).map((r) => r.id === e ? {
				...r,
				[t]: n
			} : r)
		} : r));
	}, E = () => {
		let e = JSON.parse(JSON.stringify(f()[0]));
		e.id = `char_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, e.name = "New Character", e.activePlayer = !1, e.activeInjection = !0;
		let t;
		t = d.length === 1 && d[0].id === "char_user" && d[0].name === "New" ? [e] : [...d, e], s ? s(t) : l && l({
			...c,
			characters: t
		});
	};
	if (!e || !b) return e ? null : /* @__PURE__ */ (0, z.jsx)("button", {
		type: "button",
		className: "rpg-btn-dashed",
		onClick: E,
		children: "+ Add Character"
	});
	let ie = (t) => {
		p((n) => n.map((n) => n.id === e ? t.type === "Unsync" ? {
			...n,
			syncedCardAvatar: null,
			syncedCardType: null
		} : {
			...n,
			name: t.name,
			avatarUrl: t.avatarUrl,
			syncedCardAvatar: t.avatarFile,
			syncedCardType: t.type
		} : n)), u && !s && u(e, t), window.toastr?.success(s ? "Card selection updated in this draft. Apply the list to save it to the chat." : t.type === "Unsync" ? "Card synchronization removed. Current values kept." : `"${t.name}" card synchronization completed.`);
	}, ae = () => {
		let t = window.SillyTavern?.getContext?.(), n = b.syncedCardAvatar, r = (Array.isArray(t?.characters) ? t.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === n);
		if (!r) {
			alert("Could not load the synchronized SillyTavern card asset. Please verify card connection.");
			return;
		}
		let a = r.data?.extensions?.rpg_tracker;
		if (!a) {
			alert("No preset data found inside this card. You can edit and save a preset first.");
			return;
		}
		window.confirm(`Are you sure you want to load the preset template of "${S}" into the active session? This will overwrite your current status and features for this turn.`) && (p(d.map((t) => t.id === e ? {
			...t,
			statusSchema: JSON.parse(JSON.stringify(a.statusSchema || i)),
			status: JSON.parse(JSON.stringify(a.status || C)),
			profile: JSON.parse(JSON.stringify(a.profile || {
				Race: "",
				Height: "",
				Appearance: ""
			})),
			inventory: JSON.parse(JSON.stringify(a.inventory || {
				equipment: {},
				storage: {}
			})),
			quests: JSON.parse(JSON.stringify(a.quests || {
				main: {
					name: "",
					desc: ""
				},
				sides: []
			})),
			relations: JSON.parse(JSON.stringify(a.relations || {}))
		} : t)), alert("Preset loaded into the active session successfully."));
	}, oe = () => {
		window.confirm("Are you sure you want to copy the active session's current status and features into this preset editor? This will overwrite your working preset edits.") && (y((e) => ({
			...e,
			statusSchema: JSON.parse(JSON.stringify(b.statusSchema || i)),
			status: JSON.parse(JSON.stringify(b.status || C)),
			profile: JSON.parse(JSON.stringify(b.profile || {
				Race: "",
				Height: "",
				Appearance: ""
			})),
			inventory: JSON.parse(JSON.stringify(b.inventory || {
				equipment: {},
				storage: {}
			})),
			quests: JSON.parse(JSON.stringify(b.quests || {
				main: {
					name: "",
					desc: ""
				},
				sides: []
			})),
			relations: JSON.parse(JSON.stringify(b.relations || {}))
		})), alert("Active session status copied to the preset editor. Click 'Save Preset to Card' to permanently write it to the card PNG."));
	}, se = () => {
		let e = window.SillyTavern?.getContext?.(), t = b.syncedCardAvatar, n = (Array.isArray(e?.characters) ? e.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === t);
		if (!n) {
			alert("Could not load the synchronized SillyTavern card asset. Please verify card connection.");
			return;
		}
		let r = n.data?.extensions?.rpg_tracker || {};
		y({
			id: `preset_${t}`,
			name: `${n.name}`,
			activePlayer: b.activePlayer,
			statusSchema: r.statusSchema || JSON.parse(JSON.stringify(i)),
			status: r.status || JSON.parse(JSON.stringify(C)),
			profile: r.profile || {
				Race: "",
				Height: "",
				Appearance: ""
			},
			inventory: r.inventory || {
				equipment: {},
				storage: {}
			},
			quests: r.quests || {
				main: {
					name: "",
					desc: ""
				},
				sides: []
			},
			relations: r.relations || {}
		});
	}, ce = () => {
		if (w) {
			let e = window.SillyTavern?.getContext?.(), t = b.syncedCardAvatar, n = (Array.isArray(e?.characters) ? e.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === t);
			if (!n) {
				alert("Could not load the synchronized SillyTavern card asset. Please verify card connection.");
				return;
			}
			if (window.confirm("Are you sure you want to revert your unsaved preset changes and load the last saved preset from the card?")) {
				let e = n.data?.extensions?.rpg_tracker || {};
				y((t) => ({
					...t,
					statusSchema: JSON.parse(JSON.stringify(e.statusSchema || i)),
					status: JSON.parse(JSON.stringify(e.status || C)),
					profile: JSON.parse(JSON.stringify(e.profile || {
						Race: "",
						Height: "",
						Appearance: ""
					})),
					inventory: JSON.parse(JSON.stringify(e.inventory || {
						equipment: {},
						storage: {}
					})),
					quests: JSON.parse(JSON.stringify(e.quests || {
						main: {
							name: "",
							desc: ""
						},
						sides: []
					})),
					relations: JSON.parse(JSON.stringify(e.relations || {}))
				}));
			}
		} else {
			let t = window.SillyTavern?.getContext?.(), n = (Array.isArray(t?.characters) ? t.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === b.syncedCardAvatar)?.data?.extensions?.rpg_tracker, r = n ? `Do you want to restore the character data of "${S}" to the synced card template?` : `Do you want to restore the character data of "${S}" to default factory schemas?`;
			window.confirm(r) && p(d.map((t) => t.id === e ? n ? {
				...t,
				statusSchema: JSON.parse(JSON.stringify(n.statusSchema || i)),
				status: JSON.parse(JSON.stringify(n.status || C)),
				profile: JSON.parse(JSON.stringify(n.profile || {
					Race: "",
					Height: "",
					Appearance: ""
				})),
				inventory: JSON.parse(JSON.stringify(n.inventory || {
					equipment: {},
					storage: {}
				})),
				quests: JSON.parse(JSON.stringify(n.quests || {
					main: {
						name: "",
						desc: ""
					},
					sides: []
				})),
				relations: JSON.parse(JSON.stringify(n.relations || {}))
			} : {
				...t,
				statusSchema: JSON.parse(JSON.stringify(i)),
				status: JSON.parse(JSON.stringify(C)),
				profile: {
					Race: "",
					Height: "",
					Appearance: ""
				},
				inventory: {
					equipIsLocked: !1,
					equipIsInject: !0,
					storageIsLocked: !1,
					storageIsInject: !0,
					equipmentLocks: {},
					storageLocks: {},
					equipment: {
						"Right Hand": null,
						"Left Hand": null
					},
					storage: { Backpack: [] }
				},
				quests: {
					main: {
						name: "",
						desc: ""
					},
					sides: []
				},
				relations: {}
			} : t));
		}
	}, D = async () => {
		window.confirm("Are you sure you want to permanently delete the custom preset metadata inside this PNG file?\nThis action cannot be undone, and the active session will be reset to default schemas.") && (await eo(b.syncedCardAvatar, null) ? (alert("The stored preset info inside the character card has been cleared."), p((t) => t.map((t) => t.id === e ? {
			...t,
			statusSchema: JSON.parse(JSON.stringify(i)),
			status: JSON.parse(JSON.stringify(C)),
			profile: {
				Race: "",
				Height: "",
				Appearance: ""
			},
			inventory: {
				equipIsLocked: !1,
				equipIsInject: !0,
				storageIsLocked: !1,
				storageIsInject: !0,
				equipmentLocks: {},
				storageLocks: {},
				equipment: {
					"Right Hand": null,
					"Left Hand": null
				},
				storage: { Backpack: [] }
			},
			quests: {
				main: {
					name: "",
					desc: ""
				},
				sides: []
			},
			relations: {}
		} : t)), y(null)) : alert("An error occurred during communication with the server."));
	}, le = async () => {
		let e = {
			statusSchema: v.statusSchema,
			status: v.status,
			profile: v.profile,
			inventory: v.inventory,
			quests: v.quests,
			relations: v.relations
		};
		await eo(b.syncedCardAvatar, e) ? (alert("Preset modifications have been permanently written to the character card PNG metadata."), y(null)) : alert("Failed to write preset. Please check SillyTavern server connection.");
	}, de = () => {
		if (d.length <= 1) {
			alert("At least one character must remain in the list.");
			return;
		}
		if (window.confirm("Are you sure you want to delete this character?")) {
			let t = d.filter((t) => t.id !== e);
			s ? s(t) : l && l({
				...c,
				characters: t
			}), r();
		}
	}, fe = () => {
		let e = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(T, null, 2)), t = document.createElement("a");
		t.setAttribute("href", e), t.setAttribute("download", `${T.name}_export.json`), document.body.appendChild(t), t.click(), t.remove();
	}, pe = (e) => {
		let t = e.target.files[0];
		if (!t) return;
		let n = new FileReader();
		n.onload = (e) => {
			try {
				let t = JSON.parse(e.target.result);
				t && t.id ? te(ee.map((e) => e.id === T.id ? {
					...o({ characters: [t] }).characters[0],
					id: T.id
				} : e)) : alert("Invalid character JSON file.");
			} catch {
				alert("Error parsing JSON file.");
			}
		}, n.readAsText(t), e.target.value = "";
	}, O = () => {
		if (s || l) {
			let n = window.SillyTavern?.getContext?.(), i = d.map((t) => {
				if (t.id === e) {
					if (t.syncedCardType === "Card" && t.syncedCardAvatar) {
						let e = (Array.isArray(n?.characters) ? n.characters : Array.isArray(window.characters) ? window.characters : []).find((e) => e.avatar === t.syncedCardAvatar);
						if (e) return {
							...t,
							name: e.name || t.name,
							avatarUrl: Jn(e.avatar, "Card")
						};
					} else if (t.syncedCardType === "Persona" && t.syncedCardAvatar) {
						let e = n?.user_avatar || window.user_avatar || "default.png", r = n?.name1 || window.name1 || t.name;
						return {
							...t,
							name: r,
							avatarUrl: Jn(e, "Persona")
						};
					}
					return t;
				}
				return t;
			}), a = o({
				characters: JSON.parse(JSON.stringify(i)),
				globalDefinitions: JSON.parse(JSON.stringify(c.globalDefinitions || {}))
			}), u = a.characters;
			t(u), s ? s(u) : l({
				...c,
				characters: u,
				globalDefinitions: a.globalDefinitions
			}), window.toastr?.success(s ? "Character changes applied to the list draft." : "Character configuration applied to this chat."), r();
		}
	}, me = b.syncedCardAvatar && b.syncedCardType === "Card";
	return /* @__PURE__ */ (0, z.jsx)("div", {
		className: "rpg-modal-overlay",
		children: /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "rpg-modal-container rpg-editor-modal",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Character editor",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, z.jsxs)("header", {
					className: "rpg-modal-header",
					children: [w ? /* @__PURE__ */ (0, z.jsxs)("div", {
						className: F.headerNav,
						style: {
							display: "flex",
							alignItems: "center",
							gap: "10px"
						},
						children: [/* @__PURE__ */ (0, z.jsx)("button", {
							type: "button",
							className: "rpg-btn rpg-btn-sm",
							onClick: () => y(null),
							children: "Back"
						}), /* @__PURE__ */ (0, z.jsxs)("span", {
							style: {
								fontWeight: "bold",
								color: "var(--rpg-highlight)",
								fontSize: "14px"
							},
							children: ["Editing Card Preset: ", S]
						})]
					}) : /* @__PURE__ */ (0, z.jsxs)("div", {
						className: F.headerNav,
						style: {
							flexWrap: "wrap",
							gap: "6px"
						},
						children: [
							/* @__PURE__ */ (0, z.jsx)(Ne, {
								size: 20,
								style: {
									marginRight: "2px",
									opacity: .8,
									flexShrink: 0
								}
							}),
							/* @__PURE__ */ (0, z.jsx)("input", {
								type: "text",
								className: F.charNameInput,
								value: S,
								disabled: !!b.syncedCardAvatar,
								onChange: (t) => p(d.map((n) => n.id === e ? {
									...n,
									name: t.target.value
								} : n)),
								"aria-label": "Character name",
								title: b.syncedCardAvatar ? "Name is managed by SillyTavern Card Sync" : "Edit Name"
							}),
							/* @__PURE__ */ (0, z.jsx)(to, {
								onSync: ie,
								isSynced: !!b.syncedCardAvatar
							}),
							me && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)("button", {
								type: "button",
								className: "rpg-btn rpg-btn-sm",
								onClick: se,
								children: "Edit Preset"
							}), /* @__PURE__ */ (0, z.jsx)("button", {
								type: "button",
								className: "rpg-btn rpg-btn-sm",
								onClick: ae,
								children: "Load Preset"
							})] })
						]
					}), /* @__PURE__ */ (0, z.jsx)("button", {
						className: "rpg-modal-close-btn",
						"aria-label": "Close character editor",
						onClick: w ? () => y(null) : r,
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "rpg-tab-nav",
					children: [
						/* @__PURE__ */ (0, z.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${g === "status" ? "active" : ""}`,
							onClick: () => _("status"),
							children: "Status"
						}),
						/* @__PURE__ */ (0, z.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${g === "relations" ? "active" : ""}`,
							onClick: () => _("relations"),
							children: "Relations"
						}),
						/* @__PURE__ */ (0, z.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${g === "inventory" ? "active" : ""}`,
							onClick: () => _("inventory"),
							children: "Inventory"
						})
					]
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "rpg-modal-body",
					children: [
						g === "status" && /* @__PURE__ */ (0, z.jsx)(Ua, {
							charId: T.id,
							targetChar: T,
							localCharacters: ee,
							setLocalCharacters: te,
							expandedIds: m,
							setExpandedIds: h,
							updateSchemaField: re,
							handleUpdateNestedField: ne
						}),
						g === "relations" && /* @__PURE__ */ (0, z.jsx)(qa, {
							charId: T.id,
							targetChar: T,
							localCharacters: ee,
							setLocalCharacters: te,
							expandedIds: m,
							setExpandedIds: h
						}),
						g === "inventory" && /* @__PURE__ */ (0, z.jsx)(Za, {
							charId: T.id,
							targetChar: T,
							localCharacters: ee,
							setLocalCharacters: te,
							expandedIds: m,
							setExpandedIds: h,
							handleUpdateNestedField: ne
						})
					]
				}),
				/* @__PURE__ */ (0, z.jsx)("footer", {
					className: "rpg-modal-footer",
					children: w ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "rpg-modal-footer-left",
						children: [
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn reset",
								onClick: ce,
								children: "Reset"
							}),
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn reset",
								onClick: D,
								children: "Delete"
							}),
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn",
								onClick: oe,
								children: "Load"
							})
						]
					}), /* @__PURE__ */ (0, z.jsxs)("div", {
						className: "rpg-modal-footer-right",
						children: [/* @__PURE__ */ (0, z.jsx)("button", {
							className: "rpg-modal-btn",
							onClick: () => y(null),
							children: "Cancel"
						}), /* @__PURE__ */ (0, z.jsx)("button", {
							className: "rpg-modal-btn save",
							onClick: le,
							children: "Save Preset to Card"
						})]
					})] }) : /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "rpg-modal-footer-left",
						children: [/* @__PURE__ */ (0, z.jsx)("button", {
							className: "rpg-modal-btn reset",
							onClick: ce,
							children: "Reset"
						}), /* @__PURE__ */ (0, z.jsx)("button", {
							className: "rpg-modal-btn reset",
							onClick: de,
							children: "Delete"
						})]
					}), /* @__PURE__ */ (0, z.jsxs)("div", {
						className: "rpg-modal-footer-right",
						children: [
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn",
								onClick: fe,
								children: "Export"
							}),
							/* @__PURE__ */ (0, z.jsxs)("label", {
								className: "rpg-modal-btn",
								style: { cursor: "pointer" },
								children: ["Import", /* @__PURE__ */ (0, z.jsx)("input", {
									type: "file",
									accept: ".json",
									style: { display: "none" },
									onChange: pe
								})]
							}),
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn",
								onClick: r,
								children: "Cancel"
							}),
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "rpg-modal-btn save",
								onClick: O,
								children: s ? "Apply to List" : "Apply to Chat"
							})
						]
					})] })
				})
			]
		})
	});
}
var oo, z, so = T((() => {
	oo = /* @__PURE__ */ b(E()), xe(), Va(), v(), fe(), Ge(), e(), tr(), Ga(), Ya(), $a(), io(), z = O();
}));
//#endregion
//#region src/core/PresetStorage.js
function co() {
	return `preset_${globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`}`;
}
function lo(e) {
	if (!Array.isArray(e) || e.length === 0) throw Error("A preset must contain at least one character.");
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (!r || typeof r != "object" || Array.isArray(r) || typeof r.id != "string" || !r.id.trim() || typeof r.name != "string" || !r.name.trim()) throw Error("Each preset character needs a name and a unique ID.");
		if (t.has(r.id) || n.has(_o(r.name))) throw Error("Character names and IDs must be unique within a preset.");
		t.add(r.id), n.add(_o(r.name));
	}
	return ho(e);
}
function uo(e) {
	return !Array.isArray(e?.data) && (e?.type === "file" || e?.type === "server" || !!e?.file);
}
function fo(e, t) {
	let n;
	try {
		n = t?.getItem(vo(e.id));
	} catch {
		throw Error("Browser storage is unavailable. Use the original browser or import an exported preset.");
	}
	if (!n) throw Error("This preset is only on its original browser and address. Open it there to move it to the server, or import an exported preset.");
	try {
		return lo(JSON.parse(n));
	} catch {
		throw Error("The browser copy of this preset is damaged or invalid. Import an exported backup to recover it.");
	}
}
function po(e, t) {
	if (Array.isArray(e?.data)) return "Server";
	if (uo(e)) return "Built-in";
	try {
		return t?.getItem(vo(e.id)) ? "This browser" : "Original browser";
	} catch {
		return "Original browser";
	}
}
function B(e, t, n) {
	return {
		id: e.id,
		name: e.name.trim(),
		type: "account",
		storageVersion: 1,
		updatedAt: n(),
		data: lo(t)
	};
}
function mo({ bridge: e, storage: t, idFactory: n = co, now: r = () => (/* @__PURE__ */ new Date()).toISOString() }) {
	let i = () => {
		let t = typeof e == "function" ? e() : e;
		if (typeof t?.readPresetSettings != "function" || typeof t?.persistPresetSettings != "function") throw Error("Preset storage is not connected to SillyTavern. Reload the page and try again.");
		return t;
	};
	async function a() {
		let e = await i().readPresetSettings();
		if (!Array.isArray(e) || e.some((e) => !e || typeof e != "object" || typeof e.id != "string" || !e.id || typeof e.name != "string")) throw Error("The server returned an invalid preset library. Existing data has not been replaced.");
		return ho(e);
	}
	async function o(e, t) {
		let n = await i().persistPresetSettings(ho(e), ho(t));
		if (!Array.isArray(n) || !go(n, e)) throw Error("The server did not confirm the preset changes. Refresh the library before retrying.");
		return ho(n);
	}
	async function s({ migrate: e = !0 } = {}) {
		let n = await a();
		if (!e) return {
			presets: n,
			migratedCount: 0,
			issues: []
		};
		let i = [], s = 0, c = n.map((e) => {
			if (!e || !e.id || !e.name || uo(e) || e.type === "account" && e.storageVersion === 1 && Array.isArray(e.data)) return e;
			try {
				let n = B(e, Array.isArray(e.data) ? e.data : fo(e, t), r);
				return s++, n;
			} catch (t) {
				return i.push({
					id: e.id,
					name: e.name,
					message: t.message
				}), e;
			}
		});
		if (!s) return {
			presets: n,
			migratedCount: 0,
			issues: i
		};
		try {
			return {
				presets: await o(c, n),
				migratedCount: s,
				issues: i
			};
		} catch (e) {
			return {
				presets: n,
				migratedCount: 0,
				issues: i,
				migrationError: e.message
			};
		}
	}
	async function c({ id: e, name: t, data: i, expectedPreset: s = null }) {
		if (!String(t || "").trim()) throw Error("Enter a preset name before saving.");
		let c = lo(i), l = await a(), u = l.find((t) => t.id === e);
		if (l.find((e) => _o(e.name) === _o(t) && e.id !== u?.id)) throw Error("A preset with this name already exists. Select it to overwrite it, or use another name.");
		if (u && (!s || !go(u, s))) throw Error("This preset changed on another device. Refresh the library and review it before overwriting.");
		if (!u && s) throw Error("This preset was removed on another device. Refresh the library before saving a new copy.");
		let d = B({
			id: u?.id || n(),
			name: t
		}, c, r);
		if (!u && l.some((e) => e.id === d.id)) throw Error("Could not allocate a unique preset ID. Please try again.");
		return {
			preset: d,
			presets: await o(u ? l.map((e) => e.id === d.id ? d : e) : [...l, d], l)
		};
	}
	async function l(e, n) {
		let r = await a(), i = r.find((t) => t.id === e);
		if (!i || !go(i, n)) throw Error("This preset changed on another device. Refresh the library before deleting it.");
		let s = await o(r.filter((t) => t.id !== e), r);
		try {
			t?.removeItem(vo(e));
		} catch {}
		return s;
	}
	async function u(e) {
		let n = await a(), r = n.find((t) => t.id === e);
		if (!r) throw Error("This preset no longer exists on the server. Refresh the library.");
		return {
			preset: r,
			data: Array.isArray(r.data) ? lo(r.data) : fo(r, t),
			presets: n
		};
	}
	return {
		refresh: s,
		save: c,
		remove: l,
		load: u
	};
}
var ho, go, _o, vo, yo = T((() => {
	ho = (e) => JSON.parse(JSON.stringify(e)), go = (e, t) => JSON.stringify(e) === JSON.stringify(t), _o = (e) => String(e || "").trim().toLocaleLowerCase(), vo = (e) => `rpg_tracker_preset_${e}`;
}));
//#endregion
//#region src/editor/CharListEditor.jsx
function bo({ onClose: e }) {
	let { trackerData: t, updateTrackerData: n, settings: r } = he(), [i, a] = (0, xo.useState)(() => t.characters?.length ? So(t.characters) : f()), [o, s] = (0, xo.useState)(!1), [c, l] = (0, xo.useState)([]), [u, d] = (0, xo.useState)(() => So(Array.isArray(r.presets) ? r.presets : [])), [p, m] = (0, xo.useState)(t.currentPresetId || ""), [h, g] = (0, xo.useState)(t.currentPresetName || "New Preset"), [_, v] = (0, xo.useState)(null), [y, b] = (0, xo.useState)(!0), [x, S] = (0, xo.useState)({
		kind: "info",
		text: "Loading presets from your SillyTavern account…"
	}), [C, w] = (0, xo.useState)(!1), T = (0, xo.useRef)(null), ee = (0, xo.useRef)(null), te = (0, xo.useRef)(!0), ne = (0, xo.useRef)("account"), re = (0, xo.useMemo)(() => {
		try {
			return window.localStorage;
		} catch {
			return null;
		}
	}, []), E = (0, xo.useMemo)(() => mo({
		bridge: () => window.RPGBridge,
		storage: re
	}), [re]), ie = i, ae = (e) => {
		if (d(e.presets), w(!0), e.migrationError) S({
			kind: "error",
			text: `Could not move browser presets to the server: ${e.migrationError} Your browser copies are unchanged.`
		});
		else if (e.issues.length) {
			let t = e.issues.map((e) => e.name).join(", ");
			S({
				kind: "info",
				text: `${e.migratedCount ? `Moved ${e.migratedCount} preset(s) to the server. ` : ""}Presets needing their original browser or an exported backup: ${t}.`
			});
		} else S({
			kind: "success",
			text: e.migratedCount ? `Moved ${e.migratedCount} preset(s) to your SillyTavern account. Browser copies were kept as backups.` : "Presets saved on this server are available on your other devices with the same account."
		});
	};
	(0, xo.useEffect)(() => {
		te.current = !0;
		let e = !0;
		ee.current ||= E.refresh(), ee.current.then((t) => {
			e && ae(t);
		}).catch((t) => {
			e && S({
				kind: "error",
				text: t.message
			});
		}).finally(() => {
			e && b(!1);
		});
		let t = new AbortController(), n = window.RPGBridge?.extensionFolderPath || "scripts/extensions/third-party/rpg-tracker-for-sillytavern";
		return fetch(`/${n}/presets.json`, { signal: t.signal }).then((e) => e.ok ? e.json() : []).then((t) => {
			e && Array.isArray(t) && l(t.filter((e) => e?.id && e?.name).map((e) => ({
				...e,
				type: "file"
			})));
		}).catch((e) => {
			e.name !== "AbortError" && console.warn("[RPG Tracker] Packaged presets could not be loaded.");
		}), () => {
			e = !1, te.current = !1, t.abort();
		};
	}, [E]);
	let oe = async (e) => {
		if (!y) {
			b(!0);
			try {
				await e();
			} catch (e) {
				te.current && S({
					kind: "error",
					text: e.message || "The operation failed. Your changes have not been confirmed saved."
				});
			} finally {
				te.current && b(!1);
			}
		}
	}, se = () => oe(async () => ae(await E.refresh())), ce = (e, t) => {
		a((n) => n.map((n) => n.id === e ? {
			...n,
			name: t
		} : n));
	}, D = (e) => {
		if (ie.length <= 1) {
			S({
				kind: "error",
				text: "At least one character must remain in the list."
			});
			return;
		}
		window.confirm("Remove this character from the draft? It will take effect when you apply to chat.") && a((t) => t.filter((t) => t.id !== e));
	}, le = () => {
		let e = So(f()[0]);
		e.id = `char_${co()}`;
		let t = new Set(ie.map((e) => e.name)), n = "New Character";
		for (let e = 2; t.has(n); e++) n = `New Character ${e}`;
		e.name = n, e.activePlayer = !1, e.activeInjection = !0, a((t) => t.length === 1 && t[0].id === "char_user" && t[0].name === "New" ? [e] : [...t, e]);
	}, ue = (e = null) => oe(async () => {
		let t = (e ? e.name : h).trim();
		if (!t) throw Error("Enter a preset name before saving.");
		let n = e || ne.current === "account" && u.find((e) => e.id === p) || u.find((e) => e.name?.trim().toLocaleLowerCase() === t.toLocaleLowerCase());
		if (n && !window.confirm(`Overwrite preset "${n.name}" on this SillyTavern account with the characters in this draft?`)) return;
		let r = await E.save({
			id: n?.id,
			name: t,
			data: ie,
			expectedPreset: n || null
		});
		te.current && (d(r.presets), m(r.preset.id), g(r.preset.name), ne.current = "account", S({
			kind: "success",
			text: `Preset "${r.preset.name}" saved on this server. The active chat has not been changed.`
		}));
	}), de = (e, t) => oe(async () => {
		if (!window.confirm(`Load "${e.name}" into this editor? This replaces the draft. Apply to Chat when you are ready.`)) return;
		let n;
		if (t || uo(e)) {
			let t = window.RPGBridge?.extensionFolderPath || "scripts/extensions/third-party/rpg-tracker-for-sillytavern", r = e.file || `${e.id}.json`;
			if (!/^[^/\\]+\.json$/i.test(r) || r.includes("..")) throw Error("This packaged preset has an invalid filename.");
			let i = await fetch(`/${t}/presets/${encodeURIComponent(r)}`);
			if (!i.ok) throw Error(`Could not load packaged preset "${e.name}".`);
			n = {
				preset: e,
				data: lo(await i.json())
			}, ne.current = "packaged";
		} else n = await E.load(e.id), d(n.presets), ne.current = "account";
		m(n.preset.id), g(n.preset.name), a(n.data), s(!1), S({
			kind: "info",
			text: `Loaded "${n.preset.name}" into the draft. Apply to Chat to use it.`
		});
	}), fe = (e) => oe(async () => {
		window.confirm(`Delete preset "${e.name}" from this SillyTavern account? Your current draft and chat are kept.`) && (d(await E.remove(e.id, u.find((t) => t.id === e.id))), p === e.id && (m(""), ne.current = "account"), S({
			kind: "success",
			text: `Preset "${e.name}" deleted from the server.`
		}));
	}), pe = () => {
		window.confirm("Reset the draft character list? Apply to Chat to replace the current characters, including their locks.") && (a(f()), m(""), g("New Preset"), ne.current = "account", S({
			kind: "info",
			text: "Draft reset. The current chat is unchanged until you apply."
		}));
	}, O = (e) => {
		let t = e.target.files?.[0];
		e.target.value = "", t && oe(async () => {
			let e;
			try {
				e = JSON.parse(await t.text());
			} catch {
				throw Error("This file is not valid JSON.");
			}
			let n = lo(e), r = t.name.replace(/\.[^/.]+$/, "").trim() || "Imported Preset", i = u.find((e) => e.name?.trim().toLocaleLowerCase() === r.toLocaleLowerCase());
			if (i && !window.confirm(`Importing this file will overwrite preset "${i.name}" on the server. Continue?`)) return;
			let o = await E.save({
				id: i?.id,
				name: r,
				data: n,
				expectedPreset: i || null
			});
			d(o.presets), a(n), m(o.preset.id), g(o.preset.name), ne.current = "account", S({
				kind: "success",
				text: `Imported "${o.preset.name}" and saved it on the server. Apply to Chat to use it here.`
			});
		});
	}, me = () => {
		let e = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), t = URL.createObjectURL(e), n = document.createElement("a");
		n.href = t, n.download = `${h.trim().replace(/[/\\?%*:|"<>. ]/g, "_") || "rpg_preset"}.json`, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}, ge = () => {
		try {
			lo(ie), n({
				...t,
				currentPresetId: p,
				currentPresetName: h,
				characters: So(ie)
			}), e();
		} catch (e) {
			S({
				kind: "error",
				text: e.message
			});
		}
	}, _e = [...c.map((e) => ({
		preset: e,
		packaged: !0
	})), ...u.filter((e) => e?.id && e?.name).map((e) => ({
		preset: e,
		packaged: !1
	}))];
	return _ ? /* @__PURE__ */ (0, V.jsx)(ao, {
		charId: _,
		characters: i,
		onUpdateCharacters: a,
		onClose: () => v(null)
	}) : /* @__PURE__ */ (0, V.jsx)("div", {
		className: "rpg-modal-overlay",
		children: /* @__PURE__ */ (0, V.jsxs)("div", {
			className: "rpg-modal-container rpg-editor-modal",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Character List",
			onClick: (e) => e.stopPropagation(),
			"aria-busy": y,
			children: [
				/* @__PURE__ */ (0, V.jsxs)("header", {
					className: "rpg-modal-header",
					children: [/* @__PURE__ */ (0, V.jsx)("h4", { children: "Character List" }), /* @__PURE__ */ (0, V.jsx)("button", {
						type: "button",
						className: "rpg-modal-close-btn",
						"aria-label": "Cancel character list changes",
						disabled: y,
						onClick: e,
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, V.jsxs)("div", {
					className: pi.presetBar,
					children: [
						/* @__PURE__ */ (0, V.jsxs)("label", {
							className: pi.presetInputContainer,
							children: [/* @__PURE__ */ (0, V.jsx)("span", {
								className: pi.fieldLabel,
								children: "Preset name"
							}), /* @__PURE__ */ (0, V.jsx)("input", {
								type: "text",
								className: pi.presetNameInput,
								value: h,
								disabled: y,
								onChange: (e) => g(e.target.value),
								placeholder: "Name this preset"
							})]
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn",
							disabled: y || !C,
							onClick: () => ue(),
							children: "Save Preset"
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn",
							disabled: y,
							"aria-expanded": o,
							onClick: () => s((e) => !e),
							children: "Server presets"
						})
					]
				}),
				/* @__PURE__ */ (0, V.jsxs)("div", {
					className: `${pi.notice} ${x.kind === "error" ? pi.noticeError : ""}`,
					role: x.kind === "error" ? "alert" : "status",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, V.jsxs)("span", { children: [y ? "Working… " : "", x.text] }), /* @__PURE__ */ (0, V.jsx)("button", {
						type: "button",
						disabled: y,
						className: pi.refreshButton,
						onClick: se,
						children: "Refresh presets"
					})]
				}),
				o && /* @__PURE__ */ (0, V.jsx)("div", {
					className: pi.presetDropdown,
					"aria-label": "Saved presets",
					children: _e.length === 0 ? /* @__PURE__ */ (0, V.jsx)("div", {
						className: pi.presetDropdownEmpty,
						children: "No presets saved yet."
					}) : _e.map(({ preset: e, packaged: t }) => /* @__PURE__ */ (0, V.jsxs)("div", {
						className: pi.presetDropdownItem,
						children: [
							/* @__PURE__ */ (0, V.jsxs)("button", {
								type: "button",
								className: pi.presetDropdownItemLoadArea,
								disabled: y,
								title: `Load preset ${e.name} into the draft`,
								onClick: () => de(e, t),
								children: [/* @__PURE__ */ (0, V.jsx)("span", {
									className: pi.presetItemName,
									children: e.name
								}), /* @__PURE__ */ (0, V.jsx)("span", {
									className: pi.charIdBadge,
									children: po(e, re)
								})]
							}),
							!t && Array.isArray(e.data) && /* @__PURE__ */ (0, V.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								disabled: y || !C,
								"aria-label": `Overwrite preset ${e.name}`,
								onClick: () => ue(e),
								children: "Overwrite"
							}),
							!t && !uo(e) && /* @__PURE__ */ (0, V.jsx)("button", {
								type: "button",
								className: "rpg-btn-del-text",
								disabled: y,
								title: `Delete preset ${e.name}`,
								"aria-label": `Delete preset ${e.name}`,
								onClick: () => fe(e),
								children: "×"
							})
						]
					}, `${t ? "packaged" : "account"}:${e.id}`))
				}),
				/* @__PURE__ */ (0, V.jsxs)("div", {
					className: "rpg-modal-body",
					children: [
						/* @__PURE__ */ (0, V.jsx)("p", {
							className: pi.listHint,
							children: "Drag a handle to reorder. Changes apply to this chat when you choose Apply to Chat."
						}),
						/* @__PURE__ */ (0, V.jsx)(wi, {
							items: ie,
							getId: (e) => e.id,
							getLabel: (e) => e.name,
							onReorder: a,
							label: "Characters",
							disabled: y,
							children: (e, { itemProps: t, dragHandle: n }) => /* @__PURE__ */ (0, V.jsxs)("div", {
								...t,
								className: pi.charItem,
								children: [
									n,
									/* @__PURE__ */ (0, V.jsx)("input", {
										type: "text",
										className: pi.nameInput,
										value: e.name,
										disabled: y,
										"aria-label": `Character name: ${e.name}`,
										onChange: (t) => ce(e.id, t.target.value)
									}),
									/* @__PURE__ */ (0, V.jsxs)("div", {
										className: pi.actions,
										children: [/* @__PURE__ */ (0, V.jsx)("button", {
											type: "button",
											className: "rpg-btn-icon",
											disabled: y,
											title: "Edit Character",
											"aria-label": `Edit ${e.name}`,
											onClick: () => v(e.id),
											children: /* @__PURE__ */ (0, V.jsx)(Ne, {})
										}), /* @__PURE__ */ (0, V.jsx)("button", {
											type: "button",
											className: "rpg-btn-del",
											disabled: y,
											title: "Delete Character",
											"aria-label": `Delete ${e.name}`,
											onClick: () => D(e.id),
											children: "×"
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							type: "button",
							className: "rpg-btn-dashed",
							disabled: y,
							onClick: le,
							children: "+ Add Character"
						})
					]
				}),
				/* @__PURE__ */ (0, V.jsxs)("footer", {
					className: "rpg-modal-footer",
					children: [
						/* @__PURE__ */ (0, V.jsx)("div", {
							className: "rpg-modal-footer-left",
							children: /* @__PURE__ */ (0, V.jsx)("button", {
								type: "button",
								className: "rpg-modal-btn reset",
								disabled: y,
								onClick: pe,
								children: "Reset"
							})
						}),
						/* @__PURE__ */ (0, V.jsx)("input", {
							ref: T,
							type: "file",
							accept: ".json,application/json",
							style: { display: "none" },
							onChange: O
						}),
						/* @__PURE__ */ (0, V.jsxs)("div", {
							className: "rpg-modal-footer-right",
							children: [
								/* @__PURE__ */ (0, V.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn",
									disabled: y,
									onClick: me,
									children: "Export"
								}),
								/* @__PURE__ */ (0, V.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn",
									disabled: y || !C,
									onClick: () => T.current?.click(),
									children: "Import"
								}),
								/* @__PURE__ */ (0, V.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn",
									disabled: y,
									onClick: e,
									children: "Cancel"
								}),
								/* @__PURE__ */ (0, V.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn save",
									disabled: y,
									onClick: ge,
									children: "Apply to Chat"
								})
							]
						})
					]
				})
			]
		})
	});
}
var xo, V, So, Co = T((() => {
	xo = /* @__PURE__ */ b(E()), xe(), mi(), e(), Ge(), ki(), so(), yo(), V = O(), So = (e) => JSON.parse(JSON.stringify(e));
}));
//#endregion
//#region src/tracker/StatusSection.jsx
async function wo() {
	if (window.Cropper) return !0;
	let e = window.location.origin, t = [
		{
			js: `${e}/libs/cropperjs/cropper.min.js`,
			css: `${e}/libs/cropperjs/cropper.min.css`
		},
		{
			js: `${e}/libs/cropper/cropper.min.js`,
			css: `${e}/libs/cropper/cropper.min.css`
		},
		{
			js: "./libs/cropperjs/cropper.min.js",
			css: "./libs/cropperjs/cropper.min.css"
		},
		{
			js: "./libs/cropper/cropper.min.js",
			css: "./libs/cropper/cropper.min.css"
		}
	];
	for (let e of t) try {
		if (!document.querySelector("link[href*=\"cropper\"]")) {
			let t = document.createElement("link");
			t.rel = "stylesheet", t.href = e.css, document.head.appendChild(t);
		}
		if (await new Promise((t, n) => {
			let r = document.createElement("script");
			r.src = e.js, r.onload = t, r.onerror = n, document.head.appendChild(r);
		}), window.Cropper) return !0;
	} catch {}
	return !1;
}
function To({ onOpenEditor: e }) {
	let { trackerData: t, updateTrackerData: n, settings: r, updateSettings: i, patchCharacterField: a, uiState: o, updateUiState: s } = he(), c = (0, Eo.useRef)(null), l = (0, Eo.useRef)(null), u = (0, Eo.useRef)(null), d = (0, Eo.useRef)(null), [p, m] = (0, Eo.useState)(!1), [h, g] = (0, Eo.useState)(!!window.Cropper), [_, v] = (0, Eo.useState)({
		isOpen: !1,
		imageSrc: "",
		charId: null
	}), y = t.characters && t.characters.length > 0 ? t.characters : f(), b = o.collapsedChars || {}, x = o.activeInlineTabs || {};
	(0, Eo.useEffect)(() => {
		_.isOpen && (window.Cropper ? g(!0) : wo().then((e) => {
			g(e);
		}));
	}, [_.isOpen]), (0, Eo.useEffect)(() => () => {
		u.current &&= (u.current.destroy(), null);
	}, [_.isOpen]), (0, Eo.useEffect)(() => {
		if (_.isOpen && h) {
			let e = setTimeout(() => {
				S();
			}, 100);
			return () => clearTimeout(e);
		}
	}, [_.isOpen, h]);
	let S = () => {
		l.current && window.Cropper && h && (u.current && u.current.destroy(), u.current = new window.Cropper(l.current, {
			aspectRatio: 1,
			viewMode: 1,
			autoCropArea: 1,
			responsive: !0,
			restore: !1,
			checkCrossOrigin: !1
		}));
	}, C = (e) => {
		n && n({
			...t,
			characters: e
		});
	}, w = (e, t, n) => {
		let r = y.find((t) => t.id === e);
		if (!r) return;
		let i = (r.statusSchema || []).find((e) => e.id === t), o = n;
		if (i && i.type !== "text") {
			let e = i.min !== void 0 && i.min !== null ? i.min : 0, t = i.max || 100;
			o = Math.min(t, Math.max(e, n));
		}
		a(e, ["status", t], o);
	}, T = (e) => {
		let t = b[e] !== !1;
		s({ collapsedChars: {
			...b,
			[e]: !t
		} });
	}, ee = (e, t) => {
		let n = x[e] || {
			profile: !1,
			relations: !1,
			inventory: !1,
			quests: !1
		};
		s({ activeInlineTabs: {
			...x,
			[e]: {
				...n,
				[t]: !n[t]
			}
		} });
	}, te = (e, t) => {
		let n = y.find((t) => t.id === e);
		if (n && n.syncedCardType !== "Persona") {
			if (n.syncedCardType === "Card" && n.syncedCardAvatar) {
				let t = Jn(n.syncedCardAvatar, "Card");
				t && v({
					isOpen: !0,
					imageSrc: t,
					charId: e
				});
				return;
			}
			d.current = e, c.current && c.current.click();
		}
	}, ne = (e) => {
		let t = e.target.files?.[0], n = d.current;
		if (!t || !n) return;
		let r = new FileReader();
		r.onload = (e) => {
			v({
				isOpen: !0,
				imageSrc: e.target.result,
				charId: n
			});
		}, r.readAsDataURL(t), e.target.value = "", d.current = null;
	}, re = () => {
		S();
	}, E = () => {
		if (u.current && window.Cropper) {
			let e = u.current.getCroppedCanvas({
				width: 128,
				height: 128,
				imageSmoothingEnabled: !0,
				imageSmoothingQuality: "high"
			});
			if (e) {
				let t = e.toDataURL("image/webp", .85);
				i({ croppedAvatars: {
					...r.croppedAvatars || {},
					[_.charId]: t
				} }), a(_.charId, ["avatarUrl"], t);
			}
		} else {
			let e = l.current;
			if (e) {
				let t = document.createElement("canvas");
				t.width = 128, t.height = 128;
				let n = t.getContext("2d");
				if (n) {
					let o = Math.min(e.naturalWidth, e.naturalHeight), s = (e.naturalWidth - o) / 2, c = (e.naturalHeight - o) / 2;
					n.drawImage(e, s, c, o, o, 0, 0, 128, 128);
					let l = t.toDataURL("image/webp", .85);
					i({ croppedAvatars: {
						...r.croppedAvatars || {},
						[_.charId]: l
					} }), a(_.charId, ["avatarUrl"], l);
				}
			}
		}
		v({
			isOpen: !1,
			imageSrc: "",
			charId: null
		});
	}, ie = () => {
		let e = _.charId, t = y.find((t) => t.id === e);
		if (!t) return;
		let n = { ...r.croppedAvatars || {} };
		delete n[e], i({ croppedAvatars: n });
		let o = window.SillyTavern?.getContext?.(), s = null;
		t.syncedCardType === "Persona" ? s = Jn(t.syncedCardAvatar || o?.user_avatar || window.user_avatar, "Persona") : t.syncedCardType === "Card" && t.syncedCardAvatar && (s = Jn(t.syncedCardAvatar, "Card")), a(e, ["avatarUrl"], s), alert(s ? "Profile photo has been reset to the original card image." : "Profile photo reset to default icon."), v({
			isOpen: !1,
			imageSrc: "",
			charId: null
		});
	}, ae = y.find((e) => e.id === _.charId);
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: A.container,
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: A.topActionBar,
				children: [/* @__PURE__ */ (0, H.jsx)("button", {
					type: "button",
					className: "rpg-btn",
					style: { flex: 1 },
					onClick: () => {
						let e = JSON.parse(JSON.stringify(f()[0]));
						e.id = `char_${Date.now()}`, e.name = "New Character", e.activePlayer = !1, e.activeInjection = !0, C(y.length === 1 && y[0].id === "char_user" && y[0].name === "New" ? [e] : [...y, e]);
					},
					children: "+ Add Character"
				}), /* @__PURE__ */ (0, H.jsx)("button", {
					type: "button",
					className: "rpg-btn",
					style: { flex: 1 },
					onClick: () => m(!0),
					children: "Character List"
				})]
			}),
			/* @__PURE__ */ (0, H.jsx)("input", {
				type: "file",
				ref: c,
				accept: "image/*",
				style: { display: "none" },
				onChange: ne
			}),
			y.map((t) => {
				let n = (t.statusSchema || []).filter((e) => e.type !== "relation_schema"), i = t.status || {}, o = n.filter((e) => ["stacking", "consumable"].includes(e.type)), s = n.filter((e) => e.type === "integer"), c = n.filter((e) => e.type === "text"), l = b[t.id] !== !1, u = x[t.id] || {}, d = t.activePlayer === !0, f = t.activeInjection !== !1, p = Object.values(u).some((e) => e === !0), m = t.name, h = t.avatarUrl, g = r.croppedAvatars?.[t.id];
				g && (h = g);
				let _ = h && h.startsWith("data:"), v = window.SillyTavern?.getContext?.();
				if (v) if (t.syncedCardType === "Card" && t.syncedCardAvatar) {
					let e = v.characters?.find((e) => e.avatar === t.syncedCardAvatar);
					e ? (m = e.name, _ || (h = Jn(e.avatar, "Card"))) : _ || (h = null);
				} else t.syncedCardType === "Persona" ? (m = v.name1 || window.name1 || t.name, _ || (h = Jn(v.user_avatar || window.user_avatar, "Persona"))) : _ || (h = null);
				else !_ && !t.syncedCardType && (h = null);
				let S = h && typeof h == "string" && h.trim() !== "" && h !== "null" && h !== "undefined", C = t.syncedCardType === "Persona";
				return /* @__PURE__ */ (0, H.jsxs)("div", {
					className: A.charBlock,
					children: [/* @__PURE__ */ (0, H.jsxs)("header", {
						className: A.blockHeader,
						children: [/* @__PURE__ */ (0, H.jsxs)("div", {
							className: A.headerLeft,
							onClick: () => T(t.id),
							children: [/* @__PURE__ */ (0, H.jsx)(Qn, { isExpanded: !l }), /* @__PURE__ */ (0, H.jsx)("span", {
								className: A.charName,
								children: m
							})]
						}), /* @__PURE__ */ (0, H.jsxs)("div", {
							className: A.headerSwitches,
							children: [
								/* @__PURE__ */ (0, H.jsx)(Xn, {
									label: "Player",
									checked: d,
									onChange: () => a(t.id, ["activePlayer"], !d),
									title: "Enable Inventory and Quests Tab"
								}),
								/* @__PURE__ */ (0, H.jsx)(Xn, {
									label: "Inject",
									checked: f,
									onChange: () => a(t.id, ["activeInjection"], !f),
									title: "Inject status into AI context"
								}),
								/* @__PURE__ */ (0, H.jsx)("button", {
									type: "button",
									className: A.settingsGearBtn,
									title: "Edit Character Spec & Schema",
									onClick: (n) => {
										n.stopPropagation(), e && e(t.id);
									},
									children: /* @__PURE__ */ (0, H.jsx)(Ne, {})
								})
							]
						})]
					}), !l && /* @__PURE__ */ (0, H.jsxs)("div", {
						className: A.dashboardContainer,
						children: [
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: A.uniformControlGrid,
								children: [
									/* @__PURE__ */ (0, H.jsx)("button", {
										type: "button",
										className: `rpg-btn-icon ${u.profile ? "active" : ""}`,
										onClick: () => ee(t.id, "profile"),
										title: "Profile",
										children: /* @__PURE__ */ (0, H.jsx)(Fe, {})
									}),
									/* @__PURE__ */ (0, H.jsx)("button", {
										type: "button",
										className: `rpg-btn-icon ${u.relations ? "active" : ""}`,
										onClick: () => ee(t.id, "relations"),
										title: "Relations",
										children: /* @__PURE__ */ (0, H.jsx)(Ie, {})
									}),
									d && /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("button", {
										type: "button",
										className: `rpg-btn-icon ${u.inventory ? "active" : ""}`,
										onClick: () => ee(t.id, "inventory"),
										title: "Inventory",
										children: /* @__PURE__ */ (0, H.jsx)(Le, {})
									}), /* @__PURE__ */ (0, H.jsx)("button", {
										type: "button",
										className: `rpg-btn-icon ${u.quests ? "active" : ""}`,
										onClick: () => ee(t.id, "quests"),
										title: "Quest",
										children: /* @__PURE__ */ (0, H.jsx)(Re, {})
									})] }),
									/* @__PURE__ */ (0, H.jsx)("div", {
										className: `${A.avatarContainer} ${C ? A.readOnlyAvatar : ""}`,
										onClick: () => te(t.id, h),
										title: C ? "" : "Change Photo / Crop",
										children: S ? /* @__PURE__ */ (0, H.jsx)("img", {
											src: h,
											alt: m,
											className: A.avatarImg,
											onError: (e) => {
												e.target.style.display = "none";
											}
										}) : /* @__PURE__ */ (0, H.jsx)("div", {
											className: A.avatarFallback,
											children: /* @__PURE__ */ (0, H.jsx)(Do, {})
										})
									})
								]
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: `${A.statusComponentContainer} ${p ? A.tabActive : ""}`,
								children: [/* @__PURE__ */ (0, H.jsx)(nr, {
									char: t,
									characters: y,
									activeTabs: u,
									onOpenEditor: (n) => e && e(t.id, n)
								}), d && /* @__PURE__ */ (0, H.jsx)(Jr, {
									char: t,
									activeTabs: u,
									onOpenEditor: (n) => e && e(t.id, n)
								})]
							}),
							o.length > 0 && /* @__PURE__ */ (0, H.jsx)("div", {
								className: A.gaugeGrid,
								children: o.map((e) => {
									let n = i[e.id], r = n === void 0 ? e.max || 100 : n, o = e.min !== void 0 && e.min !== null ? e.min : 0, s = (e.max || 100) - o || 1, c = Math.min(100, Math.max(0, (Number(r) - o) / s * 100)), l = e.type === "consumable", u = l && c <= 25;
									return /* @__PURE__ */ (0, H.jsxs)("div", {
										className: A.gaugeCard,
										children: [/* @__PURE__ */ (0, H.jsxs)("div", {
											className: A.gaugeLabelRow,
											children: [/* @__PURE__ */ (0, H.jsxs)("div", {
												className: A.gaugeLabelContainer,
												children: [/* @__PURE__ */ (0, H.jsx)(Me, {
													isLocked: e.isLocked,
													onClick: () => {
														let n = (t.statusSchema || []).map((t) => t.id === e.id ? {
															...t,
															isLocked: !t.isLocked
														} : t);
														a(t.id, ["statusSchema"], n);
													},
													className: `${A.lockIcon} ${e.isLocked ? A.lockIconActive : ""}`
												}), /* @__PURE__ */ (0, H.jsx)("span", {
													className: `${A.gaugeName} ${u ? A.dangerText : ""}`,
													children: e.name || "Unnamed"
												})]
											}), /* @__PURE__ */ (0, H.jsxs)("div", {
												className: A.gaugeValues,
												children: [/* @__PURE__ */ (0, H.jsx)("input", {
													type: "number",
													className: A.smallNumberInput,
													value: r,
													onChange: (n) => w(t.id, e.id, Number(n.target.value))
												}), /* @__PURE__ */ (0, H.jsxs)("span", {
													className: `${A.gaugeMax} ${A.gaugeMaxText}`,
													children: ["/", e.max || 100]
												})]
											})]
										}), /* @__PURE__ */ (0, H.jsx)("div", {
											className: `${A.gaugeTrack} ${u ? A.dangerTrack : ""}`,
											children: /* @__PURE__ */ (0, H.jsx)("div", {
												className: `${A.gaugeFill} ${u ? A.dangerFlash : ""}`,
												style: {
													width: `${c}%`,
													backgroundColor: e.color || (l ? "#e74c3c" : "#3498db")
												}
											})
										})]
									}, e.id);
								})
							}),
							s.length > 0 && /* @__PURE__ */ (0, H.jsx)("div", {
								className: A.integerRowGrid,
								children: s.map((e) => {
									let n = i[e.id], r = n === void 0 ? 0 : n;
									return /* @__PURE__ */ (0, H.jsxs)("div", {
										className: A.integerBlockCard,
										children: [/* @__PURE__ */ (0, H.jsxs)("div", {
											className: A.integerFieldLeft,
											children: [/* @__PURE__ */ (0, H.jsx)(Me, {
												isLocked: e.isLocked,
												onClick: () => {
													let n = (t.statusSchema || []).map((t) => t.id === e.id ? {
														...t,
														isLocked: !t.isLocked
													} : t);
													a(t.id, ["statusSchema"], n);
												},
												className: `${A.lockIcon} ${e.isLocked ? A.lockIconActive : ""}`
											}), /* @__PURE__ */ (0, H.jsx)("span", {
												className: A.integerFieldName,
												title: e.name,
												children: e.name || "Unnamed"
											})]
										}), /* @__PURE__ */ (0, H.jsxs)("div", {
											className: A.integerFieldControlGroup,
											children: [
												/* @__PURE__ */ (0, H.jsx)("button", {
													type: "button",
													onClick: (n) => {
														n.stopPropagation(), w(t.id, e.id, Number(r) - 1);
													},
													className: A.integerRowBtn,
													children: "-"
												}),
												/* @__PURE__ */ (0, H.jsx)("input", {
													type: "number",
													className: A.smallNumberInput,
													value: r,
													onChange: (n) => w(t.id, e.id, Number(n.target.value))
												}),
												/* @__PURE__ */ (0, H.jsx)("button", {
													type: "button",
													onClick: (n) => {
														n.stopPropagation(), w(t.id, e.id, Number(r) + 1);
													},
													className: A.integerRowBtn,
													children: "+"
												})
											]
										})]
									}, e.id);
								})
							}),
							c.length > 0 && /* @__PURE__ */ (0, H.jsx)("div", {
								className: A.textStack,
								children: c.map((e) => {
									let n = i[e.id], r = n === void 0 ? "" : n;
									return /* @__PURE__ */ (0, H.jsxs)("div", {
										className: A.textBlockCard,
										children: [
											/* @__PURE__ */ (0, H.jsx)(Me, {
												isLocked: e.isLocked,
												onClick: () => {
													let n = (t.statusSchema || []).map((t) => t.id === e.id ? {
														...t,
														isLocked: !t.isLocked
													} : t);
													a(t.id, ["statusSchema"], n);
												},
												className: `${A.lockIcon} ${e.isLocked ? A.lockIconActive : ""}`
											}),
											/* @__PURE__ */ (0, H.jsx)("label", {
												className: A.textBlockLabel,
												children: e.name || "Unnamed"
											}),
											/* @__PURE__ */ (0, H.jsx)("div", {
												className: A.textBlockInputWrapper,
												children: /* @__PURE__ */ (0, H.jsx)(Yn, {
													className: A.textBlockInput,
													value: r,
													onChange: (n) => w(t.id, e.id, n),
													placeholder: `Enter ${e.name || "details"}...`
												})
											})
										]
									}, e.id);
								})
							})
						]
					})]
				}, t.id);
			}),
			_.isOpen && /* @__PURE__ */ (0, H.jsx)("div", {
				className: "rpg-modal-overlay high-priority",
				children: /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "rpg-modal-container",
					style: {
						width: "500px",
						height: "auto",
						maxHeight: "90vh"
					},
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, H.jsxs)("header", {
							className: "rpg-modal-header",
							children: [/* @__PURE__ */ (0, H.jsx)("h4", { children: "Set the crop position of the avatar image" }), /* @__PURE__ */ (0, H.jsx)("button", {
								type: "button",
								className: "rpg-modal-close-btn",
								onClick: () => v({
									isOpen: !1,
									imageSrc: "",
									charId: null
								}),
								children: "×"
							})]
						}),
						/* @__PURE__ */ (0, H.jsx)("div", {
							className: "rpg-modal-body",
							style: {
								background: "#0c0d12",
								padding: "16px"
							},
							children: /* @__PURE__ */ (0, H.jsx)("div", {
								className: A.cropperCanvasWrapper,
								children: /* @__PURE__ */ (0, H.jsx)("img", {
									ref: l,
									src: _.imageSrc,
									onLoad: re,
									alt: "Source",
									style: {
										maxWidth: "100%",
										maxHeight: "420px",
										display: "block"
									}
								})
							})
						}),
						/* @__PURE__ */ (0, H.jsxs)("footer", {
							className: "rpg-modal-footer",
							children: [/* @__PURE__ */ (0, H.jsx)("div", {
								className: "rpg-modal-footer-left",
								children: (ae?.syncedCardAvatar || ae?.id === "char_user" || ae?.activePlayer) && /* @__PURE__ */ (0, H.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn reset",
									onClick: ie,
									children: "Reset to Original Card"
								})
							}), /* @__PURE__ */ (0, H.jsxs)("div", {
								className: "rpg-modal-footer-right",
								children: [/* @__PURE__ */ (0, H.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn",
									onClick: () => v({
										isOpen: !1,
										imageSrc: "",
										charId: null
									}),
									children: "Cancel"
								}), /* @__PURE__ */ (0, H.jsx)("button", {
									type: "button",
									className: "rpg-modal-btn save",
									onClick: E,
									children: "Save Crop"
								})]
							})]
						})
					]
				})
			}),
			p && /* @__PURE__ */ (0, H.jsx)(bo, {
				onClose: () => m(!1),
				onOpenStatusEditor: (t) => {
					m(!1), e && e(t);
				}
			})
		]
	});
}
var Eo, H, Do, Oo = T((() => {
	Eo = /* @__PURE__ */ b(E()), xe(), pn(), rr(), Yr(), Co(), e(), Ge(), tr(), H = O(), Do = () => /* @__PURE__ */ (0, H.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: "14",
		height: "14",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		style: { opacity: .6 },
		children: [/* @__PURE__ */ (0, H.jsx)("path", { d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" }), /* @__PURE__ */ (0, H.jsx)("circle", {
			cx: "12",
			cy: "13",
			r: "4"
		})]
	});
})), ko, Ao, jo, Mo, No, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo, Wo, Go, Ko, qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts, U, ns = T((() => {
	ko = "_section_z1t8w_3", Ao = "_sectionStack_z1t8w_17", jo = "_label_z1t8w_29", Mo = "_textarea_z1t8w_41", No = "_promptCard_z1t8w_77", Po = "_promptCardHeader_z1t8w_91", Fo = "_accordionHeader_z1t8w_105", Io = "_buttonGroup_z1t8w_121", Lo = "_textareaStack_z1t8w_131", Ro = "_slotNotice_z1t8w_145", zo = "_defGroup_z1t8w_161", Bo = "_defGroupTitle_z1t8w_181", Vo = "_defInput_z1t8w_197", Ho = "_switchesContainer_z1t8w_233", Uo = "_switchCardRow_z1t8w_247", Wo = "_switchTitle_z1t8w_267", Go = "_relationsConfigCard_z1t8w_277", Ko = "_inlineFormRow_z1t8w_297", qo = "_formSubLabel_z1t8w_309", Jo = "_worldStateGroupCard_z1t8w_323", Yo = "_groupCardHeader_z1t8w_343", Xo = "_worldStateSubRow_z1t8w_357", Zo = "_definitionGuideRow_z1t8w_369", Qo = "_suggestButton_z1t8w_401", $o = "_bulkSuggestions_z1t8w_423", es = "_modelPicker_z1t8w_437", ts = "_suggestionFeedback_z1t8w_517", U = {
		section: ko,
		sectionStack: Ao,
		label: jo,
		textarea: Mo,
		promptCard: No,
		promptCardHeader: Po,
		accordionHeader: Fo,
		buttonGroup: Io,
		textareaStack: Lo,
		slotNotice: Ro,
		defGroup: zo,
		defGroupTitle: Bo,
		defInput: Vo,
		switchesContainer: Ho,
		switchCardRow: Uo,
		switchTitle: Wo,
		relationsConfigCard: Go,
		inlineFormRow: Ko,
		formSubLabel: qo,
		worldStateGroupCard: Jo,
		groupCardHeader: Yo,
		worldStateSubRow: Xo,
		definitionGuideRow: Zo,
		suggestButton: Qo,
		bulkSuggestions: $o,
		modelPicker: es,
		suggestionFeedback: ts
	};
}));
//#endregion
//#region src/core/FieldDefinitionPresets.js
function rs(e) {
	if (!us(e)) throw Error("Field definitions must be a guideline dictionary.");
	for (let [t, n] of Object.entries(e)) if (!ds(t) || typeof n != "string") throw Error("Field definitions may contain only status, profile, or relationship guideline text.");
	return ss(e);
}
function is(e) {
	if (!Array.isArray(e)) throw Error("The server field definition library is invalid.");
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (!us(r) || typeof r.id != "string" || !r.id.trim() || typeof r.name != "string" || !r.name.trim() || r.type !== "account" || r.storageVersion !== 1 || typeof r.updatedAt != "string" || Object.keys(r).some((e) => !fs.has(e))) throw Error("The server field definition library is invalid or uses an unsupported version. Refresh before saving.");
		if (rs(r.definitions), t.has(r.id) || n.has(ls(r.name))) throw Error("The server field definition library contains duplicate presets. Existing data has not been replaced.");
		t.add(r.id), n.add(ls(r.name));
	}
	return ss(e);
}
function as(e, t, n) {
	let r = rs(e), i = rs(t), a = new Set(n.filter((e) => typeof e == "string" && ds(e))), o = 0, s = 0, c = 0, l = 0;
	for (let [e, t] of Object.entries(r)) {
		if (!a.has(e)) {
			l++;
			continue;
		}
		o++, i[e] !== t && (s++, i[e]?.trim() && c++), i[e] = t;
	}
	return {
		definitions: i,
		matchedCount: o,
		changedCount: s,
		overwriteCount: c,
		skippedCount: l
	};
}
function os({ bridge: e, idFactory: t = () => `definitions_${globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`}`, now: n = () => (/* @__PURE__ */ new Date()).toISOString() }) {
	let r = () => {
		let t = typeof e == "function" ? e() : e;
		if (typeof t?.readFieldDefinitionPresets != "function" || typeof t?.persistFieldDefinitionPresets != "function") throw Error("Field definition storage is not connected to SillyTavern. Reload the page and try again.");
		return t;
	}, i = async () => is(await r().readFieldDefinitionPresets()), a = async (e, t) => {
		let n = is(await r().persistFieldDefinitionPresets(ss(e), ss(t)));
		if (!cs(n, e)) throw Error("The server did not confirm the field definition presets. Refresh the library before retrying.");
		return n;
	};
	async function o() {
		return { presets: await i() };
	}
	async function s({ id: e, name: r, definitions: o, expectedPreset: s = null }) {
		if (typeof r != "string" || !r.trim()) throw Error("Enter a preset name before saving.");
		let c = rs(o);
		if (!Object.values(c).some((e) => e.trim())) throw Error("Add at least one field guideline before saving a preset.");
		let l = await i(), u = l.find((t) => t.id === e);
		if (u && (!s || !cs(u, s))) throw Error("This preset changed on another device. Refresh the library and review it before overwriting.");
		if (!u && (s || e)) throw Error("This preset was removed on another device. Refresh the library before saving a new copy.");
		if (l.some((e) => ls(e.name) === ls(r) && e.id !== u?.id)) throw Error("A preset with this name already exists. Select it to overwrite it, or use another name.");
		let d = {
			id: u?.id || t(),
			name: r.trim(),
			type: "account",
			storageVersion: 1,
			updatedAt: n(),
			definitions: c
		};
		if (!u && l.some((e) => e.id === d.id)) throw Error("Could not allocate a unique preset ID. Please try again.");
		let f = u ? l.map((e) => e.id === d.id ? d : e) : [...l, d];
		return is(f), {
			preset: ss(d),
			presets: await a(f, l)
		};
	}
	async function c(e) {
		let t = await i(), n = t.find((t) => t.id === e);
		if (!n) throw Error("This preset no longer exists on the server. Refresh the library.");
		return {
			preset: ss(n),
			definitions: ss(n.definitions),
			presets: t
		};
	}
	async function l(e, t) {
		let n = await i(), r = n.find((t) => t.id === e);
		if (!r || !cs(r, t)) throw Error("This preset changed on another device. Refresh the library before deleting it.");
		return a(n.filter((t) => t.id !== e), n);
	}
	return {
		refresh: o,
		save: s,
		load: c,
		remove: l
	};
}
var ss, cs, ls, us, ds, fs, ps = T((() => {
	ss = (e) => JSON.parse(JSON.stringify(e)), cs = (e, t) => JSON.stringify(e) === JSON.stringify(t), ls = (e) => e.trim().toLocaleLowerCase(), us = (e) => typeof e == "object" && !!e && !Array.isArray(e), ds = (e) => /^(status|profile|relation)_[\s\S]+$/.test(e) && e.slice(e.indexOf("_") + 1).trim().length > 0, fs = new Set([
		"id",
		"name",
		"type",
		"storageVersion",
		"updatedAt",
		"definitions"
	]);
})), ms, hs, gs, _s, vs, ys, bs, xs, Ss, Cs, ws = T((() => {
	ms = "_panel_g7009_1", hs = "_title_g7009_12", gs = "_hint_g7009_17", _s = "_notice_g7009_18", vs = "_fields_g7009_34", ys = "_field_g7009_34", bs = "_renameOption_g7009_49", xs = "_actions_g7009_78", Ss = "_deleteButton_g7009_88", Cs = {
		panel: ms,
		title: hs,
		hint: gs,
		notice: _s,
		fields: vs,
		field: ys,
		renameOption: bs,
		actions: xs,
		deleteButton: Ss
	};
}));
//#endregion
//#region src/editor/DefinitionPresetControls.jsx
function Ts({ availableKeys: e, captureDraft: t, isDraftCurrent: n, onApply: r, suggestionBusy: i }) {
	let a = (0, Es.useMemo)(() => os({ bridge: () => window.RPGBridge }), []), [o, s] = (0, Es.useState)([]), [c, l] = (0, Es.useState)(""), [u, d] = (0, Es.useState)(""), [f, p] = (0, Es.useState)(!1), [m, h] = (0, Es.useState)("refresh"), [g, _] = (0, Es.useState)(!1), [v, y] = (0, Es.useState)("Loading field definition presets…"), b = (0, Es.useRef)(!0), x = (0, Es.useRef)(null), S = (0, Es.useRef)(null), C = o.find((e) => e.id === c), w = C && !f ? C.name : u.trim();
	(0, Es.useEffect)(() => {
		b.current = !0;
		let e = {};
		x.current = e;
		let t = !0;
		return S.current ||= a.refresh(), S.current.then((e) => {
			t && (s(e.presets), _(!0), y(e.presets.length ? "" : "No presets saved on this server account yet."));
		}).catch((e) => {
			t && y(e?.message || "Could not read server presets. Try Refresh.");
		}).finally(() => {
			t && x.current === e && (x.current = null, h(null));
		}), () => {
			t = !1, b.current = !1, x.current = null;
		};
	}, [a]);
	let T = async (e, t) => {
		if (x.current) return;
		let n = {};
		x.current = n, h(e), y("");
		let r = () => b.current && x.current === n;
		try {
			await t(r);
		} catch (e) {
			r() && y(e?.message || "The server operation failed. Your draft was kept.");
		} finally {
			r() && (x.current = null, h(null));
		}
	};
	return /* @__PURE__ */ (0, Ds.jsxs)("section", {
		className: Cs.panel,
		"aria-label": "Field definition server presets",
		"aria-busy": !!m,
		children: [
			/* @__PURE__ */ (0, Ds.jsx)("strong", {
				className: Cs.title,
				children: "Server presets"
			}),
			/* @__PURE__ */ (0, Ds.jsx)("p", {
				className: Cs.hint,
				children: "Reuse guidelines across chats and devices on this SillyTavern account. Character values and field styles are not included."
			}),
			/* @__PURE__ */ (0, Ds.jsxs)("div", {
				className: Cs.fields,
				children: [
					/* @__PURE__ */ (0, Ds.jsxs)("label", {
						className: Cs.field,
						children: [/* @__PURE__ */ (0, Ds.jsx)("span", { children: "Server preset" }), /* @__PURE__ */ (0, Ds.jsxs)("select", {
							"aria-label": "Field definition preset",
							value: c,
							onChange: (e) => {
								let t = e.target.value;
								l(t), d(""), p(!1), y("");
							},
							disabled: !!m || !g,
							children: [/* @__PURE__ */ (0, Ds.jsx)("option", {
								value: "",
								children: "New preset"
							}), o.map((e) => /* @__PURE__ */ (0, Ds.jsx)("option", {
								value: e.id,
								children: e.name
							}, e.id))]
						})]
					}),
					C && /* @__PURE__ */ (0, Ds.jsxs)("label", {
						className: Cs.renameOption,
						children: [/* @__PURE__ */ (0, Ds.jsx)("input", {
							type: "checkbox",
							checked: f,
							disabled: !!m,
							onChange: (e) => {
								d(C.name), p(e.target.checked);
							}
						}), " Rename preset"]
					}),
					(!C || f) && /* @__PURE__ */ (0, Ds.jsxs)("label", {
						className: Cs.field,
						children: [/* @__PURE__ */ (0, Ds.jsx)("span", { children: f ? "New name" : "Preset name" }), /* @__PURE__ */ (0, Ds.jsx)("input", {
							"aria-label": "Field definition preset name",
							value: u,
							onChange: (e) => d(e.target.value),
							placeholder: "e.g. Fantasy RPG",
							disabled: !!m
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, Ds.jsxs)("div", {
				className: Cs.actions,
				children: [
					/* @__PURE__ */ (0, Ds.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => T("save", async (e) => {
							if (!w) throw Error("Enter a preset name before saving.");
							let r = C && w !== C.name ? ` The preset will be renamed to "${w}".` : "";
							if (C && !window.confirm(`Overwrite "${C.name}" on this server account with the guidelines in your draft?${r}`)) {
								y("Server preset kept.");
								return;
							}
							let i = t(), o = await a.save({
								id: C?.id,
								name: w,
								definitions: i.definitions,
								expectedPreset: C || null
							});
							e() && (s(o.presets), l(o.preset.id), d(""), p(!1), y(`Saved "${o.preset.name}" to this server account. ${n(i) ? "Save Changes to also apply this draft to the chat." : "Your newer draft edits were kept; save again to include them in the preset."}`));
						}),
						disabled: !!m || !g || i || !w,
						children: m === "save" ? "Saving…" : C ? "Overwrite Preset" : "Save to Server"
					}),
					/* @__PURE__ */ (0, Ds.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => T("load", async (i) => {
							let o = t(), l = await a.load(c);
							if (!i()) return;
							if (s(l.presets), !n(o)) {
								y("Load cancelled because the draft or chat changed. Your edits were kept; try loading again.");
								return;
							}
							let u = as(l.definitions, o.definitions, e);
							if (!u.matchedCount) {
								y(`No matching fields in this chat. ${u.skippedCount} guideline(s) remain in the server preset; no fields were added.`);
								return;
							}
							if (!u.changedCount) {
								y(`Matching guidelines are already in this draft. ${u.skippedCount} unmatched guideline(s) skipped.`);
								return;
							}
							let d = `Load "${l.preset.name}" into this draft?\n\n${u.matchedCount} matching guideline(s); ${u.changedCount} change(s), including ${u.overwriteCount} existing guideline(s) replaced.\n${u.skippedCount} unmatched guideline(s) skipped. Other guides are kept.\n\nSave Changes applies the draft to this chat. Cancel in the editor discards the draft.`;
							if (!window.confirm(d)) {
								y("Load cancelled. Your guideline draft was kept.");
								return;
							}
							if (!i() || !n(o)) {
								i() && y("Load cancelled because the draft or chat changed. Your edits were kept.");
								return;
							}
							r(u.definitions), y(`Loaded "${l.preset.name}" into this editable draft. ${u.skippedCount} unmatched guideline(s) skipped. Save Changes to apply to this chat.`);
						}),
						disabled: !!m || !g || !c || i,
						children: m === "load" ? "Loading…" : "Load from Server"
					}),
					/* @__PURE__ */ (0, Ds.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: () => T("refresh", async (e) => {
							let t = await a.refresh();
							e() && (s(t.presets), _(!0), c && !t.presets.some((e) => e.id === c) && (l(""), d(""), p(!1)), y("Server preset list refreshed. Your guideline draft was kept."));
						}),
						disabled: !!m,
						"aria-label": "Refresh field definition presets",
						children: m === "refresh" ? "Refreshing…" : "Refresh"
					}),
					/* @__PURE__ */ (0, Ds.jsx)("button", {
						type: "button",
						className: `rpg-btn-sm ${Cs.deleteButton}`,
						onClick: () => T("delete", async (e) => {
							if (!C) return;
							if (!window.confirm(`Delete server preset "${C.name}" from this account? Your current guidelines and chat will be kept.`)) {
								y("Server preset kept.");
								return;
							}
							let t = await a.remove(C.id, C);
							e() && (s(t), l(""), d(""), p(!1), y(`Deleted "${C.name}" from the server. Your guideline draft was kept.`));
						}),
						disabled: !!m || !g || !c,
						"aria-label": "Delete field definition preset",
						children: m === "delete" ? "Deleting…" : "Delete"
					})
				]
			}),
			/* @__PURE__ */ (0, Ds.jsx)("div", {
				className: Cs.notice,
				role: "status",
				"aria-live": "polite",
				"aria-atomic": "true",
				children: v
			})
		]
	});
}
var Es, Ds, Os = T((() => {
	Es = /* @__PURE__ */ b(E()), ps(), ws(), Ds = O();
}));
//#endregion
//#region src/editor/SuggestionModelPicker.jsx
function ks({ info: e, value: t, trackerModel: n, disabled: r, onRefresh: i, onChange: a }) {
	let [o, s] = (0, As.useState)(!1), c = e?.models?.some((e) => e.value === t), l = e?.canSelectFieldModel && (o || t && !c), u = n || e?.currentModel;
	return /* @__PURE__ */ (0, js.jsxs)("div", {
		className: U.modelPicker,
		children: [
			/* @__PURE__ */ (0, js.jsxs)("label", { children: ["Suggestion model", /* @__PURE__ */ (0, js.jsxs)("select", {
				"aria-label": "Suggestion model",
				value: l ? "manual" : t ? `id:${t}` : "",
				disabled: r || !e?.canSelectFieldModel,
				onFocus: i,
				onChange: (e) => {
					let t = e.target.value;
					s(t === "manual"), t !== "manual" && a(t.slice(3));
				},
				children: [
					/* @__PURE__ */ (0, js.jsx)("option", {
						value: "",
						children: u ? `Use tracker model (${u})` : "Use tracker model"
					}),
					e?.canSelectFieldModel && e.models.map((e) => /* @__PURE__ */ (0, js.jsx)("option", {
						value: `id:${e.value}`,
						children: e.label
					}, e.value)),
					e?.canSelectFieldModel && /* @__PURE__ */ (0, js.jsx)("option", {
						value: "manual",
						children: "Enter model ID…"
					})
				]
			})] }),
			l && /* @__PURE__ */ (0, js.jsxs)("label", { children: ["Model ID", /* @__PURE__ */ (0, js.jsx)("input", {
				type: "text",
				"aria-label": "Model ID",
				autoComplete: "off",
				spellCheck: !1,
				value: t,
				disabled: r,
				onChange: (e) => a(e.target.value),
				placeholder: "Model ID for this connection"
			})] }),
			e && typeof e.canSelectFieldModel != "boolean" && /* @__PURE__ */ (0, js.jsx)("small", { children: "Reload SillyTavern to finish loading the updated model picker." }),
			e?.canSelectFieldModel === !1 && /* @__PURE__ */ (0, js.jsx)("small", { children: "This connection uses its configured model for suggestions." })
		]
	});
}
var As, js, Ms = T((() => {
	As = /* @__PURE__ */ b(E()), ns(), js = O();
}));
//#endregion
//#region src/editor/PromptEditor.jsx
function Ns(e) {
	if ([
		"INCOMPLETE_FIELD_GUIDES",
		"FIELD_MODEL_UNAVAILABLE",
		"FIELD_GUIDE_EMPTY",
		"FIELD_GUIDE_BLOCKED",
		"FIELD_GUIDE_OUTPUT_LIMIT",
		"FIELD_GUIDE_PROVIDER_ERROR"
	].includes(e?.code)) return e.message;
	let t = [
		e,
		e?.message,
		e?.status,
		e?.code,
		e?.error,
		e?.error?.message,
		e?.error?.code,
		e?.error?.type,
		e?.statusText
	].filter((e) => typeof e == "string" || typeof e == "number").join(" ");
	return /^Wait for the current generation|another tracker update is already running/i.test(t) ? "Wait for the current generation or tracker update to finish." : /enable RPG Tracker/i.test(t) ? "Enable RPG Tracker to generate guides." : /does not provide the raw generation API/i.test(t) ? "This SillyTavern version does not provide the raw generation API." : /429|rate[ _-]?limit|quota|too many requests/i.test(t) ? "The AI provider hit a rate or quota limit. Check the limit before retrying." : /401|403|unauthori[sz]ed|invalid api key/i.test(t) ? "The AI provider denied this request. Check the active connection in SillyTavern." : /model[_ -]not[_ -]found|unknown model|no endpoints found|model.{0,100}(?:not found|not available|does not exist)/i.test(t) ? "The provider could not serve that model. Choose an available suggestion model and retry." : /network|failed to fetch|fetch failed|timed? ?out|connection reset/i.test(t) ? "The AI connection was interrupted. Check the connection and retry." : /no message generated|empty response/i.test(t) ? "The AI returned no guide text. Check the model and its response length." : /aborted|cancelled|canceled/i.test(t) ? "Generation stopped." : "The AI request failed. Check the active connection and the provider error in SillyTavern.";
}
function Ps({ onClose: e }) {
	let { trackerData: t, updateTrackerData: i, settings: o, updateSettings: s } = he(), [m, g] = (0, W.useState)("system"), [_, v] = (0, W.useState)(""), [y, b] = (0, W.useState)(""), [x, S] = (0, W.useState)(""), [C, w] = (0, W.useState)(""), [T, ee] = (0, W.useState)(""), [te, re] = (0, W.useState)(""), [E, ie] = (0, W.useState)(""), [ae, oe] = (0, W.useState)(""), [se, ce] = (0, W.useState)(""), [D, le] = (0, W.useState)(""), [ue, de] = (0, W.useState)(!1), [fe, pe] = (0, W.useState)(!1), [O, me] = (0, W.useState)(!1), [ge, _e] = (0, W.useState)(!1), [ve, ye] = (0, W.useState)(!1), [be, xe] = (0, W.useState)(!1), [Se, Ce] = (0, W.useState)(!1), [we, Te] = (0, W.useState)(!1), [Ee, De] = (0, W.useState)(!1), [Oe, ke] = (0, W.useState)(!1), [Ae, je] = (0, W.useState)(!1), [Me, Ne] = (0, W.useState)(!0), [Pe, Fe] = (0, W.useState)(!1), [Ie, Le] = (0, W.useState)(!1), [Re, ze] = (0, W.useState)(!1), [Be, Ve] = (0, W.useState)(!1), [He, Ue] = (0, W.useState)(!1), [We, k] = (0, W.useState)([]), [Ge, Ke] = (0, W.useState)({}), [qe, Je] = (0, W.useState)({}), [Ye, Xe] = (0, W.useState)("empty"), [Ze, Qe] = (0, W.useState)(null), $e = () => Qe(window.RPGBridge?.getAvailableModels?.() ?? null);
	(0, W.useEffect)(() => {
		if (m !== "definitions") return;
		$e();
		let e = window.SillyTavern?.getContext?.(), t = [
			e?.eventTypes?.ONLINE_STATUS_CHANGED,
			e?.eventTypes?.CONNECTION_PROFILE_LOADED,
			e?.eventTypes?.CHATCOMPLETION_SOURCE_CHANGED
		].filter(Boolean);
		for (let n of t) e.eventSource?.on(n, $e);
		return () => {
			for (let n of t) e.eventSource?.removeListener(n, $e);
		};
	}, [m]);
	let et = Ze?.canSelectFieldModel && o.fieldSuggestionModels?.[Ze.connectionKey] || "", tt = (e) => {
		Ze?.canSelectFieldModel && s({ fieldSuggestionModels: {
			...o.fieldSuggestionModels,
			[Ze.connectionKey]: e
		} });
	}, [nt, rt] = (0, W.useState)(null), [it, at] = (0, W.useState)(""), ot = (0, W.useRef)(Ge), st = (0, W.useRef)({}), ct = (0, W.useRef)(0), lt = (0, W.useRef)(null), ut = (0, W.useRef)(null), dt = (0, W.useRef)(!0), ft = (0, W.useRef)(null), pt = (0, W.useRef)(null), mt = (0, W.useRef)(null);
	(0, W.useEffect)(() => (dt.current = !0, () => {
		dt.current = !1, ct.current += 1;
	}), []);
	let ht = () => {
		ut.current && (ut.current = null, at(""));
	}, gt = (e) => {
		ut.current = null, ct.current += 1, ot.current = e, Ke(e), at("");
	}, _t = () => ({
		definitions: ot.current,
		epoch: ct.current,
		source: ft.current,
		turn: p(window.RPGBridge)
	}), vt = (e) => dt.current && ct.current === e.epoch && ft.current === e.source && p(window.RPGBridge) === e.turn, yt = (e) => vt(e) && ot.current === e.definitions, bt = (e, t) => {
		ht(), st.current[e] = (st.current[e] || 0) + 1;
		let n = {
			...ot.current,
			[e]: t
		};
		ot.current = n, Ke(n);
	}, xt = (e, n = t.globalDefinitions) => {
		ht(), ct.current += 1, mt.current = {
			characters: e,
			definitions: n,
			turn: p(window.RPGBridge)
		}, i({
			...t,
			characters: e,
			globalDefinitions: n
		});
	}, St = () => {
		ct.current += 1, e();
	}, Ct = (e, t) => ({
		category: e,
		id: t.id,
		name: t.name || t.id,
		type: e === "profile" ? "text" : e === "relation" ? qe.relationsFieldType || "integer" : t.type,
		min: t.min,
		max: t.max,
		definition: String(ot.current[`${e}_${t.id}`] ?? "")
	}), wt = (e) => e && e.scope === Ye && yt(e.draft) && window.RPGBridge?.latestSettings?.enabled !== !1, Tt = async (e, t = !1) => {
		if (lt.current || !e.length) return;
		let n = t ? window.RPGBridge?.suggestFieldDefinitions : window.RPGBridge?.suggestFieldDefinition;
		if (typeof n != "function") {
			at("The AI suggestion service is not ready. Refresh the page and try again.");
			return;
		}
		let r = t && wt(ut.current);
		if (t && !r && Ye === "all") {
			let t = e.filter((e) => e.definition.trim()).length;
			if (t && !window.confirm(`Generate guides for all ${e.length} fields and replace ${t} existing guidelines in this draft?`)) return;
		}
		let i = e[0], a = t ? "all" : Fs(i), o = r ? ut.current.draft : _t(), s = st.current[a] || 0, c = et.trim(), l = r ? ut.current : {
			draft: o,
			scope: Ye,
			accepted: {}
		};
		t && ((l.modelId !== c || l.connection !== Ze?.connectionKey) && (l.individual = !1), l.modelId = c, l.connection = Ze?.connectionKey, ut.current = l);
		let u = () => !dt.current || lt.current !== o ? !1 : t ? ut.current === l && wt(l) : vt(o) && (st.current[a] || 0) === s, d = () => `${Object.keys(l.accepted).length} of ${e.length} guides ready`, f = () => l.individual ? `${d()}. Requesting one field at a time…` : `${d()}…`, p = () => {
			u() && (l.individual = !0, at(f()));
		}, m = (e) => {
			u() && (Object.assign(l.accepted, e), at(f()));
		};
		lt.current = o, rt(a), at(t ? f() : `Suggesting a short guide for ${i.name}…`);
		try {
			if (t) {
				let t = await n(e.filter((e) => !Object.hasOwn(l.accepted, Fs(e))), {
					modelId: c,
					isCurrent: u,
					onProgress: m,
					individual: l.individual,
					onIndividualFallback: p
				});
				if (!u()) throw Error("Draft changed");
				gt({
					...o.definitions,
					...l.accepted,
					...t
				}), at(`Suggested ${e.length} field guides. Edit them as needed, then Save Changes.`);
			} else {
				let e = await n(i, { modelId: c });
				if (!u()) throw Error("Draft changed");
				bt(a, e), at(`Suggested guide for ${i.name}. Edit it as needed, then Save Changes.`);
			}
		} catch (e) {
			if (!dt.current) return;
			u() ? at(t ? `${Ns(e)} ${d()}. Use Retry remaining to continue.` : e?.message || "Could not suggest a guide. Please try again.") : at("Suggestion discarded because the field or draft changed. Your edits were kept.");
		} finally {
			lt.current === o && (lt.current = null, dt.current && rt(null));
		}
	}, Et = () => {
		let e = ut.current;
		if (lt.current || !wt(e)) return;
		let t = Object.keys(e.accepted).length;
		gt({
			...e.draft.definitions,
			...e.accepted
		}), at(`Added ${t} ready ${t === 1 ? "guide" : "guides"} to this draft. Review and Save Changes.`);
	}, Dt = (e, t) => {
		let n = `${e}_${t.id}`, r = nt === n;
		return /* @__PURE__ */ (0, G.jsxs)("div", {
			className: U.definitionGuideRow,
			"data-field-key": n,
			children: [/* @__PURE__ */ (0, G.jsx)(Yn, {
				className: U.defInput,
				value: Ge[n] || "",
				onChange: (e) => bt(n, e),
				placeholder: `AI Guide for ${t.name || t.id}...`
			}), /* @__PURE__ */ (0, G.jsx)("button", {
				type: "button",
				className: `rpg-btn-sm ${U.suggestButton}`,
				"aria-label": `Suggest guide for ${t.name || t.id}`,
				"aria-busy": r,
				disabled: !!nt,
				title: "Suggest a clear guide in 1–2 sentences using one AI request. You can edit the result before saving.",
				onClick: () => Tt([Ct(e, t)]),
				children: r ? "Suggesting…" : "Suggest"
			})]
		});
	}, [Ot, kt] = (0, W.useState)({}), [At, jt] = (0, W.useState)({}), Mt = t.characters && t.characters.length > 0 ? t.characters : f(), Nt = (0, W.useMemo)(() => {
		let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		Mt.forEach((n) => {
			(n.statusSchema || []).forEach((t) => {
				let n = t.id || t.name;
				n && !e.has(n) && e.set(n, {
					id: t.id || n,
					name: t.name || n,
					type: t.type || "consumable",
					color: t.color || (t.type === "stacking" ? "#3498db" : "#e74c3c"),
					min: t.min === void 0 ? 0 : t.min,
					max: t.max === void 0 ? 100 : t.max
				});
			}), n.profile && Object.keys(n.profile).forEach((e) => {
				t.has(e) || t.set(e, {
					id: e,
					name: e
				});
			});
		});
		for (let e of ["values", "targetValues"]) for (let t of Mt) for (let r of Object.values(t.relations || {})) for (let [t, i] of Object.entries(r?.[e] || {})) n.has(t) || n.set(t, {
			id: t,
			name: t,
			min: i?.min ?? -100,
			max: i?.max ?? 100,
			colorPositive: i?.colorPositive || "#2ecc71",
			colorNegative: i?.colorNegative || "#e74c3c"
		});
		let r = {
			consumable: 0,
			stacking: 1,
			integer: 2,
			text: 3
		}, i = (e, t) => {
			let n = r[e.type] === void 0 ? 99 : r[e.type], i = r[t.type] === void 0 ? 99 : r[t.type];
			return n === i ? e.id.localeCompare(t.id, void 0, {
				numeric: !0,
				sensitivity: "base"
			}) : n - i;
		}, a = (e, t) => e.id.localeCompare(t.id, void 0, {
			numeric: !0,
			sensitivity: "base"
		});
		return {
			status: Array.from(e.values()).sort(i),
			profiles: Array.from(t.values()).sort(a),
			relations: Array.from(n.values()).sort(a)
		};
	}, [Mt]), Pt = (0, W.useMemo)(() => {
		let e = t.globalDefinitions || {};
		return JSON.stringify([
			Nt,
			t.worldSchema?.relationsFieldType || "integer",
			Object.keys(e).sort().map((t) => [t, e[t]])
		]);
	}, [
		Nt,
		t.globalDefinitions,
		t.worldSchema?.relationsFieldType
	]);
	ft.current = Pt;
	let Ft = p(window.RPGBridge), It = [
		...Nt.status.map((e) => Ct("status", e)),
		...Nt.profiles.map((e) => Ct("profile", e)),
		...Nt.relations.map((e) => Ct("relation", e))
	], Lt = It.filter((e) => !e.definition.trim()), Rt = Ye === "all" ? It : Lt, zt = !nt && wt(ut.current), Bt = zt ? Object.keys(ut.current.accepted).length : 0, Vt = Rt.length - Bt;
	(0, W.useEffect)(() => {
		v(t.systemPromptHeader_merged ?? d), b(t.systemPromptFooter_merged ?? r), S(t.systemPrompt_readonly ?? a), w(t.systemPromptHeader_separated ?? n), ee(t.systemPromptFooter_separated ?? l), re(t.addCharPrompt ?? c), ie(t.addPlayerCharPrompt ?? ne), oe(t.cyoaPrompt ?? "CYOA Mode: Act as an interactive adventure where you present choices to the player at the end of each response."), ce(t.weatherPrompt ?? "Dynamic Weather: Include weather changes and environmental descriptions."), le(t.worldEventsPrompt ?? "World Events: Generate random world events that affect the current situation.");
		let e = t.guidePrompts ? [...t.guidePrompts] : JSON.parse(JSON.stringify(u));
		u.forEach((t) => {
			e.find((e) => e.id === t.id) || e.push(t);
		}), k(e);
		let i = mt.current, o = pt.current, s = o?.source === Pt && o.turn === Ft, f = i?.turn === Ft && i.characters === t.characters && i.definitions === t.globalDefinitions;
		pt.current = {
			source: Pt,
			turn: Ft
		}, mt.current = null, !s && !f && gt(t.globalDefinitions || {}), Je(t.worldSchema || {
			dateSelect: "1",
			dateCustom: "yyyy-mm-dd",
			timeSelect: "1",
			timeCustom: "14:30",
			weatherSelect: "1",
			weatherCustom: "Clear/Cloudy/Rain/Snow",
			locationSelect: "1",
			locationCustom: "Current Location",
			relationsFieldType: "integer"
		});
	}, [
		t,
		Pt,
		Ft
	]);
	let Ht = [
		{
			v: "1",
			l: "Year/Month/Day",
			ex: "yyyy-mm-dd"
		},
		{
			v: "2",
			l: "Year/Month/Day (Weekday)",
			ex: "yyyy-mm-dd (Day)"
		},
		{
			v: "3",
			l: "Weekday only",
			ex: "Monday"
		},
		{
			v: "4",
			l: "Day 1, Day 2...",
			ex: "Day 1"
		},
		{
			v: "custom",
			l: "Custom",
			ex: ""
		}
	], Ut = [
		{
			v: "1",
			l: "24:00 Format",
			ex: "14:30"
		},
		{
			v: "2",
			l: "12-hour AM/PM",
			ex: "02:30 PM"
		},
		{
			v: "3",
			l: "Dawn/Morning...",
			ex: "Dawn/Morning/Noon/Evening/Night"
		},
		{
			v: "custom",
			l: "Custom",
			ex: ""
		}
	], Wt = [
		{
			v: "1",
			l: "Text",
			ex: "Clear/Cloudy/Rain/Snow"
		},
		{
			v: "2",
			l: "Emoji only",
			ex: "☀️/⛅/🌧️/❄️"
		},
		{
			v: "3",
			l: "Emoji + Text",
			ex: "☀️ Clear / ⛅ Cloudy / 🌧️ Rain / ❄️ Snow"
		},
		{
			v: "custom",
			l: "Custom",
			ex: ""
		}
	], Gt = (e, t, n) => {
		e === "relationsFieldType" && (ht(), ct.current += 1);
		let r = { [e]: t };
		if (n) {
			let i = n.find((e) => e.v === t);
			i && t !== "custom" && (r[e.replace("Select", "Custom")] = i.ex);
		}
		Je((e) => ({
			...e,
			...r
		}));
	}, Kt = (e, t) => {
		jt((n) => ({
			...n,
			[e]: t
		}));
	}, qt = (e, n, r) => {
		let i = r.trim();
		if (!i || i === n) return;
		let a = i.replace(/[^\p{L}\p{N}_]/gu, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
		if (!a) return;
		let o = Mt.map((t) => {
			let r = JSON.parse(JSON.stringify(t));
			if (e === "status") Array.isArray(r.statusSchema) && (r.statusSchema = r.statusSchema.map((e) => e.id === n || e.name === n ? {
				...e,
				id: a,
				name: i
			} : e)), r.status && r.status[n] !== void 0 && (r.status[a] = r.status[n], delete r.status[n]);
			else if (e === "profile") {
				if (r.profile && r.profile[n] !== void 0) {
					let e = {}, t = {}, i = {};
					Object.keys(r.profile).forEach((o) => {
						let s = o === n ? a : o;
						e[s] = r.profile[o], r.profileLocks && (t[s] = r.profileLocks[o]), r.profileInjects && (i[s] = r.profileInjects[o]);
					}), r.profile = e, r.profileLocks = t, r.profileInjects = i;
				}
			} else e === "relation" && r.relations && Object.values(r.relations).forEach((e) => {
				e.values && e.values[n] !== void 0 && (e.values[a] = e.values[n], delete e.values[n]), e.targetValues && e.targetValues[n] !== void 0 && (e.targetValues[a] = e.targetValues[n], delete e.targetValues[n]);
			});
			return r;
		}), s = `${e}_${n}`, c = `${e}_${a}`, l = (e) => {
			let t = { ...e };
			return s !== c && t[s] !== void 0 && (t[c] = t[s], delete t[s]), t;
		}, u = l(ot.current), d = l(t.globalDefinitions);
		gt(u), xt(o, d), kt((e) => {
			let t = { ...e };
			return t[s] !== void 0 && (t[c] = t[s], delete t[s]), t;
		}), jt((e) => {
			let t = { ...e };
			return t[s] !== void 0 && (t[c] = t[s], delete t[s]), t;
		});
	}, Jt = (e, t, n) => {
		At[`status_${e}`] === !0 && xt(Mt.map((r) => {
			let i = JSON.parse(JSON.stringify(r));
			return Array.isArray(i.statusSchema) && (i.statusSchema = i.statusSchema.map((r) => r.id === e || r.name === e ? {
				...r,
				[t]: n
			} : r)), i;
		}));
	}, Yt = (e, t, n) => {
		At[`relation_${e}`] === !0 && xt(Mt.map((r) => {
			let i = JSON.parse(JSON.stringify(r));
			return i.relations && Object.values(i.relations).forEach((r) => {
				if (r.values && r.values[e]) {
					let i = r.values[e], a = typeof i == "object" && i ? i : { value: i || 0 };
					r.values[e] = {
						...a,
						[t]: n
					};
				}
				if (r.targetValues && r.targetValues[e]) {
					let i = r.targetValues[e], a = typeof i == "object" && i ? i : { value: i || 0 };
					r.targetValues[e] = {
						...a,
						[t]: n
					};
				}
			}), i;
		}));
	}, Xt = () => {
		i({
			...t,
			systemPromptHeader_merged: _,
			systemPromptFooter_merged: y,
			systemPrompt_readonly: x,
			systemPromptHeader_separated: C,
			systemPromptFooter_separated: T,
			guidePrompts: We,
			globalDefinitions: Ge,
			worldSchema: qe,
			addCharPrompt: te,
			addPlayerCharPrompt: E,
			cyoaPrompt: ae,
			weatherPrompt: se,
			worldEventsPrompt: D
		}), alert("Prompt configurations and field definitions saved successfully."), St();
	}, Zt = () => {
		let e = new Blob([JSON.stringify({
			systemPromptHeader_merged: _,
			systemPromptFooter_merged: y,
			systemPrompt_readonly: x,
			systemPromptHeader_separated: C,
			systemPromptFooter_separated: T,
			guidePrompts: We,
			globalDefinitions: Ge,
			worldSchema: qe,
			addCharPrompt: te,
			addPlayerCharPrompt: E,
			cyoaPrompt: ae,
			weatherPrompt: se,
			worldEventsPrompt: D
		}, null, 2)], { type: "application/json" }), t = URL.createObjectURL(e), n = document.createElement("a");
		n.href = t, n.download = "rpg-tracker-prompt-settings.json", document.body.appendChild(n), n.click(), document.body.removeChild(n), URL.revokeObjectURL(t);
	}, Qt = () => {
		document.getElementById("prompt-import-file")?.click();
	}, $t = (e) => {
		let t = e.target.files?.[0];
		if (!t) return;
		let n = new FileReader();
		n.onload = (t) => {
			try {
				let e = JSON.parse(t.target.result);
				e && typeof e == "object" ? (ct.current += 1, e.systemPromptHeader_merged !== void 0 && v(e.systemPromptHeader_merged), e.systemPromptFooter_merged !== void 0 && b(e.systemPromptFooter_merged), e.systemPrompt_readonly !== void 0 && S(e.systemPrompt_readonly), e.systemPromptHeader_separated !== void 0 && w(e.systemPromptHeader_separated), e.systemPromptFooter_separated !== void 0 && ee(e.systemPromptFooter_separated), Array.isArray(e.guidePrompts) && k(e.guidePrompts), e.globalDefinitions && typeof e.globalDefinitions == "object" && gt(e.globalDefinitions), e.worldSchema && typeof e.worldSchema == "object" && Je(e.worldSchema), e.addCharPrompt !== void 0 && re(e.addCharPrompt), e.addPlayerCharPrompt !== void 0 && ie(e.addPlayerCharPrompt), e.cyoaPrompt !== void 0 && oe(e.cyoaPrompt), e.weatherPrompt !== void 0 && ce(e.weatherPrompt), e.worldEventsPrompt !== void 0 && le(e.worldEventsPrompt), alert("Prompt configurations imported successfully. Click 'Save Changes' to apply.")) : alert("Invalid file format. Please import a valid RPG Tracker prompt settings JSON file.");
			} catch (e) {
				console.error("Failed to import settings:", e), alert("Failed to parse settings file. Make sure it is a valid JSON.");
			}
			e.target.value = "";
		}, n.readAsText(t);
	}, en = (e, t) => {
		k((n) => n.map((n) => n.id === e ? {
			...n,
			enabled: t
		} : n));
	}, tn = () => {
		window.confirm("Clear all field guidelines? (Field styles and values are preserved)") && gt({});
	}, nn = (e) => {
		kt((t) => ({
			...t,
			[e]: !t[e]
		}));
	}, rn = h({
		guidePrompts: We,
		characters: Mt,
		worldSchema: qe
	});
	return /* @__PURE__ */ (0, G.jsx)("div", {
		className: "rpg-modal-overlay",
		children: /* @__PURE__ */ (0, G.jsxs)("div", {
			className: "rpg-modal-container",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, G.jsxs)("header", {
					className: "rpg-modal-header",
					children: [/* @__PURE__ */ (0, G.jsx)("h4", { children: "Prompt Editor" }), /* @__PURE__ */ (0, G.jsx)("button", {
						type: "button",
						className: "rpg-modal-close-btn",
						onClick: St,
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, G.jsxs)("div", {
					className: "rpg-tab-nav",
					children: [
						/* @__PURE__ */ (0, G.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${m === "system" ? "active" : ""}`,
							onClick: () => g("system"),
							children: "System Prompt"
						}),
						/* @__PURE__ */ (0, G.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${m === "addons" ? "active" : ""}`,
							onClick: () => g("addons"),
							children: "Add-ons"
						}),
						/* @__PURE__ */ (0, G.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${m === "definitions" ? "active" : ""}`,
							onClick: () => g("definitions"),
							children: "Field Definitions"
						})
					]
				}),
				/* @__PURE__ */ (0, G.jsxs)("div", {
					className: "rpg-modal-body",
					children: [
						m === "system" && /* @__PURE__ */ (0, G.jsxs)("div", {
							className: U.sectionStack,
							children: [
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => De(!Ee),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Ee }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "System Prompt (Merged Mode)" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => {
													v(d), b(r);
												},
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${ue ? "rpg-btn-primary" : ""}`,
												onClick: () => de(!ue),
												children: ue ? "Done" : "Edit"
											})]
										})]
									}), Ee && /* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.textareaStack,
										children: [
											/* @__PURE__ */ (0, G.jsx)("textarea", {
												className: U.textarea,
												style: {
													minHeight: "140px",
													opacity: ue ? 1 : .7
												},
												value: _,
												onChange: (e) => v(e.target.value),
												readOnly: !ue
											}),
											/* @__PURE__ */ (0, G.jsx)("div", {
												className: U.slotNotice,
												children: "[Hybrid State & Schema JSON will be injected here]"
											}),
											/* @__PURE__ */ (0, G.jsx)("textarea", {
												className: U.textarea,
												style: {
													minHeight: "140px",
													opacity: ue ? 1 : .7
												},
												value: y,
												onChange: (e) => b(e.target.value),
												readOnly: !ue
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => ke(!Oe),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Oe }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "System Prompt (Separated Mode)" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => S(a),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${fe ? "rpg-btn-primary" : ""}`,
												onClick: () => pe(!fe),
												children: fe ? "Done" : "Edit"
											})]
										})]
									}), Oe && /* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.textareaStack,
										children: [/* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "160px",
												opacity: fe ? 1 : .7
											},
											value: x,
											onChange: (e) => S(e.target.value),
											readOnly: !fe
										}), /* @__PURE__ */ (0, G.jsx)("div", {
											className: U.slotNotice,
											children: "[Live RPG Status (Values only) will be appended here]"
										})]
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => je(!Ae),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Ae }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "System Prompt (Manual Update Mode)" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => {
													w(n), ee(l);
												},
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${O ? "rpg-btn-primary" : ""}`,
												onClick: () => me(!O),
												children: O ? "Done" : "Edit"
											})]
										})]
									}), Ae && /* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.textareaStack,
										children: [
											/* @__PURE__ */ (0, G.jsx)("textarea", {
												className: U.textarea,
												style: {
													minHeight: "140px",
													opacity: O ? 1 : .7
												},
												value: C,
												onChange: (e) => w(e.target.value),
												readOnly: !O
											}),
											/* @__PURE__ */ (0, G.jsx)("div", {
												className: U.slotNotice,
												children: "[Hybrid State & Schema JSON will be injected here]"
											}),
											/* @__PURE__ */ (0, G.jsx)("textarea", {
												className: U.textarea,
												style: {
													minHeight: "140px",
													opacity: O ? 1 : .7
												},
												value: T,
												onChange: (e) => ee(e.target.value),
												readOnly: !O
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [
										/* @__PURE__ */ (0, G.jsx)("div", {
											className: U.promptCardHeader,
											children: /* @__PURE__ */ (0, G.jsxs)("div", {
												className: U.accordionHeader,
												onClick: () => Ne(!Me),
												children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Me }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "Schema Prompt Preview" })]
											})
										}),
										Me && /* @__PURE__ */ (0, G.jsx)("div", {
											className: U.textareaStack,
											children: /* @__PURE__ */ (0, G.jsx)("textarea", {
												className: U.textarea,
												style: {
													minHeight: "180px",
													opacity: .8,
													fontFamily: "monospace",
													fontSize: "11px"
												},
												value: rn.trim(),
												readOnly: !0
											})
										}),
										/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.switchesContainer,
											children: [
												["status", "profile"].map((e) => {
													let t = We.find((t) => t.id === e);
													return t ? /* @__PURE__ */ (0, G.jsxs)("div", {
														className: U.switchCardRow,
														children: [/* @__PURE__ */ (0, G.jsxs)("span", {
															className: U.switchTitle,
															children: ["Update ", e.charAt(0).toUpperCase() + e.slice(1)]
														}), /* @__PURE__ */ (0, G.jsx)(Xn, {
															checked: t.enabled,
															onChange: (t) => en(e, t)
														})]
													}, e) : null;
												}),
												(() => {
													let e = We.find((e) => e.id === "relations");
													return e ? /* @__PURE__ */ (0, G.jsxs)("div", {
														className: U.relationsConfigCard,
														children: [/* @__PURE__ */ (0, G.jsxs)("div", {
															className: U.switchCardRow,
															style: {
																padding: 0,
																background: "transparent",
																border: "none"
															},
															children: [/* @__PURE__ */ (0, G.jsx)("span", {
																className: U.switchTitle,
																children: "Update Relations"
															}), /* @__PURE__ */ (0, G.jsx)(Xn, {
																checked: e.enabled,
																onChange: (e) => en("relations", e)
															})]
														}), /* @__PURE__ */ (0, G.jsxs)("div", {
															className: U.inlineFormRow,
															children: [/* @__PURE__ */ (0, G.jsx)("span", {
																className: U.formSubLabel,
																children: "Field type"
															}), /* @__PURE__ */ (0, G.jsxs)("select", {
																className: "rpg-select-custom",
																style: {
																	flex: 1,
																	height: "28px"
																},
																value: qe.relationsFieldType || "integer",
																onChange: (e) => Gt("relationsFieldType", e.target.value),
																children: [
																	/* @__PURE__ */ (0, G.jsx)("option", {
																		value: "none",
																		children: "none"
																	}),
																	/* @__PURE__ */ (0, G.jsx)("option", {
																		value: "integer",
																		children: "integer"
																	}),
																	/* @__PURE__ */ (0, G.jsx)("option", {
																		value: "stacking",
																		children: "stacking"
																	})
																]
															})]
														})]
													}) : null;
												})(),
												["inventory", "quests"].map((e) => {
													let t = We.find((t) => t.id === e);
													return t ? /* @__PURE__ */ (0, G.jsxs)("div", {
														className: U.switchCardRow,
														children: [/* @__PURE__ */ (0, G.jsxs)("span", {
															className: U.switchTitle,
															children: ["Update ", e.charAt(0).toUpperCase() + e.slice(1)]
														}), /* @__PURE__ */ (0, G.jsx)(Xn, {
															checked: t.enabled,
															onChange: (t) => en(e, t)
														})]
													}, e) : null;
												}),
												/* @__PURE__ */ (0, G.jsxs)("div", {
													className: U.worldStateGroupCard,
													children: [
														/* @__PURE__ */ (0, G.jsx)("div", {
															className: U.groupCardHeader,
															children: "World State"
														}),
														[
															{
																id: "world_date",
																name: "Update Date",
																selectKey: "dateSelect",
																customKey: "dateCustom",
																opts: Ht
															},
															{
																id: "world_time",
																name: "Update Time",
																selectKey: "timeSelect",
																customKey: "timeCustom",
																opts: Ut
															},
															{
																id: "world_weather",
																name: "Update Weather",
																selectKey: "weatherSelect",
																customKey: "weatherCustom",
																opts: Wt
															}
														].map((e) => {
															let t = We.find((t) => t.id === e.id);
															return t ? /* @__PURE__ */ (0, G.jsxs)("div", {
																className: U.worldStateSubRow,
																children: [/* @__PURE__ */ (0, G.jsxs)("div", {
																	className: U.switchCardRow,
																	style: {
																		padding: 0,
																		background: "transparent",
																		border: "none"
																	},
																	children: [/* @__PURE__ */ (0, G.jsx)("span", {
																		className: U.switchTitle,
																		children: e.name
																	}), /* @__PURE__ */ (0, G.jsx)(Xn, {
																		checked: t.enabled,
																		onChange: (t) => en(e.id, t)
																	})]
																}), /* @__PURE__ */ (0, G.jsxs)("div", {
																	className: U.inlineFormRow,
																	children: [/* @__PURE__ */ (0, G.jsx)("select", {
																		className: "rpg-select-custom",
																		style: {
																			flex: 1,
																			height: "28px"
																		},
																		value: qe[e.selectKey] || "1",
																		onChange: (t) => Gt(e.selectKey, t.target.value, e.opts),
																		children: e.opts.map((e) => /* @__PURE__ */ (0, G.jsx)("option", {
																			value: e.v,
																			children: e.l
																		}, e.v))
																	}), /* @__PURE__ */ (0, G.jsx)("input", {
																		type: "text",
																		className: U.defInput,
																		style: {
																			flex: 2,
																			height: "28px"
																		},
																		value: qe[e.customKey] || "",
																		onChange: (t) => Gt(e.customKey, t.target.value),
																		readOnly: qe[e.selectKey] !== "custom",
																		placeholder: "Format Example"
																	})]
																})]
															}, e.id) : null;
														}),
														(() => {
															let e = We.find((e) => e.id === "world_location");
															return e ? /* @__PURE__ */ (0, G.jsxs)("div", {
																className: U.switchCardRow,
																style: {
																	padding: "4px 0",
																	background: "transparent",
																	border: "none"
																},
																children: [/* @__PURE__ */ (0, G.jsx)("span", {
																	className: U.switchTitle,
																	children: "Update Location"
																}), /* @__PURE__ */ (0, G.jsx)(Xn, {
																	checked: e.enabled,
																	onChange: (e) => en("world_location", e)
																})]
															}) : null;
														})(),
														(() => {
															let e = We.find((e) => e.id === "world_events");
															return e ? /* @__PURE__ */ (0, G.jsxs)("div", {
																className: U.switchCardRow,
																style: {
																	padding: "4px 0",
																	background: "transparent",
																	border: "none"
																},
																children: [/* @__PURE__ */ (0, G.jsx)("span", {
																	className: U.switchTitle,
																	children: "Update Events"
																}), /* @__PURE__ */ (0, G.jsx)(Xn, {
																	checked: e.enabled,
																	onChange: (e) => en("world_events", e)
																})]
															}) : null;
														})()
													]
												})
											]
										})
									]
								})
							]
						}),
						m === "addons" && /* @__PURE__ */ (0, G.jsxs)("div", {
							className: U.sectionStack,
							children: [
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => Fe(!Pe),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Pe }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "NPC Generation Base Prompt" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => re(c),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${ge ? "rpg-btn-primary" : ""}`,
												onClick: () => _e(!ge),
												children: ge ? "Done" : "Edit"
											})]
										})]
									}), Pe && /* @__PURE__ */ (0, G.jsx)("div", {
										className: U.textareaStack,
										children: /* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "100px",
												opacity: ge ? 1 : .7
											},
											value: te,
											onChange: (e) => re(e.target.value),
											readOnly: !ge
										})
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => Le(!Ie),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Ie }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "Player Generation Base Prompt" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => ie(ne),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${ve ? "rpg-btn-primary" : ""}`,
												onClick: () => ye(!ve),
												children: ve ? "Done" : "Edit"
											})]
										})]
									}), Ie && /* @__PURE__ */ (0, G.jsx)("div", {
										className: U.textareaStack,
										children: /* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "100px",
												opacity: ve ? 1 : .7
											},
											value: E,
											onChange: (e) => ie(e.target.value),
											readOnly: !ve
										})
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => Ue(!He),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: He }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "World Events Instruction" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => le("World Events: Generate random world events that affect the current situation."),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${we ? "rpg-btn-primary" : ""}`,
												onClick: () => Te(!we),
												children: we ? "Done" : "Edit"
											})]
										})]
									}), He && /* @__PURE__ */ (0, G.jsx)("div", {
										className: U.textareaStack,
										children: /* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "80px",
												opacity: we ? 1 : .7
											},
											value: D,
											onChange: (e) => le(e.target.value),
											readOnly: !we
										})
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => Ve(!Be),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Be }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "Dynamic Weather Instruction" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => ce("Dynamic Weather: Include weather changes and environmental descriptions."),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${Se ? "rpg-btn-primary" : ""}`,
												onClick: () => Ce(!Se),
												children: Se ? "Done" : "Edit"
											})]
										})]
									}), Be && /* @__PURE__ */ (0, G.jsx)("div", {
										className: U.textareaStack,
										children: /* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "80px",
												opacity: Se ? 1 : .7
											},
											value: se,
											onChange: (e) => ce(e.target.value),
											readOnly: !Se
										})
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.promptCard,
									children: [/* @__PURE__ */ (0, G.jsxs)("div", {
										className: U.promptCardHeader,
										children: [/* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.accordionHeader,
											onClick: () => ze(!Re),
											children: [/* @__PURE__ */ (0, G.jsx)(Qn, { isExpanded: Re }), /* @__PURE__ */ (0, G.jsx)("strong", { children: "CYOA Mode Instruction" })]
										}), /* @__PURE__ */ (0, G.jsxs)("div", {
											className: U.buttonGroup,
											children: [/* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: "rpg-btn",
												onClick: () => oe("CYOA Mode: Act as an interactive adventure where you present choices to the player at the end of each response."),
												children: "Reset"
											}), /* @__PURE__ */ (0, G.jsx)("button", {
												type: "button",
												className: `rpg-btn ${be ? "rpg-btn-primary" : ""}`,
												onClick: () => xe(!be),
												children: be ? "Done" : "Edit"
											})]
										})]
									}), Re && /* @__PURE__ */ (0, G.jsx)("div", {
										className: U.textareaStack,
										children: /* @__PURE__ */ (0, G.jsx)("textarea", {
											className: U.textarea,
											style: {
												minHeight: "80px",
												opacity: be ? 1 : .7
											},
											value: ae,
											onChange: (e) => oe(e.target.value),
											readOnly: !be
										})
									})]
								})
							]
						}),
						m === "definitions" && /* @__PURE__ */ (0, G.jsxs)("div", {
							className: U.section,
							style: {
								display: "flex",
								flexDirection: "column",
								gap: "14px"
							},
							children: [
								/* @__PURE__ */ (0, G.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										marginTop: "4px"
									},
									children: [/* @__PURE__ */ (0, G.jsx)("label", {
										className: U.label,
										style: {
											margin: 0,
											fontSize: "13.5px"
										},
										children: "Field Definitions & Global Guidelines"
									}), /* @__PURE__ */ (0, G.jsx)("button", {
										type: "button",
										className: "rpg-btn-sm",
										onClick: tn,
										title: "Clear all AI guidelines",
										children: "Clear Guidelines"
									})]
								}),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									style: {
										fontSize: "11px",
										opacity: .7,
										margin: 0,
										color: "var(--rpg-text)",
										lineHeight: "1.4"
									},
									children: [/* @__PURE__ */ (0, G.jsx)("div", { children: "Review AI suggestions before saving. If the model can’t return a batch, Suggest All requests one field at a time." }), /* @__PURE__ */ (0, G.jsx)("div", { children: "※ Turn on 'Global' switch only when you want to overwrite styles and types to all characters." })]
								}),
								/* @__PURE__ */ (0, G.jsx)(ks, {
									info: Ze,
									value: et,
									trackerModel: o.useCustomModel ? o.customModel : "",
									disabled: !!nt,
									onRefresh: $e,
									onChange: tt
								}, Ze?.connectionKey),
								/* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.bulkSuggestions,
									children: [/* @__PURE__ */ (0, G.jsxs)("select", {
										"aria-label": "Suggest All scope",
										value: Ye,
										onChange: (e) => {
											ht(), Xe(e.target.value);
										},
										disabled: !!nt,
										children: [/* @__PURE__ */ (0, G.jsxs)("option", {
											value: "empty",
											children: [
												"Empty fields only (",
												Lt.length,
												")"
											]
										}), /* @__PURE__ */ (0, G.jsxs)("option", {
											value: "all",
											children: [
												"Regenerate all fields (",
												It.length,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, G.jsx)("button", {
										type: "button",
										className: "rpg-btn-sm",
										"aria-label": zt ? "Retry remaining" : "Suggest All",
										"aria-busy": nt === "all",
										disabled: !!nt || !Rt.length,
										onClick: () => Tt(Rt, !0),
										children: nt === "all" ? "Suggesting…" : zt ? `Retry remaining (${Vt})` : "Suggest All"
									})]
								}),
								/* @__PURE__ */ (0, G.jsx)("div", {
									className: U.suggestionFeedback,
									role: "status",
									"aria-live": "polite",
									"aria-atomic": "true",
									children: it
								}),
								Bt > 0 && /* @__PURE__ */ (0, G.jsx)("div", { children: /* @__PURE__ */ (0, G.jsxs)("button", {
									type: "button",
									className: "rpg-btn-sm",
									onClick: Et,
									children: [
										"Use ",
										Bt,
										" ready ",
										Bt === 1 ? "guide" : "guides"
									]
								}) }),
								/* @__PURE__ */ (0, G.jsx)(Ts, {
									availableKeys: It.map((e) => `${e.category}_${e.id}`),
									captureDraft: _t,
									isDraftCurrent: yt,
									onApply: gt,
									suggestionBusy: !!nt
								}),
								Nt.status.length > 0 && /* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.defGroup,
									children: [/* @__PURE__ */ (0, G.jsx)("h5", {
										className: U.defGroupTitle,
										children: "Status Fields"
									}), Nt.status.map((e) => {
										let t = `status_${e.id}`, n = !!Ot[t], r = At[t] || !1;
										return /* @__PURE__ */ (0, G.jsxs)("div", {
											className: `${F.schemaItem} ${n ? F.itemExpanded : ""}`,
											children: [/* @__PURE__ */ (0, G.jsxs)("div", {
												style: {
													display: "flex",
													flexDirection: "column",
													gap: "6px",
													padding: "8px 10px",
													background: "rgba(0, 0, 0, 0.15)"
												},
												children: [/* @__PURE__ */ (0, G.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														justifyContent: "space-between",
														width: "100%"
													},
													children: [/* @__PURE__ */ (0, G.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: "8px",
															flex: 1
														},
														children: [/* @__PURE__ */ (0, G.jsx)(Qn, {
															isExpanded: n,
															onClick: () => nn(t)
														}), /* @__PURE__ */ (0, G.jsx)("input", {
															type: "text",
															className: F.nameInput,
															style: {
																width: "140px",
																fontWeight: "bold",
																color: "var(--rpg-highlight)"
															},
															defaultValue: e.name || e.id,
															placeholder: "Field Name",
															onBlur: (t) => qt("status", e.id, t.target.value)
														})]
													}), /* @__PURE__ */ (0, G.jsx)(Xn, {
														label: "Global",
														checked: r,
														onChange: (e) => Kt(t, e),
														title: "When enabled, edits to style/type below will overwrite all characters"
													})]
												}), /* @__PURE__ */ (0, G.jsx)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														width: "100%",
														paddingLeft: "22px",
														boxSizing: "border-box"
													},
													children: Dt("status", e)
												})]
											}), n && /* @__PURE__ */ (0, G.jsx)("div", {
												className: F.itemFields,
												style: { opacity: r ? 1 : .65 },
												children: /* @__PURE__ */ (0, G.jsx)(Ha, {
													type: e.type,
													min: e.min,
													max: e.max,
													color: e.color,
													disabled: !r,
													onChange: (t, n) => Jt(e.id, t, n)
												})
											})]
										}, t);
									})]
								}),
								Nt.profiles.length > 0 && /* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.defGroup,
									children: [/* @__PURE__ */ (0, G.jsx)("h5", {
										className: U.defGroupTitle,
										children: "Profile Fields"
									}), Nt.profiles.map((e) => {
										let t = `profile_${e.id}`;
										return /* @__PURE__ */ (0, G.jsx)("div", {
											className: F.schemaItem,
											children: /* @__PURE__ */ (0, G.jsxs)("div", {
												style: {
													display: "flex",
													flexDirection: "column",
													gap: "6px",
													padding: "8px 10px",
													background: "rgba(0, 0, 0, 0.15)"
												},
												children: [/* @__PURE__ */ (0, G.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														width: "100%"
													},
													children: [/* @__PURE__ */ (0, G.jsx)("span", {
														style: {
															width: "18px",
															textAlign: "center",
															opacity: .4,
															fontSize: "10px"
														},
														children: "•"
													}), /* @__PURE__ */ (0, G.jsx)("input", {
														type: "text",
														className: F.nameInput,
														style: {
															width: "140px",
															fontWeight: "bold",
															color: "var(--rpg-highlight)"
														},
														defaultValue: e.name || e.id,
														placeholder: "Field Name",
														onBlur: (t) => qt("profile", e.id, t.target.value)
													})]
												}), /* @__PURE__ */ (0, G.jsx)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														width: "100%",
														paddingLeft: "18px",
														boxSizing: "border-box"
													},
													children: Dt("profile", e)
												})]
											})
										}, t);
									})]
								}),
								Nt.relations.length > 0 && /* @__PURE__ */ (0, G.jsxs)("div", {
									className: U.defGroup,
									children: [/* @__PURE__ */ (0, G.jsx)("h5", {
										className: U.defGroupTitle,
										children: "Relationship Metrics"
									}), Nt.relations.map((e) => {
										let t = `relation_${e.id}`, n = !!Ot[t], r = At[t] || !1;
										return /* @__PURE__ */ (0, G.jsxs)("div", {
											className: `${F.schemaItem} ${n ? F.itemExpanded : ""}`,
											children: [/* @__PURE__ */ (0, G.jsxs)("div", {
												style: {
													display: "flex",
													flexDirection: "column",
													gap: "6px",
													padding: "8px 10px",
													background: "rgba(0, 0, 0, 0.15)"
												},
												children: [/* @__PURE__ */ (0, G.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														justifyContent: "space-between",
														width: "100%"
													},
													children: [/* @__PURE__ */ (0, G.jsxs)("div", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: "8px",
															flex: 1
														},
														children: [/* @__PURE__ */ (0, G.jsx)(Qn, {
															isExpanded: n,
															onClick: () => nn(t)
														}), /* @__PURE__ */ (0, G.jsx)("input", {
															type: "text",
															className: F.nameInput,
															style: {
																width: "140px",
																fontWeight: "bold",
																color: "var(--rpg-highlight)"
															},
															defaultValue: e.name || e.id,
															placeholder: "Metric Name",
															onBlur: (t) => qt("relation", e.id, t.target.value)
														})]
													}), /* @__PURE__ */ (0, G.jsx)(Xn, {
														label: "Global",
														checked: r,
														onChange: (e) => Kt(t, e),
														title: "When enabled, metric colors/ranges will overwrite all characters"
													})]
												}), /* @__PURE__ */ (0, G.jsx)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														width: "100%",
														paddingLeft: "22px",
														boxSizing: "border-box"
													},
													children: Dt("relation", e)
												})]
											}), n && /* @__PURE__ */ (0, G.jsx)("div", {
												className: F.itemFields,
												style: {
													opacity: r ? 1 : .65,
													padding: "8px 10px"
												},
												children: /* @__PURE__ */ (0, G.jsx)(Ka, {
													colorNegative: e.colorNegative,
													colorPositive: e.colorPositive,
													min: e.min,
													max: e.max,
													disabled: !r,
													onChange: (t, n) => Yt(e.id, t, n)
												})
											})]
										}, t);
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, G.jsxs)("footer", {
					className: "rpg-modal-footer",
					children: [/* @__PURE__ */ (0, G.jsxs)("div", {
						className: "rpg-modal-footer-left",
						children: [
							/* @__PURE__ */ (0, G.jsx)("button", {
								type: "button",
								className: "rpg-modal-btn",
								onClick: Zt,
								children: "Export"
							}),
							/* @__PURE__ */ (0, G.jsx)("button", {
								type: "button",
								className: "rpg-modal-btn",
								onClick: Qt,
								children: "Import"
							}),
							/* @__PURE__ */ (0, G.jsx)("input", {
								type: "file",
								id: "prompt-import-file",
								accept: ".json",
								style: { display: "none" },
								onChange: $t
							})
						]
					}), /* @__PURE__ */ (0, G.jsxs)("div", {
						className: "rpg-modal-footer-right",
						children: [/* @__PURE__ */ (0, G.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn",
							onClick: St,
							children: "Cancel"
						}), /* @__PURE__ */ (0, G.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn save",
							onClick: Xt,
							children: "Save Changes"
						})]
					})]
				})
			]
		})
	});
}
var W, G, Fs, Is = T((() => {
	W = /* @__PURE__ */ b(E()), xe(), ns(), Va(), e(), S(), tr(), Ga(), Ya(), Os(), Ms(), ee(), G = O(), Fs = (e) => `${e.category}_${e.id}`;
})), Ls, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, K, Zs = T((() => {
	Ls = "_section_12evk_1", Rs = "_label_12evk_15", zs = "_sectionHeaderRow_12evk_27", Bs = "_settingsDesc_12evk_39", Vs = "_settingsSelect_12evk_55", Hs = "_colorPaletteGrid_12evk_87", Us = "_colorRow_12evk_109", Ws = "_colorLabel_12evk_123", Gs = "_colorPicker_12evk_139", Ks = "_colorTextInput_12evk_161", qs = "_snapshotControlsRow_12evk_197", Js = "_snapshotLabel_12evk_211", Ys = "_snapshotButtonGroup_12evk_223", Xs = "_snapshotNumberInput_12evk_235", K = {
		section: Ls,
		label: Rs,
		sectionHeaderRow: zs,
		settingsDesc: Bs,
		settingsSelect: Vs,
		colorPaletteGrid: Hs,
		colorRow: Us,
		colorLabel: Ws,
		colorPicker: Gs,
		colorTextInput: Ks,
		snapshotControlsRow: qs,
		snapshotLabel: Js,
		snapshotButtonGroup: Ys,
		snapshotNumberInput: Xs
	};
}));
//#endregion
//#region src/editor/SettingsEditor.jsx
function Qs(e) {
	let t = e.match(/\d+/g);
	if (!t || t.length < 3) return null;
	let n = Math.min(255, parseInt(t[0], 10)), r = Math.min(255, parseInt(t[1], 10)), i = Math.min(255, parseInt(t[2], 10));
	return "#" + ((1 << 24) + (n << 16) + (r << 8) + i).toString(16).slice(1);
}
function $s() {
	let e = getComputedStyle(document.body), t = (t, n) => {
		for (let n of t) {
			let t = e.getPropertyValue(n).trim();
			if (t) {
				if (t.startsWith("#")) return t.length === 4 ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}` : t.substring(0, 7);
				if (t.startsWith("rgb")) {
					let e = Qs(t);
					if (e) return e;
				}
			}
		}
		return n;
	};
	return {
		bg: t(["--SmartThemeBlurTintColor", "--bg-color"], "#1a1a2e"),
		accent: t(["--black30a", "--border-color"], "#4a7ba7"),
		text: t(["--SmartThemeBodyColor", "--text-color"], "#ffffff"),
		highlight: t(["--SmartThemeQuoteColor", "--main-color"], "#4a9eff"),
		border: t(["--SmartThemeBorderColor", "--border-color"], "#4a7ba7")
	};
}
function ec({ onClose: e }) {
	let { settings: t, updateSettings: n } = he(), [r, i] = (0, tc.useState)("merged"), [a, o] = (0, tc.useState)("left"), [s, c] = (0, tc.useState)("default"), [l, u] = (0, tc.useState)(!0), [d, f] = (0, tc.useState)(!1), [p, m] = (0, tc.useState)(20), [h, g] = (0, tc.useState)({
		bg: "#1a1a2e",
		accent: "#4a7ba7",
		text: "#ffffff",
		highlight: "#4a9eff",
		border: "#4a7ba7"
	});
	(0, tc.useEffect)(() => {
		i(t.updateMode || "merged"), o(t.panelPosition || "left"), c(t.theme || "default"), u(t.showDeltaLog !== !1), f(t.keepAllBackups === !0), m(t.maxBackupCount === void 0 ? 20 : t.maxBackupCount), t.customColors && g((e) => ({
			...e,
			...t.customColors
		}));
	}, [t]);
	let _ = (e) => {
		c(e), e === "custom" && h.bg === "#1a1a2e" && h.accent === "#4a7ba7" && h.text === "#ffffff" && h.highlight === "#4a9eff" && h.border === "#4a7ba7" && g($s());
	}, v = (e, t) => {
		g((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ (0, q.jsx)("div", {
		className: "rpg-modal-overlay",
		children: /* @__PURE__ */ (0, q.jsxs)("div", {
			className: "rpg-modal-container",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, q.jsxs)("header", {
					className: "rpg-modal-header",
					children: [/* @__PURE__ */ (0, q.jsx)("h4", { children: "Settings" }), /* @__PURE__ */ (0, q.jsx)("button", {
						className: "rpg-modal-close-btn",
						onClick: e,
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "rpg-modal-body",
					children: [
						/* @__PURE__ */ (0, q.jsxs)("div", {
							className: K.section,
							children: [
								/* @__PURE__ */ (0, q.jsx)("label", {
									className: K.label,
									children: "Update Mode"
								}),
								/* @__PURE__ */ (0, q.jsx)("p", {
									className: K.settingsDesc,
									children: "Choose how the tracker syncs data with the AI."
								}),
								/* @__PURE__ */ (0, q.jsxs)("select", {
									value: r,
									onChange: (e) => i(e.target.value),
									className: `${K.settingsSelect} rpg-select-custom`,
									children: [
										/* @__PURE__ */ (0, q.jsx)("option", {
											value: "merged",
											children: "Merged (Inject status & Auto-update every turn)"
										}),
										/* @__PURE__ */ (0, q.jsx)("option", {
											value: "separated",
											children: "Separated (Inject status for context, Manual update)"
										}),
										/* @__PURE__ */ (0, q.jsx)("option", {
											value: "isolated",
											children: "Isolated (No injection, Manual update only)"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, q.jsxs)("div", {
							className: K.section,
							children: [
								/* @__PURE__ */ (0, q.jsx)("label", {
									className: K.label,
									children: "Panel Position"
								}),
								/* @__PURE__ */ (0, q.jsx)("p", {
									className: K.settingsDesc,
									children: "Choose which side of the screen the sidebar panel will dock."
								}),
								/* @__PURE__ */ (0, q.jsxs)("select", {
									value: a,
									onChange: (e) => o(e.target.value),
									className: `${K.settingsSelect} rpg-select-custom`,
									children: [/* @__PURE__ */ (0, q.jsx)("option", {
										value: "left",
										children: "Left Side"
									}), /* @__PURE__ */ (0, q.jsx)("option", {
										value: "right",
										children: "Right Side"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, q.jsxs)("div", {
							className: K.section,
							children: [
								/* @__PURE__ */ (0, q.jsx)("label", {
									className: K.label,
									children: "Visual Theme"
								}),
								/* @__PURE__ */ (0, q.jsx)("p", {
									className: K.settingsDesc,
									children: "Choose the interface color palette."
								}),
								/* @__PURE__ */ (0, q.jsxs)("select", {
									value: s,
									onChange: (e) => _(e.target.value),
									className: `${K.settingsSelect} rpg-select-custom`,
									children: [/* @__PURE__ */ (0, q.jsx)("option", {
										value: "default",
										children: "Default (Follow SillyTavern UI)"
									}), /* @__PURE__ */ (0, q.jsx)("option", {
										value: "custom",
										children: "Custom Color Palette"
									})]
								}),
								s === "custom" && /* @__PURE__ */ (0, q.jsxs)("div", {
									className: K.colorPaletteGrid,
									children: [
										/* @__PURE__ */ (0, q.jsxs)("div", {
											className: K.colorRow,
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: K.colorLabel,
													children: "Background"
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "color",
													value: h.bg,
													onChange: (e) => v("bg", e.target.value),
													className: K.colorPicker
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "text",
													value: h.bg,
													onChange: (e) => v("bg", e.target.value),
													className: K.colorTextInput
												})
											]
										}),
										/* @__PURE__ */ (0, q.jsxs)("div", {
											className: K.colorRow,
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: K.colorLabel,
													children: "Text Color"
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "color",
													value: h.text,
													onChange: (e) => v("text", e.target.value),
													className: K.colorPicker
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "text",
													value: h.text,
													onChange: (e) => v("text", e.target.value),
													className: K.colorTextInput
												})
											]
										}),
										/* @__PURE__ */ (0, q.jsxs)("div", {
											className: K.colorRow,
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: K.colorLabel,
													children: "Border Line"
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "color",
													value: h.border,
													onChange: (e) => v("border", e.target.value),
													className: K.colorPicker
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "text",
													value: h.border,
													onChange: (e) => v("border", e.target.value),
													className: K.colorTextInput
												})
											]
										}),
										/* @__PURE__ */ (0, q.jsxs)("div", {
											className: K.colorRow,
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: K.colorLabel,
													children: "Accent Area"
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "color",
													value: h.accent,
													onChange: (e) => v("accent", e.target.value),
													className: K.colorPicker
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "text",
													value: h.accent,
													onChange: (e) => v("accent", e.target.value),
													className: K.colorTextInput
												})
											]
										}),
										/* @__PURE__ */ (0, q.jsxs)("div", {
											className: K.colorRow,
											children: [
												/* @__PURE__ */ (0, q.jsx)("span", {
													className: K.colorLabel,
													children: "Highlight Text"
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "color",
													value: h.highlight,
													onChange: (e) => v("highlight", e.target.value),
													className: K.colorPicker
												}),
												/* @__PURE__ */ (0, q.jsx)("input", {
													type: "text",
													value: h.highlight,
													onChange: (e) => v("highlight", e.target.value),
													className: K.colorTextInput
												})
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, q.jsxs)("div", {
							className: K.section,
							children: [/* @__PURE__ */ (0, q.jsxs)("div", {
								className: K.sectionHeaderRow,
								children: [/* @__PURE__ */ (0, q.jsx)("label", {
									className: K.label,
									children: "Show Status Change Log"
								}), /* @__PURE__ */ (0, q.jsx)(Xn, {
									checked: l,
									onChange: u
								})]
							}), /* @__PURE__ */ (0, q.jsx)("p", {
								className: K.settingsDesc,
								children: "Show collapsing delta change log at the bottom of AI messages."
							})]
						}),
						/* @__PURE__ */ (0, q.jsxs)("div", {
							className: K.section,
							children: [
								/* @__PURE__ */ (0, q.jsx)("label", {
									className: K.label,
									children: "History Snapshots"
								}),
								/* @__PURE__ */ (0, q.jsxs)("div", {
									className: K.snapshotControlsRow,
									children: [/* @__PURE__ */ (0, q.jsx)("span", {
										className: K.snapshotLabel,
										children: "Max Recent Snapshots to Keep"
									}), /* @__PURE__ */ (0, q.jsxs)("div", {
										className: K.snapshotButtonGroup,
										children: [/* @__PURE__ */ (0, q.jsx)("input", {
											type: "number",
											min: "0",
											max: "100",
											disabled: d,
											value: d ? "" : p,
											placeholder: d ? "∞" : "",
											onChange: (e) => m(e.target.value),
											className: K.snapshotNumberInput
										}), /* @__PURE__ */ (0, q.jsxs)("button", {
											type: "button",
											onClick: () => f(!d),
											className: `rpg-btn ${d ? "rpg-btn-primary" : ""}`,
											children: ["Unlimited ", d ? "ON" : "OFF"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, q.jsx)("p", {
									className: K.settingsDesc,
									children: "Set how many historical state snapshots to keep in chat metadata. Enabling Unlimited stores status snapshots across all turns for complete historical integrity."
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, q.jsxs)("footer", {
					className: "rpg-modal-footer",
					children: [/* @__PURE__ */ (0, q.jsx)("div", { className: "rpg-modal-footer-left" }), /* @__PURE__ */ (0, q.jsxs)("div", {
						className: "rpg-modal-footer-right",
						children: [/* @__PURE__ */ (0, q.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn",
							onClick: e,
							children: "Cancel"
						}), /* @__PURE__ */ (0, q.jsx)("button", {
							type: "button",
							className: "rpg-modal-btn save",
							onClick: () => {
								n({
									...t,
									updateMode: r,
									panelPosition: a,
									theme: s,
									showDeltaLog: l,
									customColors: h,
									keepAllBackups: d,
									maxBackupCount: Math.max(0, parseInt(p, 10) || 0)
								}), alert("Settings saved successfully."), e();
							},
							children: "Save Changes"
						})]
					})]
				})
			]
		})
	});
}
var tc, q, nc = T((() => {
	tc = /* @__PURE__ */ b(E()), xe(), Zs(), tr(), q = O();
})), rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc, mc, hc, gc, _c, vc, yc, bc, xc, Sc, Cc, wc, Tc, Ec, Dc, Oc, kc, J, Ac = T((() => {
	rc = "_container_1bfto_1", ic = "_sectionHeader_1bfto_17", ac = "_sectionTitle_1bfto_31", oc = "_eventsSection_1bfto_43", sc = "_eventsSectionTitle_1bfto_51", cc = "_stateGrid_1bfto_63", lc = "_rowField_1bfto_77", uc = "_twoCol_1bfto_89", dc = "_fieldLabel_1bfto_101", fc = "_lockBtn_1bfto_119", pc = "_stateTextarea_1bfto_161", mc = "_eventsList_1bfto_221", hc = "_eventBlock_1bfto_233", gc = "_eventHeaderRow_1bfto_255", _c = "_eventActions_1bfto_269", vc = "_eventNumber_1bfto_283", yc = "_eventTitleInput_1bfto_297", bc = "_eventDescTextarea_1bfto_333", xc = "_emptyPlaceholder_1bfto_377", Sc = "_eventTimeDetails_1bfto_391", Cc = "_eventTimeSummary_1bfto_405", wc = "_eventTimeLabel_1bfto_431", Tc = "_eventTimeValue_1bfto_441", Ec = "_eventTimeFields_1bfto_449", Dc = "_eventTimeField_1bfto_449", Oc = "_eventTimeInput_1bfto_481", kc = "_eventTimeHint_1bfto_517", J = {
		container: rc,
		sectionHeader: ic,
		sectionTitle: ac,
		eventsSection: oc,
		eventsSectionTitle: sc,
		stateGrid: cc,
		rowField: lc,
		twoCol: uc,
		fieldLabel: dc,
		lockBtn: fc,
		stateTextarea: pc,
		eventsList: mc,
		eventBlock: hc,
		eventHeaderRow: gc,
		eventActions: _c,
		eventNumber: vc,
		eventTitleInput: yc,
		eventDescTextarea: bc,
		emptyPlaceholder: xc,
		eventTimeDetails: Sc,
		eventTimeSummary: Cc,
		eventTimeLabel: wc,
		eventTimeValue: Tc,
		eventTimeFields: Ec,
		eventTimeField: Dc,
		eventTimeInput: Oc,
		eventTimeHint: kc
	};
}));
//#endregion
//#region src/core/WorldEventOrder.js
function jc(e) {
	return Ic.findIndex((t) => t === e || t.slice(0, 3) === e || t === "september" && e === "sept") + 1;
}
function Mc(e) {
	if (typeof e != "string") return null;
	let t = e.trim().toLowerCase().replace(/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday),?\s+/, "").replace(/\s*\((?:mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\)$/, "").replace(/\s+(?:ad|ce)$/, ""), n, r, i, a = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
	if (a) [, n, r, i] = a.map(Number);
	else {
		let e = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/.exec(t), a = /^(\d{1,2})\s+([a-z]+)\.?\s+(\d{4})$/.exec(t);
		if (!e && !a) return null;
		let o = e || a;
		r = jc(o[e ? 1 : 2]), i = Number(o[e ? 2 : 1]), n = Number(o[3]);
	}
	let o = [
		31,
		n % 4 == 0 && (n % 100 != 0 || n % 400 == 0) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	return !n || r < 1 || r > 12 || i < 1 || i > o[r - 1] ? null : n * 1e4 + r * 100 + i;
}
function Nc(e) {
	if (typeof e != "string") return null;
	let t = /^(\d{1,2})(?::(\d{2})(?::(\d{2}))?)?\s*(am|pm)?$/i.exec(e.trim());
	if (!t || !t[2] && !t[4]) return null;
	let n = Number(t[1]), r = Number(t[2] || 0), i = Number(t[3] || 0);
	if (r > 59 || i > 59) return null;
	if (t[4]) {
		if (n < 1 || n > 12) return null;
		n = n % 12 + (t[4].toLowerCase() === "pm" ? 12 : 0);
	} else if (n > 23) return null;
	return n * 3600 + r * 60 + i;
}
function Pc(e, t) {
	let n = new Set(t.filter((e) => e.time !== null).map((e) => e.day)), r = t.filter(({ day: e, time: t }) => t !== null || !n.has(e)), i = [...r].sort((e, t) => e.day - t.day || e.time - t.time);
	r.forEach(({ index: t }, n) => {
		e[t] = i[n].event;
	});
}
function Fc(e) {
	let t = [], n = [];
	e.forEach((e, r) => {
		if (typeof e?.startDate != "string") return;
		let i = /^day\s+(\d+)$/i.exec(e.startDate.trim()), a = i ? Number(i[1]) : Mc(e.startDate);
		if (!Number.isSafeInteger(a)) return;
		let o = Nc(e.startTime);
		o === null && e.startTime != null && (typeof e.startTime != "string" || e.startTime.trim() !== "") || (i ? n : t).push({
			event: e,
			index: r,
			day: a,
			time: o
		});
	});
	let r = [...e];
	return Pc(r, t), Pc(r, n), r.every((t, n) => t === e[n]) ? e : r;
}
var Ic, Lc = T((() => {
	Ic = [
		"january",
		"february",
		"march",
		"april",
		"may",
		"june",
		"july",
		"august",
		"september",
		"october",
		"november",
		"december"
	];
}));
//#endregion
//#region src/tracker/WorldSection.jsx
function Rc(e) {
	let t = (0, Bc.useRef)(/* @__PURE__ */ new WeakMap()), n = (0, Bc.useRef)(0);
	return {
		rows: (0, Bc.useMemo)(() => {
			let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let n of e) t.current.has(n) && i.add(t.current.get(n)), n?.id && r.set(n.id, (r.get(n.id) || 0) + 1);
			let a = /* @__PURE__ */ new Map();
			return e.map((e, o) => {
				let s;
				if (e && typeof e == "object") s = t.current.get(e), !s && r.get(e.id) === 1 && (s = `saved:${e.id}`), s || (s = `legacy:${++n.current}`, t.current.set(e, s));
				else {
					let t = a.get(e) || 0;
					do
						s = JSON.stringify([e, t++]);
					while (i.has(s));
					a.set(e, t);
				}
				return {
					id: s,
					event: e,
					name: e?.name || `Event ${o + 1}`
				};
			});
		}, [e]),
		transientIds: t
	};
}
function zc() {
	let { trackerData: e, updateTrackerData: t, patchWorldField: n } = he(), r = e.worldState || {
		date: "",
		time: "",
		location: "",
		weather: "",
		events: []
	}, i = e.worldStateLocks || {
		date: !1,
		time: !1,
		location: !1,
		weather: !1
	}, a = Array.isArray(r.events) ? r.events : Vc, { rows: o, transientIds: s } = Rc(a), c = p(window.RPGBridge), l = (0, Bc.useMemo)(() => JSON.stringify(o.map((e) => e.id)), [o]), u = e.guidePrompts || [], d = (e) => {
		let t = u.find((t) => t.id === e);
		return t ? t.enabled : !0;
	}, f = (e) => {
		if (e == null) return "";
		if (typeof e == "object") return e.name ? String(e.name) : e.desc ? String(e.desc) : e.status ? String(e.status) : "";
		let t = String(e);
		return t === "[object Object]" ? "" : t;
	}, m = (e) => {
		let t = window.RPGBridge;
		c !== p(t) || t?.currentTrackerData?.worldState?.events !== a || e !== a && n(["events"], e);
	}, h = () => {
		let e = Fc(a);
		if (e === a) {
			window.toastr?.info("No events moved. Events with comparable start dates and times are already in order.");
			return;
		}
		m(e);
	}, g = (n) => {
		t && t({
			...e,
			worldStateLocks: {
				...i,
				[n]: !i[n]
			}
		});
	}, v = () => {
		let e = {
			id: `event_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
			name: "",
			desc: ""
		};
		n(["events"], [...a, e]);
	}, y = (e, t, r) => {
		let i = [...a], c = typeof i[e] == "string" ? {
			name: "",
			desc: i[e]
		} : i[e] || {};
		i[e] = {
			...c,
			[t]: r
		}, (!c.id || s.current.has(c)) && s.current.set(i[e], o[e].id), n(["events"], i);
	}, b = (e) => {
		n(["events"], a.filter((t, n) => n !== e));
	};
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: J.container,
		children: [/* @__PURE__ */ (0, Y.jsxs)("div", { children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: J.sectionHeader,
			children: /* @__PURE__ */ (0, Y.jsx)("span", {
				className: J.sectionTitle,
				children: "World State"
			})
		}), /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: J.stateGrid,
			children: [
				d("world_date") && /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: J.rowField,
					children: [
						/* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							className: J.lockBtn,
							onClick: () => g("date"),
							title: i.date ? "Unlock Date" : "Lock Date",
							children: /* @__PURE__ */ (0, Y.jsx)("i", { className: `fa-solid ${i.date ? "fa-lock" : "fa-lock-open"}` })
						}),
						/* @__PURE__ */ (0, Y.jsx)("span", {
							className: J.fieldLabel,
							children: "Date"
						}),
						/* @__PURE__ */ (0, Y.jsx)(Yn, {
							value: f(r.date),
							onChange: (e) => n(["date"], e),
							className: J.stateTextarea,
							disabled: i.date,
							placeholder: ""
						})
					]
				}),
				d("world_time") && /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: J.rowField,
					children: [
						/* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							className: J.lockBtn,
							onClick: () => g("time"),
							title: i.time ? "Unlock Time" : "Lock Time",
							children: /* @__PURE__ */ (0, Y.jsx)("i", { className: `fa-solid ${i.time ? "fa-lock" : "fa-lock-open"}` })
						}),
						/* @__PURE__ */ (0, Y.jsx)("span", {
							className: J.fieldLabel,
							children: "Time"
						}),
						/* @__PURE__ */ (0, Y.jsx)(Yn, {
							value: f(r.time),
							onChange: (e) => n(["time"], e),
							className: J.stateTextarea,
							disabled: i.time,
							placeholder: ""
						})
					]
				}),
				d("world_weather") && /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: J.rowField,
					children: [
						/* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							className: J.lockBtn,
							onClick: () => g("weather"),
							title: i.weather ? "Unlock Weather" : "Lock Weather",
							children: /* @__PURE__ */ (0, Y.jsx)("i", { className: `fa-solid ${i.weather ? "fa-lock" : "fa-lock-open"}` })
						}),
						/* @__PURE__ */ (0, Y.jsx)("span", {
							className: J.fieldLabel,
							children: "Weather"
						}),
						/* @__PURE__ */ (0, Y.jsx)(Yn, {
							value: f(r.weather),
							onChange: (e) => n(["weather"], e),
							className: J.stateTextarea,
							disabled: i.weather,
							placeholder: ""
						})
					]
				}),
				d("world_location") && /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: J.rowField,
					children: [
						/* @__PURE__ */ (0, Y.jsx)("button", {
							type: "button",
							className: J.lockBtn,
							onClick: () => g("location"),
							title: i.location ? "Unlock Location" : "Lock Location",
							children: /* @__PURE__ */ (0, Y.jsx)("i", { className: `fa-solid ${i.location ? "fa-lock" : "fa-lock-open"}` })
						}),
						/* @__PURE__ */ (0, Y.jsx)("span", {
							className: J.fieldLabel,
							children: "Location"
						}),
						/* @__PURE__ */ (0, Y.jsx)(Yn, {
							value: f(r.location),
							onChange: (e) => n(["location"], e),
							className: J.stateTextarea,
							disabled: i.location,
							placeholder: ""
						})
					]
				})
			]
		})] }), d("world_events") && /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: J.eventsSection,
			children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: J.sectionHeader,
				children: [/* @__PURE__ */ (0, Y.jsx)("span", {
					className: J.eventsSectionTitle,
					children: "World Events"
				}), /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: J.eventActions,
					children: [/* @__PURE__ */ (0, Y.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						disabled: a.length < 2,
						title: "Order by in-story start date and time. Events without a comparable start stay in place.",
						onClick: h,
						children: "Sort by Time"
					}), /* @__PURE__ */ (0, Y.jsx)("button", {
						type: "button",
						className: "rpg-btn-sm",
						onClick: v,
						children: "+ Add Event"
					})]
				})]
			}), /* @__PURE__ */ (0, Y.jsx)("div", {
				className: J.eventsList,
				children: a.length === 0 ? /* @__PURE__ */ (0, Y.jsx)("p", {
					className: J.emptyPlaceholder,
					children: "No recorded events."
				}) : /* @__PURE__ */ (0, Y.jsx)(wi, {
					label: "World Events",
					items: o,
					sessionKey: l,
					onReorder: (e) => m(e.map((e) => e.event)),
					children: ({ event: e }, { itemProps: t, dragHandle: n, index: r }) => {
						let i = typeof e == "string" ? {
							name: "",
							desc: e
						} : e || {}, a = _(i);
						return /* @__PURE__ */ (0, Y.jsxs)("div", {
							...t,
							className: J.eventBlock,
							"data-world-event-index": r,
							children: [
								/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: J.eventHeaderRow,
									children: [
										n,
										/* @__PURE__ */ (0, Y.jsxs)("span", {
											className: J.eventNumber,
											children: ["Event ", r + 1]
										}),
										/* @__PURE__ */ (0, Y.jsx)("button", {
											type: "button",
											className: "rpg-btn-del-text",
											onClick: () => b(r),
											title: "Remove Event",
											children: "×"
										})
									]
								}),
								/* @__PURE__ */ (0, Y.jsx)("input", {
									type: "text",
									className: J.eventTitleInput,
									value: i.name || "",
									onChange: (e) => y(r, "name", e.target.value),
									placeholder: "Event Title..."
								}),
								/* @__PURE__ */ (0, Y.jsxs)("details", {
									className: J.eventTimeDetails,
									children: [
										/* @__PURE__ */ (0, Y.jsxs)("summary", {
											className: J.eventTimeSummary,
											children: [/* @__PURE__ */ (0, Y.jsx)("span", {
												className: J.eventTimeLabel,
												children: "In-story time"
											}), /* @__PURE__ */ (0, Y.jsx)("span", {
												className: J.eventTimeValue,
												"data-world-event-time": !0,
												children: a || "Add date / time"
											})]
										}),
										/* @__PURE__ */ (0, Y.jsx)("div", {
											className: J.eventTimeFields,
											children: [
												[
													"startDate",
													"Start date",
													"2025-12-17 or story date"
												],
												[
													"startTime",
													"Start time",
													"10:02 AM"
												],
												[
													"endDate",
													"End date",
													"2025-12-17 or story date"
												],
												[
													"endTime",
													"End time",
													"11:30 AM"
												]
											].map(([e, t, n]) => /* @__PURE__ */ (0, Y.jsxs)("label", {
												className: J.eventTimeField,
												children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: t }), /* @__PURE__ */ (0, Y.jsx)("input", {
													type: "text",
													className: J.eventTimeInput,
													"aria-label": `Event ${r + 1} ${t.toLowerCase()}`,
													value: typeof i[e] == "string" ? i[e] : "",
													onChange: (t) => y(r, e, t.target.value),
													placeholder: n
												})]
											}, e))
										}),
										/* @__PURE__ */ (0, Y.jsx)("p", {
											className: J.eventTimeHint,
											children: "Use the story's calendar and time. Leave unknown details blank; an end time is optional."
										})
									]
								}),
								/* @__PURE__ */ (0, Y.jsx)(Yn, {
									className: J.eventDescTextarea,
									value: i.desc || "",
									onChange: (e) => y(r, "desc", e),
									placeholder: "Describe event..."
								})
							]
						});
					}
				}, c)
			})]
		})]
	});
}
var Bc, Y, Vc, Hc = T((() => {
	Bc = /* @__PURE__ */ b(E()), xe(), Ac(), tr(), x(), Lc(), ki(), ee(), Y = O(), Vc = [];
})), Uc, Wc, Gc, Kc, qc, Jc, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl, il, X, al = T((() => {
	Uc = "_container_c5ldp_1", Wc = "_sectionBlock_c5ldp_17", Gc = "_sectionHeader_c5ldp_37", Kc = "_sectionTitle_c5ldp_53", qc = "_refreshBtn_c5ldp_65", Jc = "_rowItem_c5ldp_99", Yc = "_labelGroup_c5ldp_113", Xc = "_itemLabel_c5ldp_127", Zc = "_itemSubText_c5ldp_139", Qc = "_numberInput_c5ldp_151", $c = "_inputGroup_c5ldp_185", el = "_fieldLabel_c5ldp_197", tl = "_textInput_c5ldp_211", nl = "_selectInput_c5ldp_243", rl = "_buttonGroup_c5ldp_261", il = "_toggleRow_c5ldp_273", X = {
		container: Uc,
		sectionBlock: Wc,
		sectionHeader: Gc,
		sectionTitle: Kc,
		refreshBtn: qc,
		rowItem: Jc,
		labelGroup: Yc,
		itemLabel: Xc,
		itemSubText: Zc,
		numberInput: Qc,
		inputGroup: $c,
		fieldLabel: el,
		textInput: tl,
		selectInput: nl,
		buttonGroup: rl,
		toggleRow: il
	};
}));
//#endregion
//#region src/tracker/FuncSection.jsx
function ol() {
	let { trackerData: e, updateTrackerData: t, settings: n, updateSettings: r, isChatConnected: i } = he(), [a, o] = (0, sl.useState)(""), [s, l] = (0, sl.useState)(() => String(n.contextMessageLimit ?? 4)), [u, d] = (0, sl.useState)({
		api: "",
		currentModel: "",
		models: []
	}), [f, p] = (0, sl.useState)(!1), m = () => {
		if (window.RPGBridge && typeof window.RPGBridge.getAvailableModels == "function") {
			let e = window.RPGBridge.getAvailableModels();
			d(e), n.customModel && e.models.length > 0 && !e.models.some((e) => e.value === n.customModel) && p(!0);
		}
	};
	(0, sl.useEffect)(() => {
		m();
	}, []), (0, sl.useEffect)(() => {
		l(String(n.contextMessageLimit ?? 4));
	}, [n.contextMessageLimit]);
	let h = e.addons || {
		weather: !1,
		worldEvents: !1,
		cyoa: !1
	}, g = (e) => {
		let t = e.target.value;
		l(t);
		let n = parseInt(t, 10);
		!isNaN(n) && n >= 1 && r({ contextMessageLimit: n });
	}, _ = () => {
		let e = parseInt(s, 10);
		(isNaN(e) || e < 1) && (l("4"), r({ contextMessageLimit: 4 }));
	}, v = (n, r) => {
		t({
			...e,
			addons: {
				...h,
				[n]: r
			}
		});
	}, y = async (t) => {
		if (!i) {
			alert("Not connected to a chat room. Please connect to a chat room to use this feature.");
			return;
		}
		let n = t === "player", r = a.trim(), o = n ? e.addPlayerCharPrompt || ne : e.addCharPrompt || c, s = "";
		try {
			let e = window.SillyTavern?.getContext?.();
			if (e && r) {
				let t = e.characters?.find((e) => e.name?.toLowerCase() === r.toLowerCase());
				t && (s = `\n\n[ORIGINAL CHARACTER CARD DETAILS FOR '${r}']`, t.description && (s += `\nDescription:\n${t.description}`), t.personality && (s += `\nPersonality:\n${t.personality}`));
			}
		} catch (e) {
			console.warn("[RPG Tracker] SillyTavern context search warning:", e);
		}
		let l = "";
		if (l = r ? `Create a profile for '${r}' following these guidelines:\n${o}${s}` : `Identify a character from the chat log that needs a profile and create one following these guidelines:\n${o}`, window.RPGBridge && typeof window.RPGBridge.triggerCharacterGeneration == "function") {
			alert(`Requesting to add ${n ? "Player Character" : "Character"} '${r || "Auto-Detect"}'... This may take a moment.`);
			try {
				await window.RPGBridge.triggerCharacterGeneration(l, n);
			} catch (e) {
				console.error("[RPG Tracker] Generation trigger error:", e), alert("An error occurred during character generation.");
			}
		}
	};
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: X.container,
		children: [
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: X.sectionBlock,
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.sectionHeader,
						children: [/* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.sectionTitle,
							children: "Tracker API Model"
						}), /* @__PURE__ */ (0, Z.jsx)("button", {
							type: "button",
							className: X.refreshBtn,
							onClick: m,
							title: "Scan connected API models",
							children: "↻"
						})]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.toggleRow,
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: X.labelGroup,
							children: [/* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemLabel,
								children: "Use Separate Model"
							}), /* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemSubText,
								children: "Use a fast/lite model for status extraction & background updates."
							})]
						}), /* @__PURE__ */ (0, Z.jsx)(Xn, {
							checked: n.useCustomModel || !1,
							onChange: (e) => r({ useCustomModel: e })
						})]
					}),
					n.useCustomModel && /* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.inputGroup,
						style: { marginTop: "6px" },
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								marginBottom: "4px"
							},
							children: [/* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.fieldLabel,
								children: f ? "Custom Model ID" : "Select Model"
							}), /* @__PURE__ */ (0, Z.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: () => p(!f),
								children: f ? "Select from List" : "Custom Model"
							})]
						}), f ? /* @__PURE__ */ (0, Z.jsx)("input", {
							type: "text",
							className: X.textInput,
							value: n.customModel || "",
							onChange: (e) => r({ customModel: e.target.value }),
							placeholder: "e.g. gemini-1.5-flash, gpt-4o-mini"
						}) : /* @__PURE__ */ (0, Z.jsxs)("select", {
							className: `${X.selectInput} rpg-select-custom`,
							value: n.customModel || "",
							onChange: (e) => r({ customModel: e.target.value }),
							children: [/* @__PURE__ */ (0, Z.jsx)("option", {
								value: "",
								children: "Current Model"
							}), u.models.map((e) => /* @__PURE__ */ (0, Z.jsx)("option", {
								value: e.value,
								children: e.label
							}, e.value))]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: X.sectionBlock,
				children: [/* @__PURE__ */ (0, Z.jsx)("div", {
					className: X.sectionHeader,
					children: /* @__PURE__ */ (0, Z.jsx)("span", {
						className: X.sectionTitle,
						children: "Context Limit Setting"
					})
				}), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: X.rowItem,
					children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.labelGroup,
						children: [/* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.itemLabel,
							children: "Max Recent Messages"
						}), /* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.itemSubText,
							children: "Number of recent chat history turns sent to AI during manual status updates or queries."
						})]
					}), /* @__PURE__ */ (0, Z.jsx)("input", {
						type: "number",
						min: "1",
						max: "100",
						className: X.numberInput,
						value: s,
						onChange: g,
						onBlur: _
					})]
				})]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: X.sectionBlock,
				children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: X.sectionHeader,
						children: /* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.sectionTitle,
							children: "Active Add-ons"
						})
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.toggleRow,
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: X.labelGroup,
							children: [/* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemLabel,
								children: "World Events"
							}), /* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemSubText,
								children: "Inject guidelines for generating dynamic global events."
							})]
						}), /* @__PURE__ */ (0, Z.jsx)(Xn, {
							checked: h.worldEvents || !1,
							onChange: (e) => v("worldEvents", e)
						})]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.toggleRow,
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: X.labelGroup,
							children: [/* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemLabel,
								children: "Dynamic Weather"
							}), /* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemSubText,
								children: "Inject guidelines for weather changes and atmosphere descriptions."
							})]
						}), /* @__PURE__ */ (0, Z.jsx)(Xn, {
							checked: h.weather || !1,
							onChange: (e) => v("weather", e)
						})]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.toggleRow,
						children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
							className: X.labelGroup,
							children: [/* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemLabel,
								children: "CYOA Mode"
							}), /* @__PURE__ */ (0, Z.jsx)("span", {
								className: X.itemSubText,
								children: "Instruct AI to present interactive choices at response end."
							})]
						}), /* @__PURE__ */ (0, Z.jsx)(Xn, {
							checked: h.cyoa || !1,
							onChange: (e) => v("cyoa", e)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: X.sectionBlock,
				children: [
					/* @__PURE__ */ (0, Z.jsx)("div", {
						className: X.sectionHeader,
						children: /* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.sectionTitle,
							children: "Character Generator"
						})
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.inputGroup,
						children: [/* @__PURE__ */ (0, Z.jsx)("span", {
							className: X.fieldLabel,
							children: "Target Name (Optional)"
						}), /* @__PURE__ */ (0, Z.jsx)("input", {
							type: "text",
							className: X.textInput,
							value: a,
							onChange: (e) => o(e.target.value),
							placeholder: "Leave blank to auto-detect from chat"
						})]
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: X.buttonGroup,
						children: [/* @__PURE__ */ (0, Z.jsx)("button", {
							type: "button",
							className: "rpg-btn",
							style: {
								flex: 1,
								padding: "7px 10px"
							},
							onClick: () => y("npc"),
							children: "Generate NPC"
						}), /* @__PURE__ */ (0, Z.jsx)("button", {
							type: "button",
							className: "rpg-btn",
							style: {
								flex: 1,
								padding: "7px 10px"
							},
							onClick: () => y("player"),
							children: "Generate Player"
						})]
					})
				]
			})
		]
	});
}
var sl, Z, cl = T((() => {
	sl = /* @__PURE__ */ b(E()), xe(), al(), e(), tr(), Z = O();
}));
//#endregion
//#region src/tracker/TrackerPanel.jsx
function ll() {
	let { settings: e, updateSettings: t, isChatConnected: n, revertToOriginalTurnState: r, uiState: i, updateUiState: a } = he(), o = i.activeTab || "status", s = (e) => a({ activeTab: e }), [c, l] = (0, ul.useState)(null), [u, d] = (0, ul.useState)("status"), [f, p] = (0, ul.useState)(!1), [m, h] = (0, ul.useState)(!1), g = e.isPanelOpen || !1, _ = e.panelPosition === "right" ? "right" : "left";
	return g ? /* @__PURE__ */ (0, dl.jsxs)("div", {
		className: `${yt.panelContainer} ${yt[_]}`,
		children: [
			/* @__PURE__ */ (0, dl.jsx)("button", {
				type: "button",
				className: `${yt.collapseButton} ${yt[_]}`,
				onClick: () => {
					t({ isPanelOpen: !1 });
				},
				title: "Collapse Panel",
				children: /* @__PURE__ */ (0, dl.jsx)(ze, {
					className: yt.collapseIcon,
					direction: _
				})
			}),
			/* @__PURE__ */ (0, dl.jsxs)("div", {
				className: yt.panelInner,
				children: [/* @__PURE__ */ (0, dl.jsxs)("header", {
					className: yt.panelHeader,
					children: [/* @__PURE__ */ (0, dl.jsx)("div", {
						className: yt.headerLeftArea,
						children: /* @__PURE__ */ (0, dl.jsxs)("div", {
							className: yt.brand,
							children: [
								/* @__PURE__ */ (0, dl.jsx)(Be, { className: yt.headerIcon }),
								/* @__PURE__ */ (0, dl.jsx)("span", {
									className: yt.headerTitle,
									children: "RPG Tracker"
								}),
								/* @__PURE__ */ (0, dl.jsx)("div", {
									className: `${yt.statusDot} ${n ? yt.statusDotConnected : yt.statusDotDisconnected}`,
									title: n ? "Connected to Chat" : "Disconnected"
								})
							]
						})
					}), /* @__PURE__ */ (0, dl.jsxs)("div", {
						className: yt.headerRightArea,
						children: [/* @__PURE__ */ (0, dl.jsxs)("div", {
							className: yt.headerButtonRow,
							children: [/* @__PURE__ */ (0, dl.jsxs)("button", {
								type: "button",
								className: `rpg-btn ${yt.headerBtn}`,
								onClick: () => p(!0),
								children: [/* @__PURE__ */ (0, dl.jsx)(Ve, { className: yt.headerBtnIcon }), /* @__PURE__ */ (0, dl.jsx)("span", { children: "Prompt" })]
							}), /* @__PURE__ */ (0, dl.jsxs)("button", {
								type: "button",
								className: `rpg-btn ${yt.headerBtn}`,
								onClick: () => h(!0),
								children: [/* @__PURE__ */ (0, dl.jsx)(Ne, { className: yt.headerBtnIcon }), /* @__PURE__ */ (0, dl.jsx)("span", { children: "Settings" })]
							})]
						}), /* @__PURE__ */ (0, dl.jsxs)("div", {
							className: yt.headerButtonRow,
							children: [(e.updateMode === "isolated" || e.updateMode === "separated") && /* @__PURE__ */ (0, dl.jsxs)("button", {
								type: "button",
								className: `rpg-btn ${yt.headerBtn}`,
								onClick: async () => {
									if (!n) {
										alert("Not connected to a chat room. Please connect to a chat room to use this feature.");
										return;
									}
									if (window.RPGBridge && typeof window.RPGBridge.triggerManualUpdate == "function") try {
										await window.RPGBridge.triggerManualUpdate();
									} catch (e) {
										console.error("[RPG Tracker] Manual update failed", e);
									}
								},
								children: [/* @__PURE__ */ (0, dl.jsx)(We, { className: yt.headerBtnIcon }), /* @__PURE__ */ (0, dl.jsx)("span", { children: "Update" })]
							}), /* @__PURE__ */ (0, dl.jsxs)("button", {
								type: "button",
								className: `rpg-btn ${yt.headerBtn}`,
								title: "Revert to Original Turn State",
								onClick: r,
								children: [/* @__PURE__ */ (0, dl.jsx)(Ue, { className: yt.headerBtnIcon }), /* @__PURE__ */ (0, dl.jsx)("span", { children: "TurnBack" })]
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, dl.jsx)("div", {
					className: yt.scrollContainer,
					children: /* @__PURE__ */ (0, dl.jsxs)("div", {
						className: yt.contentWrapper,
						children: [/* @__PURE__ */ (0, dl.jsx)("nav", {
							className: "rpg-tab-nav",
							children: [
								"status",
								"world",
								"function"
							].map((e) => /* @__PURE__ */ (0, dl.jsxs)("button", {
								type: "button",
								className: `rpg-tab-btn ${o === e ? "active" : ""}`,
								onClick: () => s(e),
								children: [
									e === "status" && "Status",
									e === "world" && "World",
									e === "function" && "Function"
								]
							}, e))
						}), /* @__PURE__ */ (0, dl.jsxs)("main", {
							className: yt.panelBody,
							children: [
								o === "status" && /* @__PURE__ */ (0, dl.jsx)(To, { onOpenEditor: (e, t = "status") => {
									l(e), d(t);
								} }),
								o === "world" && /* @__PURE__ */ (0, dl.jsx)(zc, {}),
								o === "function" && /* @__PURE__ */ (0, dl.jsx)(ol, {})
							]
						})]
					})
				})]
			}),
			c && /* @__PURE__ */ (0, dl.jsx)(ao, {
				charId: c,
				initialTab: u,
				onClose: () => l(null)
			}),
			f && /* @__PURE__ */ (0, dl.jsx)(Ps, { onClose: () => p(!1) }),
			m && /* @__PURE__ */ (0, dl.jsx)(ec, { onClose: () => h(!1) })
		]
	}) : null;
}
var ul, dl, fl = T((() => {
	ul = /* @__PURE__ */ b(E()), xe(), bt(), Ge(), Oo(), so(), Is(), nc(), Hc(), cl(), dl = O();
})), pl, ml, hl, gl = T((() => {
	pl = /* @__PURE__ */ b(E()), ml = O(), hl = class extends pl.Component {
		constructor(e) {
			super(e), this.state = {
				hasError: !1,
				error: null
			};
		}
		static getDerivedStateFromError(e) {
			return {
				hasError: !0,
				error: e
			};
		}
		componentDidCatch(e, t) {
			console.error("[RPG Tracker] React UI Component Crashed:", e, t);
		}
		handleReset = () => {
			this.setState({
				hasError: !1,
				error: null
			});
		};
		render() {
			return this.state.hasError ? /* @__PURE__ */ (0, ml.jsxs)("div", {
				style: {
					padding: "16px",
					margin: "10px",
					backgroundColor: "rgba(231, 76, 60, 0.1)",
					border: "1px solid #e74c3c",
					borderRadius: "8px",
					color: "#e74c3c",
					display: "flex",
					flexDirection: "column",
					gap: "10px",
					fontFamily: "inherit",
					pointerEvents: "auto",
					boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
				},
				children: [
					/* @__PURE__ */ (0, ml.jsx)("h3", {
						style: {
							margin: 0,
							fontSize: "13px",
							fontWeight: "bold"
						},
						children: "[Error] RPG Tracker UI Crash"
					}),
					/* @__PURE__ */ (0, ml.jsxs)("p", {
						style: {
							margin: 0,
							fontSize: "11px",
							opacity: .8,
							lineHeight: "1.4"
						},
						children: [
							"A rendering error occurred in this component.",
							/* @__PURE__ */ (0, ml.jsx)("br", {}),
							"Check the console (F12) for details."
						]
					}),
					/* @__PURE__ */ (0, ml.jsx)("button", {
						onClick: this.handleReset,
						style: {
							background: "#e74c3c",
							color: "white",
							border: "none",
							padding: "6px 12px",
							borderRadius: "4px",
							cursor: "pointer",
							fontWeight: "bold",
							fontSize: "11px",
							marginTop: "4px",
							alignSelf: "flex-start"
						},
						children: "Try to Recover"
					})
				]
			}) : this.props.children;
		}
	};
})), _l, vl, yl, bl, xl, Sl, Cl, wl, Tl, El, Dl, Ol, kl, Al, jl, Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Q, Vl = T((() => {
	_l = "_tabContentFadeIn_u5h5k_3", vl = "_tabFadeIn_u5h5k_1", yl = "_section_u5h5k_21", bl = "_sectionTitleRow_u5h5k_35", xl = "_sectionTitle_u5h5k_35", Sl = "_charRow_u5h5k_61", Cl = "_worldRow_u5h5k_83", wl = "_charNameLabel_u5h5k_97", Tl = "_charOptionsRow_u5h5k_117", El = "_worldOptionsContainer_u5h5k_131", Dl = "_worldOptionsRow_u5h5k_147", Ol = "_activeOps_u5h5k_159", kl = "_disabledOps_u5h5k_167", Al = "_checkboxItem_u5h5k_177", jl = "_textarea_u5h5k_193", Ml = "_jsonEditor_u5h5k_229", Nl = "_jsonEditorWritable_u5h5k_261", Pl = "_editorGroupBlock_u5h5k_275", Fl = "_editorGroupTitle_u5h5k_309", Il = "_visualEditorRow_u5h5k_327", Ll = "_visualEditorLabel_u5h5k_341", Rl = "_visualEditorSubLabel_u5h5k_367", zl = "_visualEditorInput_u5h5k_383", Bl = "_visualEditorTextarea_u5h5k_417", Q = {
		tabContentFadeIn: _l,
		tabFadeIn: vl,
		section: yl,
		sectionTitleRow: bl,
		sectionTitle: xl,
		charRow: Sl,
		worldRow: Cl,
		charNameLabel: wl,
		charOptionsRow: Tl,
		worldOptionsContainer: El,
		worldOptionsRow: Dl,
		activeOps: Ol,
		disabledOps: kl,
		checkboxItem: Al,
		textarea: jl,
		jsonEditor: Ml,
		jsonEditorWritable: Nl,
		editorGroupBlock: Pl,
		editorGroupTitle: Fl,
		visualEditorRow: Il,
		visualEditorLabel: Ll,
		visualEditorSubLabel: Rl,
		visualEditorInput: zl,
		visualEditorTextarea: Bl
	};
}));
//#endregion
//#region src/messagetracker/SnapshotCore.js
function Hl(e, t, n) {
	if (!e) return {};
	let r = {}, i = t.world && typeof t.world == "object";
	if ((i ? t.world.selected : t.world) && e.worldState) {
		let n = e.worldState, a = {}, o = i ? t.world.date !== !1 : !0, s = i ? t.world.time !== !1 : !0, c = i ? t.world.weather !== !1 : !0, l = i ? t.world.location !== !1 : !0, u = i ? !!t.world.events : !1;
		o && n.date && (a.date = n.date), s && n.time && (a.time = n.time), c && n.weather && (a.weather = n.weather), l && n.location && (a.location = n.location), u && Array.isArray(n.events) && n.events.length > 0 && (a.events = n.events), Object.keys(a).length > 0 && (r.world = a);
	}
	let a = {};
	return e.characters && Array.isArray(e.characters) && e.characters.forEach((e) => {
		let n = t.chars[e.id];
		if (n && n.selected) {
			let t = {};
			n.status && e.status && Object.keys(e.status).length > 0 && (t.status = e.status), n.profile && e.profile && Object.keys(e.profile).length > 0 && (t.profile = e.profile), n.relations && e.relations && Object.keys(e.relations).length > 0 && (t.relations = e.relations), n.inventory && e.inventory && (t.inventory = e.inventory), n.quests && e.quests && (t.quests = e.quests), Object.keys(t).length > 0 && (a[e.name] = t);
		}
	}), Object.keys(a).length > 0 && (r.chars = a), n && n.trim() !== "" && (r.note = n.trim()), r;
}
function Ul(e) {
	return !e || Object.keys(e).length === 0 ? "" : `\n\n<!-- <rpgmt>${JSON.stringify(e)}</rpgmt> -->`;
}
var Wl = T((() => {}));
//#endregion
//#region src/messagetracker/SnapshotModal.jsx
function Gl() {
	let { trackerData: e, snapshotModalData: t } = he(), n = !!t?.historicalData, [r, i] = (0, Kl.useState)("select"), [a, o] = (0, Kl.useState)({
		world: {
			selected: !1,
			date: !0,
			time: !0,
			weather: !0,
			location: !0,
			events: !1
		},
		chars: {}
	}), [s, c] = (0, Kl.useState)(null), [l, u] = (0, Kl.useState)(""), [d, f] = (0, Kl.useState)(!1), [p, m] = (0, Kl.useState)("{}"), h = t?.historicalData || e;
	(0, Kl.useEffect)(() => {
		if (t?.isOpen && h && h.characters) {
			let e = {};
			h.characters.forEach((t) => {
				e[t.id] = {
					selected: !1,
					status: !1,
					profile: !1,
					relations: !1,
					inventory: !1,
					quests: !1
				};
			});
			let n = {
				selected: !1,
				date: !0,
				time: !0,
				weather: !0,
				location: !0,
				events: !1
			}, r = "", a = JSON.parse(JSON.stringify(h)), s = t.existingPayload;
			s && (s.note && (r = s.note), s.world && (n = {
				selected: !0,
				date: s.world.date !== void 0,
				time: s.world.time !== void 0,
				weather: s.world.weather !== void 0,
				location: s.world.location !== void 0,
				events: s.world.events !== void 0
			}, a.worldState = {
				...a.worldState || {},
				...s.world
			}), s.chars && Object.entries(s.chars).forEach(([t, n]) => {
				let r = a.characters.find((e) => e.name === t);
				r && (e[r.id] = {
					selected: !0,
					status: !!n.status,
					profile: !!n.profile,
					relations: !!n.relations,
					inventory: !!n.inventory,
					quests: !!n.quests
				}, n.status && (r.status = {
					...r.status || {},
					...n.status
				}), n.profile && (r.profile = {
					...r.profile || {},
					...n.profile
				}), n.relations && (r.relations = {
					...r.relations || {},
					...n.relations
				}), n.inventory && (r.inventory = {
					...r.inventory || {},
					...n.inventory
				}), n.quests && (r.quests = {
					...r.quests || {},
					...n.quests
				}));
			})), o({
				world: n,
				chars: e
			}), c(a), u(r), f(!1), i("select");
		}
	}, [
		t?.isOpen,
		h,
		t?.existingPayload
	]);
	let g = (e, t, n, r) => {
		c((i) => {
			if (!i || !i.characters) return i;
			let a = i.characters.map((i) => {
				if (i.id === e) {
					let e = { ...i[t] || {} };
					return e[n] = r, {
						...i,
						[t]: e
					};
				}
				return i;
			});
			return {
				...i,
				characters: a
			};
		});
	}, _ = () => {
		if (window.confirm("Overwrite the editor with the current live sidebar status? This will sync values and reset options.")) {
			let t = JSON.parse(JSON.stringify(e));
			c(t);
			let n = {};
			t.characters.forEach((e) => {
				n[e.id] = {
					selected: !0,
					status: !0,
					profile: !0,
					relations: !0,
					inventory: e.activePlayer,
					quests: e.activePlayer
				};
			}), o({
				world: {
					selected: !0,
					date: !0,
					time: !0,
					weather: !0,
					location: !0,
					events: !0
				},
				chars: n
			}), i("editor");
		}
	}, v = (0, Kl.useMemo)(() => s ? Hl(s, a, l) : {}, [
		s,
		a,
		l
	]);
	if ((0, Kl.useEffect)(() => {
		d || m(JSON.stringify(v, null, 2) || "{}");
	}, [v, d]), !t?.isOpen) return null;
	let y = () => {
		window.RPGBridge && window.RPGBridge.closeSnapshotModal();
	}, b = () => {
		let e = {};
		h && h.characters && h.characters.forEach((t) => {
			e[t.id] = {
				selected: !1,
				status: !1,
				profile: !1,
				relations: !1,
				inventory: !1,
				quests: !1
			};
		}), o({
			world: {
				selected: !1,
				date: !1,
				time: !1,
				weather: !1,
				location: !1,
				events: !1
			},
			chars: e
		}), u("");
	}, x = (e, t) => {
		o((n) => {
			let r = n.world || {
				selected: !1,
				date: !0,
				time: !0,
				weather: !0,
				location: !0,
				events: !1
			};
			return {
				...n,
				world: {
					...r,
					[e]: t
				}
			};
		});
	}, S = (e, t, n) => {
		o((r) => {
			let i = r.chars[e] || {
				selected: !1,
				status: !1,
				profile: !1,
				relations: !1,
				inventory: !1,
				quests: !1
			};
			if (t === "selected" && n) {
				let t = h?.characters?.find((t) => t.id === e), n = t ? t.activePlayer : !1;
				return {
					...r,
					chars: {
						...r.chars,
						[e]: {
							...i,
							selected: !0,
							status: !0,
							profile: !0,
							relations: !0,
							inventory: n,
							quests: n
						}
					}
				};
			}
			return {
				...r,
				chars: {
					...r.chars,
					[e]: {
						...i,
						[t]: n
					}
				}
			};
		});
	};
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "rpg-modal-overlay",
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "rpg-modal-container",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, $.jsxs)("header", {
					className: "rpg-modal-header",
					children: [/* @__PURE__ */ (0, $.jsx)("h4", { children: "Message Tracker" }), /* @__PURE__ */ (0, $.jsx)("button", {
						className: "rpg-modal-close-btn",
						onClick: y,
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)("nav", {
					className: "rpg-tab-nav",
					children: [
						/* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${r === "select" ? "active" : ""}`,
							onClick: () => i("select"),
							children: "Select Targets"
						}),
						/* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${r === "editor" ? "active" : ""}`,
							onClick: () => i("editor"),
							children: "Edit Parameters"
						}),
						/* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							className: `rpg-tab-btn ${r === "preview" ? "active" : ""}`,
							onClick: () => i("preview"),
							children: "Preview JSON"
						})
					]
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "rpg-modal-body",
					children: [
						/* @__PURE__ */ (0, $.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								flexShrink: 0
							},
							children: [/* @__PURE__ */ (0, $.jsx)("div", {
								style: {
									fontSize: "11px",
									opacity: .8,
									fontWeight: "bold"
								},
								children: n ? "Loaded historical state from this turn." : "No historical data found. Using current live data."
							}), /* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								className: "rpg-btn-sm",
								onClick: _,
								title: "Pull values and check options from the active live sidebar tracker panel",
								children: "Copy Live Status"
							})]
						}),
						r === "select" && /* @__PURE__ */ (0, $.jsxs)("div", {
							className: Q.tabContentFadeIn,
							children: [/* @__PURE__ */ (0, $.jsxs)("div", {
								className: Q.section,
								children: [
									/* @__PURE__ */ (0, $.jsxs)("div", {
										className: Q.sectionTitleRow,
										children: [/* @__PURE__ */ (0, $.jsx)("div", {
											className: Q.sectionTitle,
											children: "Entities & Options"
										}), /* @__PURE__ */ (0, $.jsx)("button", {
											type: "button",
											className: "rpg-btn-sm",
											onClick: b,
											title: "Deselect all elements & notes",
											children: "Deselect All"
										})]
									}),
									/* @__PURE__ */ (0, $.jsx)("div", {
										className: `${Q.charRow} ${Q.worldRow}`,
										children: /* @__PURE__ */ (0, $.jsxs)("div", {
											style: {
												display: "flex",
												flexDirection: "column",
												gap: "8px",
												width: "100%"
											},
											children: [/* @__PURE__ */ (0, $.jsxs)("label", {
												className: Q.checkboxItem,
												style: { marginTop: "2px" },
												children: [/* @__PURE__ */ (0, $.jsx)("input", {
													type: "checkbox",
													checked: a.world?.selected || !1,
													onChange: (e) => x("selected", e.target.checked)
												}), /* @__PURE__ */ (0, $.jsx)("span", {
													className: Q.charNameLabel,
													children: "World State"
												})]
											}), /* @__PURE__ */ (0, $.jsxs)("div", {
												className: `${Q.worldOptionsContainer} ${a.world?.selected ? Q.activeOps : Q.disabledOps}`,
												children: [/* @__PURE__ */ (0, $.jsxs)("div", {
													className: Q.worldOptionsRow,
													children: [
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !a.world?.selected,
																checked: a.world?.date ?? !0,
																onChange: (e) => x("date", e.target.checked)
															}), " Date"]
														}),
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !a.world?.selected,
																checked: a.world?.time ?? !0,
																onChange: (e) => x("time", e.target.checked)
															}), " Time"]
														}),
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !a.world?.selected,
																checked: a.world?.weather ?? !0,
																onChange: (e) => x("weather", e.target.checked)
															}), " Weather"]
														})
													]
												}), /* @__PURE__ */ (0, $.jsxs)("div", {
													className: Q.worldOptionsRow,
													style: { marginTop: "4px" },
													children: [/* @__PURE__ */ (0, $.jsxs)("label", {
														className: Q.checkboxItem,
														children: [/* @__PURE__ */ (0, $.jsx)("input", {
															type: "checkbox",
															disabled: !a.world?.selected,
															checked: a.world?.location ?? !0,
															onChange: (e) => x("location", e.target.checked)
														}), " Location"]
													}), /* @__PURE__ */ (0, $.jsxs)("label", {
														className: Q.checkboxItem,
														children: [/* @__PURE__ */ (0, $.jsx)("input", {
															type: "checkbox",
															disabled: !a.world?.selected,
															checked: a.world?.events ?? !1,
															onChange: (e) => x("events", e.target.checked)
														}), " World Events"]
													})]
												})]
											})]
										})
									}),
									h && h.characters?.map((e) => {
										let t = a.chars[e.id] || {};
										return /* @__PURE__ */ (0, $.jsxs)("div", {
											className: Q.charRow,
											style: {
												flexDirection: "column",
												alignItems: "stretch"
											},
											children: [/* @__PURE__ */ (0, $.jsxs)("div", {
												style: {
													display: "flex",
													alignItems: "center",
													width: "100%"
												},
												children: [/* @__PURE__ */ (0, $.jsxs)("label", {
													className: Q.checkboxItem,
													children: [/* @__PURE__ */ (0, $.jsx)("input", {
														type: "checkbox",
														checked: t.selected || !1,
														onChange: (t) => S(e.id, "selected", t.target.checked)
													}), /* @__PURE__ */ (0, $.jsx)("span", {
														className: Q.charNameLabel,
														children: e.name
													})]
												}), /* @__PURE__ */ (0, $.jsxs)("div", {
													className: `${Q.charOptionsRow} ${t.selected ? Q.activeOps : Q.disabledOps}`,
													style: {
														marginLeft: "auto",
														gap: "10px"
													},
													children: [
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !t.selected,
																checked: t.status || !1,
																onChange: (t) => S(e.id, "status", t.target.checked)
															}), " Status"]
														}),
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !t.selected,
																checked: t.profile || !1,
																onChange: (t) => S(e.id, "profile", t.target.checked)
															}), " Profile"]
														}),
														/* @__PURE__ */ (0, $.jsxs)("label", {
															className: Q.checkboxItem,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																disabled: !t.selected,
																checked: t.relations || !1,
																onChange: (t) => S(e.id, "relations", t.target.checked)
															}), " Relations"]
														})
													]
												})]
											}), e.activePlayer && /* @__PURE__ */ (0, $.jsxs)("div", {
												className: `${Q.charOptionsRow} ${t.selected ? Q.activeOps : Q.disabledOps}`,
												style: {
													paddingLeft: "18px",
													marginTop: "4px",
													gap: "10px"
												},
												children: [/* @__PURE__ */ (0, $.jsxs)("label", {
													className: Q.checkboxItem,
													children: [/* @__PURE__ */ (0, $.jsx)("input", {
														type: "checkbox",
														disabled: !t.selected,
														checked: t.inventory || !1,
														onChange: (t) => S(e.id, "inventory", t.target.checked)
													}), " Inventory"]
												}), /* @__PURE__ */ (0, $.jsxs)("label", {
													className: Q.checkboxItem,
													children: [/* @__PURE__ */ (0, $.jsx)("input", {
														type: "checkbox",
														disabled: !t.selected,
														checked: t.quests || !1,
														onChange: (t) => S(e.id, "quests", t.target.checked)
													}), " Quests"]
												})]
											})]
										}, e.id);
									})
								]
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: Q.section,
								style: { marginTop: "12px" },
								children: [/* @__PURE__ */ (0, $.jsx)("div", {
									className: Q.sectionTitle,
									children: "Custom Note (Optional)"
								}), /* @__PURE__ */ (0, $.jsx)("textarea", {
									className: Q.textarea,
									placeholder: "e.g. Received the mysterious key from the merchant.",
									value: l,
									onChange: (e) => u(e.target.value)
								})]
							})]
						}),
						r === "editor" && /* @__PURE__ */ (0, $.jsx)("div", {
							className: Q.tabContentFadeIn,
							children: /* @__PURE__ */ (0, $.jsxs)("div", {
								className: Q.section,
								children: [
									/* @__PURE__ */ (0, $.jsx)("div", {
										className: Q.sectionTitle,
										style: { marginBottom: "8px" },
										children: "Active Values Tuning"
									}),
									a.world?.selected && s?.worldState && /* @__PURE__ */ (0, $.jsxs)("div", {
										className: Q.editorGroupBlock,
										children: [
											/* @__PURE__ */ (0, $.jsx)("div", {
												className: Q.editorGroupTitle,
												children: "World Parameters"
											}),
											a.world.date && /* @__PURE__ */ (0, $.jsxs)("div", {
												className: Q.visualEditorRow,
												children: [/* @__PURE__ */ (0, $.jsx)("span", {
													className: Q.visualEditorLabel,
													children: "Date"
												}), /* @__PURE__ */ (0, $.jsx)("input", {
													type: "text",
													className: Q.visualEditorInput,
													value: s.worldState.date || "",
													onChange: (e) => c((t) => ({
														...t,
														worldState: {
															...t.worldState || {},
															date: e.target.value
														}
													}))
												})]
											}),
											a.world.time && /* @__PURE__ */ (0, $.jsxs)("div", {
												className: Q.visualEditorRow,
												children: [/* @__PURE__ */ (0, $.jsx)("span", {
													className: Q.visualEditorLabel,
													children: "Time"
												}), /* @__PURE__ */ (0, $.jsx)("input", {
													type: "text",
													className: Q.visualEditorInput,
													value: s.worldState.time || "",
													onChange: (e) => c((t) => ({
														...t,
														worldState: {
															...t.worldState || {},
															time: e.target.value
														}
													}))
												})]
											}),
											a.world.weather && /* @__PURE__ */ (0, $.jsxs)("div", {
												className: Q.visualEditorRow,
												children: [/* @__PURE__ */ (0, $.jsx)("span", {
													className: Q.visualEditorLabel,
													children: "Weather"
												}), /* @__PURE__ */ (0, $.jsx)("input", {
													type: "text",
													className: Q.visualEditorInput,
													value: s.worldState.weather || "",
													onChange: (e) => c((t) => ({
														...t,
														worldState: {
															...t.worldState || {},
															weather: e.target.value
														}
													}))
												})]
											}),
											a.world.location && /* @__PURE__ */ (0, $.jsxs)("div", {
												className: Q.visualEditorRow,
												children: [/* @__PURE__ */ (0, $.jsx)("span", {
													className: Q.visualEditorLabel,
													children: "Location"
												}), /* @__PURE__ */ (0, $.jsx)("input", {
													type: "text",
													className: Q.visualEditorInput,
													value: s.worldState.location || "",
													onChange: (e) => c((t) => ({
														...t,
														worldState: {
															...t.worldState || {},
															location: e.target.value
														}
													}))
												})]
											}),
											a.world.events && s.worldState?.events && s.worldState.events.length > 0 && /* @__PURE__ */ (0, $.jsxs)("div", {
												style: {
													display: "flex",
													flexDirection: "column",
													gap: "8px",
													marginTop: "6px",
													borderTop: "1px dashed rgba(255,255,255,0.05)",
													paddingTop: "6px"
												},
												children: [/* @__PURE__ */ (0, $.jsx)("div", {
													className: Q.visualEditorSubLabel,
													children: "Active World Events"
												}), s.worldState.events.map((e, t) => /* @__PURE__ */ (0, $.jsxs)("div", {
													style: {
														display: "flex",
														flexDirection: "column",
														gap: "4px",
														background: "rgba(0,0,0,0.1)",
														padding: "6px",
														borderRadius: "4px"
													},
													children: [/* @__PURE__ */ (0, $.jsxs)("div", {
														className: Q.visualEditorRow,
														children: [/* @__PURE__ */ (0, $.jsxs)("span", {
															className: Q.visualEditorLabel,
															children: ["Event ", t + 1]
														}), /* @__PURE__ */ (0, $.jsx)("input", {
															type: "text",
															className: Q.visualEditorInput,
															value: e.name || "",
															onChange: (n) => {
																let r = [...s.worldState.events || []];
																r[t] = {
																	...e,
																	name: n.target.value
																}, c((e) => ({
																	...e,
																	worldState: {
																		...e.worldState || {},
																		events: r
																	}
																}));
															},
															placeholder: "Event Title..."
														})]
													}), /* @__PURE__ */ (0, $.jsxs)("div", {
														className: Q.visualEditorRow,
														children: [/* @__PURE__ */ (0, $.jsx)("span", {
															className: Q.visualEditorLabel,
															children: "Desc"
														}), /* @__PURE__ */ (0, $.jsx)("textarea", {
															rows: 1,
															className: Q.visualEditorTextarea,
															value: e.desc || "",
															onChange: (n) => {
																let r = [...s.worldState.events || []];
																r[t] = {
																	...e,
																	desc: n.target.value
																}, c((e) => ({
																	...e,
																	worldState: {
																		...e.worldState || {},
																		events: r
																	}
																}));
															},
															placeholder: "Event Description..."
														})]
													})]
												}, e.id || t))]
											})
										]
									}),
									s && s.characters?.map((e) => {
										let t = a.chars[e.id] || {};
										return t.selected ? /* @__PURE__ */ (0, $.jsxs)("div", {
											className: Q.editorGroupBlock,
											children: [
												/* @__PURE__ */ (0, $.jsxs)("div", {
													className: Q.editorGroupTitle,
													children: [e.name, " Parameters"]
												}),
												t.status && e.statusSchema?.map((t) => {
													let n = e.status?.[t.id] ?? "";
													return /* @__PURE__ */ (0, $.jsxs)("div", {
														className: Q.visualEditorRow,
														children: [/* @__PURE__ */ (0, $.jsx)("span", {
															className: Q.visualEditorLabel,
															children: t.name
														}), /* @__PURE__ */ (0, $.jsx)("input", {
															type: t.type === "text" ? "text" : "number",
															className: Q.visualEditorInput,
															value: n,
															onChange: (n) => {
																let r = t.type === "text" ? n.target.value : Number(n.target.value);
																g(e.id, "status", t.id, r);
															}
														})]
													}, t.id);
												}),
												t.profile && Object.keys(e.profile || {}).map((t) => {
													let n = e.profile[t] ?? "";
													return /* @__PURE__ */ (0, $.jsxs)("div", {
														className: Q.visualEditorRow,
														style: { alignItems: "flex-start" },
														children: [/* @__PURE__ */ (0, $.jsx)("span", {
															className: Q.visualEditorLabel,
															style: { marginTop: "5px" },
															children: t
														}), /* @__PURE__ */ (0, $.jsx)("textarea", {
															rows: 1,
															className: Q.visualEditorTextarea,
															value: n,
															onChange: (n) => g(e.id, "profile", t, n.target.value)
														})]
													}, t);
												}),
												t.inventory && e.inventory?.equipment && /* @__PURE__ */ (0, $.jsxs)("div", {
													style: {
														marginTop: "6px",
														borderTop: "1px dashed rgba(255,255,255,0.05)",
														paddingTop: "6px"
													},
													children: [/* @__PURE__ */ (0, $.jsx)("div", {
														className: Q.visualEditorSubLabel,
														children: "Equipment Items"
													}), Object.entries(e.inventory.equipment).map(([t, n]) => /* @__PURE__ */ (0, $.jsxs)("div", {
														className: Q.visualEditorRow,
														children: [/* @__PURE__ */ (0, $.jsxs)("span", {
															className: Q.visualEditorLabel,
															children: [
																"[",
																t,
																"]"
															]
														}), /* @__PURE__ */ (0, $.jsx)("input", {
															type: "text",
															className: Q.visualEditorInput,
															value: n?.name || "",
															onChange: (n) => {
																let r = { ...e.inventory.equipment || {} };
																n.target.value.trim() === "" ? r[t] = null : r[t] = {
																	...r[t] || { id: `item_${Date.now()}` },
																	name: n.target.value
																}, g(e.id, "inventory", "equipment", r);
															},
															placeholder: "Empty"
														})]
													}, t))]
												}),
												t.inventory && e.inventory?.storage && /* @__PURE__ */ (0, $.jsxs)("div", {
													style: {
														marginTop: "6px",
														borderTop: "1px dashed rgba(255,255,255,0.05)",
														paddingTop: "6px"
													},
													children: [/* @__PURE__ */ (0, $.jsx)("div", {
														className: Q.visualEditorSubLabel,
														children: "Storage Container Items"
													}), Object.entries(e.inventory.storage).map(([t, n]) => /* @__PURE__ */ (0, $.jsxs)("div", {
														style: {
															display: "flex",
															flexDirection: "column",
															gap: "4px",
															marginBottom: "6px"
														},
														children: [/* @__PURE__ */ (0, $.jsxs)("div", {
															style: {
																fontSize: "10px",
																opacity: .5,
																fontWeight: "bold"
															},
															children: [t, " items"]
														}), (Array.isArray(n) ? n : []).map((n, r) => /* @__PURE__ */ (0, $.jsxs)("div", {
															className: Q.visualEditorRow,
															children: [/* @__PURE__ */ (0, $.jsx)("input", {
																type: "text",
																className: Q.visualEditorInput,
																style: { flex: 3 },
																value: n.name || "",
																onChange: (n) => {
																	let i = { ...e.inventory.storage || {} }, a = [...i[t] || []];
																	a[r] = {
																		...a[r],
																		name: n.target.value
																	}, i[t] = a, g(e.id, "inventory", "storage", i);
																},
																placeholder: "Item Name"
															}), /* @__PURE__ */ (0, $.jsx)("input", {
																type: "number",
																className: Q.visualEditorInput,
																style: {
																	flex: 1,
																	maxWidth: "60px",
																	textAlign: "center"
																},
																value: n.quantity === void 0 ? 1 : n.quantity,
																onChange: (n) => {
																	let i = { ...e.inventory.storage || {} }, a = [...i[t] || []];
																	a[r] = {
																		...a[r],
																		quantity: Number(n.target.value) || 1
																	}, i[t] = a, g(e.id, "inventory", "storage", i);
																}
															})]
														}, n.id || r))]
													}, t))]
												}),
												t.quests && e.quests && /* @__PURE__ */ (0, $.jsxs)("div", {
													style: {
														marginTop: "6px",
														borderTop: "1px dashed rgba(255,255,255,0.05)",
														paddingTop: "6px",
														display: "flex",
														flexDirection: "column",
														gap: "6px"
													},
													children: [
														/* @__PURE__ */ (0, $.jsx)("div", {
															className: Q.visualEditorSubLabel,
															children: "Quest State"
														}),
														/* @__PURE__ */ (0, $.jsxs)("div", {
															className: Q.visualEditorRow,
															children: [/* @__PURE__ */ (0, $.jsx)("span", {
																className: Q.visualEditorLabel,
																children: "Main Title"
															}), /* @__PURE__ */ (0, $.jsx)("input", {
																type: "text",
																className: Q.visualEditorInput,
																value: e.quests.main?.name || "",
																onChange: (t) => {
																	let n = {
																		...e.quests.main || {},
																		name: t.target.value
																	};
																	g(e.id, "quests", "main", n);
																}
															})]
														}),
														/* @__PURE__ */ (0, $.jsxs)("div", {
															className: Q.visualEditorRow,
															children: [/* @__PURE__ */ (0, $.jsx)("span", {
																className: Q.visualEditorLabel,
																children: "Completed"
															}), /* @__PURE__ */ (0, $.jsx)("input", {
																type: "checkbox",
																checked: e.quests.main?.isCompleted || !1,
																onChange: (t) => {
																	let n = {
																		...e.quests.main || {},
																		isCompleted: t.target.checked
																	};
																	g(e.id, "quests", "main", n);
																}
															})]
														}),
														e.quests.sides && e.quests.sides.length > 0 && /* @__PURE__ */ (0, $.jsxs)("div", {
															style: {
																display: "flex",
																flexDirection: "column",
																gap: "4px",
																marginTop: "4px"
															},
															children: [/* @__PURE__ */ (0, $.jsx)("div", {
																style: {
																	fontSize: "10px",
																	opacity: .5,
																	fontWeight: "bold"
																},
																children: "Side Quests"
															}), e.quests.sides.map((t, n) => /* @__PURE__ */ (0, $.jsxs)("div", {
																className: Q.visualEditorRow,
																children: [/* @__PURE__ */ (0, $.jsx)("input", {
																	type: "text",
																	className: Q.visualEditorInput,
																	style: { flex: 3 },
																	value: t.name || "",
																	onChange: (t) => {
																		let r = [...e.quests.sides || []];
																		r[n] = {
																			...r[n],
																			name: t.target.value
																		}, g(e.id, "quests", "sides", r);
																	},
																	placeholder: "Side Quest Title"
																}), /* @__PURE__ */ (0, $.jsxs)("label", {
																	className: Q.checkboxItem,
																	style: {
																		fontSize: "11px",
																		flex: 1,
																		minWidth: "70px",
																		justifyContent: "center"
																	},
																	children: [/* @__PURE__ */ (0, $.jsx)("input", {
																		type: "checkbox",
																		checked: t.isCompleted || !1,
																		onChange: (t) => {
																			let r = [...e.quests.sides || []];
																			r[n] = {
																				...r[n],
																				isCompleted: t.target.checked
																			}, g(e.id, "quests", "sides", r);
																		}
																	}), " Clear"]
																})]
															}, t.id || n))]
														})
													]
												})
											]
										}, e.id) : null;
									}),
									s && !a.world?.selected && !Object.values(a.chars).some((e) => e.selected) && /* @__PURE__ */ (0, $.jsxs)("div", {
										style: {
											padding: "24px 0",
											opacity: .4,
											fontSize: "12px",
											textAlign: "center"
										},
										children: [
											"No entities are selected.",
											/* @__PURE__ */ (0, $.jsx)("br", {}),
											"Please check entities to edit in 'Select Targets' tab."
										]
									})
								]
							})
						}),
						r === "preview" && /* @__PURE__ */ (0, $.jsx)("div", {
							className: Q.tabContentFadeIn,
							children: /* @__PURE__ */ (0, $.jsxs)("div", {
								className: Q.section,
								children: [/* @__PURE__ */ (0, $.jsxs)("div", {
									style: {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										marginBottom: "8px"
									},
									children: [/* @__PURE__ */ (0, $.jsx)("div", {
										className: Q.sectionTitle,
										style: { margin: 0 },
										children: "Payload Code"
									}), /* @__PURE__ */ (0, $.jsx)("button", {
										type: "button",
										className: `rpg-btn-sm ${d ? "rpg-btn-primary" : ""}`,
										onClick: () => {
											if (d) try {
												JSON.parse(p), f(!1);
											} catch {
												alert("Syntax error inside JSON. Please fix it before locking.");
											}
											else f(!0);
										},
										children: d ? "Lock Data" : "Edit JSON"
									})]
								}), /* @__PURE__ */ (0, $.jsx)("textarea", {
									className: `${Q.jsonEditor} ${d ? Q.jsonEditorWritable : ""}`,
									value: p,
									onChange: (e) => {
										d && m(e.target.value);
									},
									readOnly: !d,
									placeholder: "Select entities in Tab 1 or type custom JSON direct...",
									spellCheck: "false"
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, $.jsxs)("footer", {
					className: "rpg-modal-footer",
					children: [/* @__PURE__ */ (0, $.jsx)("div", { className: "rpg-modal-footer-left" }), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "rpg-modal-footer-right",
						children: [/* @__PURE__ */ (0, $.jsx)("button", {
							className: "rpg-modal-btn",
							onClick: y,
							children: "Cancel"
						}), /* @__PURE__ */ (0, $.jsx)("button", {
							className: "rpg-modal-btn save",
							onClick: () => {
								let e = window.SillyTavern?.getContext?.();
								if (!e || !e.chat) return;
								let n;
								try {
									n = JSON.parse(p);
								} catch {
									alert("Invalid JSON format! Please correct the syntax before saving.");
									return;
								}
								let r = parseInt(t.mesId, 10), i = e.chat.find((t) => String(t.mesId) === String(r) || String(e.chat.indexOf(t)) === String(r));
								if (!i) return;
								let a = /(?:\n\n)?(?:<!--\s*)?(?:(?:<|&lt;)rpgmt(?:>|&gt;)|<div class="rpgmt-data">)[\s\S]*?(?:(?:<|&lt;)\/rpgmt(?:>|&gt;)|<\/div>)(?:\s*-->)?/gi;
								if (Object.keys(n).length === 0) i.mes = i.mes.replace(a, "").trim();
								else {
									let e = Ul(n);
									a.test(i.mes) ? i.mes = i.mes.replace(new RegExp(a.source, "i"), e) : i.mes += e;
								}
								let o = i.swipe_id || 0;
								Array.isArray(i.swipes) && i.swipes.length > o && (i.swipes[o] = i.mes);
								let s = i.swipe_id || 0;
								if (i.swipes && i.swipes.length > 0 && typeof i.mes == "string") {
									let e = i.swipes.findIndex((e) => e === i.mes);
									e !== -1 && (s = e);
								}
								if (i.swipe_info && i.swipe_info[s]?.extra?.rpgTrackerData) {
									let e = i.swipe_info[s].extra.rpgTrackerData;
									n.world && e.worldState && Object.assign(e.worldState, n.world), n.chars && e.characters && Object.entries(n.chars).forEach(([t, n]) => {
										let r = e.characters.find((e) => e.name === t);
										r && (n.status && Object.assign(r.status, n.status), n.profile && Object.assign(r.profile, n.profile), n.relations && (r.relations = {
											...r.relations || {},
											...n.relations
										}), n.inventory && (r.inventory = {
											...r.inventory,
											equipment: {
												...r.inventory?.equipment || {},
												...n.inventory.equipment || {}
											},
											storage: {
												...r.inventory?.storage || {},
												...n.inventory.storage || {}
											}
										}), n.quests && (r.quests = {
											...r.quests,
											main: n.quests.main === void 0 ? r.quests?.main : n.quests.main,
											sides: n.quests.sides === void 0 ? r.quests?.sides : n.quests.sides
										}));
									});
								}
								let c = e.chat.indexOf(i);
								window.RPGBridge && (typeof window.RPGBridge.updateMessageBlock == "function" && window.RPGBridge.updateMessageBlock(c, i), typeof window.RPGBridge.saveChat == "function" && window.RPGBridge.saveChat(), typeof window.RPGBridge.triggerSnapshotRender == "function" && window.RPGBridge.triggerSnapshotRender()), y();
							},
							children: "Attach Tracker"
						})]
					})]
				})
			]
		})
	});
}
var Kl, $, ql = T((() => {
	Kl = /* @__PURE__ */ b(E()), xe(), Vl(), Wl(), $ = O();
}));
//#endregion
//#region src/App.jsx
function Jl() {
	let { isEnabled: e, settings: t } = he();
	if ((0, Xl.useEffect)(() => {
		let t = document.getElementById("my-rpg-react-root");
		t && (e ? (t.style.setProperty("display", "block", "important"), t.style.setProperty("background", "transparent", "important"), t.style.setProperty("border", "none", "important"), t.style.setProperty("box-shadow", "none", "important"), t.style.setProperty("padding", "0", "important"), t.style.setProperty("width", "0", "important"), t.style.setProperty("height", "0", "important"), t.style.setProperty("position", "fixed", "important"), t.style.setProperty("top", "0", "important"), t.style.setProperty("left", "0", "important"), t.style.setProperty("pointer-events", "auto", "important")) : t.style.setProperty("display", "none", "important"));
	}, [e]), !e) return null;
	let n = t.theme === "custom";
	return /* @__PURE__ */ (0, Zl.jsxs)("div", {
		style: {
			"--rpg-bg": n && t.customColors?.bg ? t.customColors.bg : "var(--SmartThemeBlurTintColor, var(--bg-color, rgba(26, 26, 46, 0.95)))",
			"--rpg-accent": n && t.customColors?.accent ? t.customColors.accent : "var(--black30a, rgba(0, 0, 0, 0.3))",
			"--rpg-text": n && t.customColors?.text ? t.customColors.text : "var(--SmartThemeBodyColor, var(--text-color, #eaeaea))",
			"--rpg-highlight": n && t.customColors?.highlight ? t.customColors.highlight : "var(--SmartThemeQuoteColor, var(--main-color, #4a9eff))",
			"--rpg-border": n && t.customColors?.border ? t.customColors.border : "var(--SmartThemeBorderColor, var(--border-color, #4a7ba7))",
			pointerEvents: "none",
			width: "100%",
			height: "100%"
		},
		children: [
			/* @__PURE__ */ (0, Zl.jsx)("div", {
				style: { pointerEvents: "auto" },
				children: /* @__PURE__ */ (0, Zl.jsx)(hl, { children: /* @__PURE__ */ (0, Zl.jsx)(Ke, {}) })
			}),
			/* @__PURE__ */ (0, Zl.jsx)("div", {
				style: { pointerEvents: "auto" },
				children: /* @__PURE__ */ (0, Zl.jsx)(hl, { children: /* @__PURE__ */ (0, Zl.jsx)(ll, {}) })
			}),
			/* @__PURE__ */ (0, Zl.jsx)("div", {
				style: { pointerEvents: "auto" },
				children: /* @__PURE__ */ (0, Zl.jsx)(hl, { children: /* @__PURE__ */ (0, Zl.jsx)(Gl, {}) })
			})
		]
	});
}
function Yl() {
	return /* @__PURE__ */ (0, Zl.jsx)(me, { children: /* @__PURE__ */ (0, Zl.jsx)(Jl, {}) });
}
var Xl, Zl, Ql = T((() => {
	Xl = /* @__PURE__ */ b(E()), xe(), Ye(), fl(), gl(), ql(), Zl = O();
})), $l = T((() => {})), eu = T((() => {})), tu = /* @__PURE__ */ m(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? r(e) : typeof define == "function" && define.amd ? define(["exports"], r) : r(n.MobileDragDrop = n.MobileDragDrop || {});
	})(e, function(e) {
		var t = "dnd-poly-", n = [
			"none",
			"copy",
			"copyLink",
			"copyMove",
			"link",
			"linkMove",
			"move",
			"all"
		], r = [
			"none",
			"copy",
			"move",
			"link"
		];
		function i() {
			var e = !1;
			try {
				var t = Object.defineProperty({}, "passive", { get: function() {
					e = !0;
				} });
				window.addEventListener("test", null, t);
			} catch {}
			return e;
		}
		var a = i();
		function o(e) {
			return e && e.tagName;
		}
		function s(e, t, n) {
			n === void 0 && (n = !0), document.addEventListener(e, t, !!a && { passive: n });
		}
		function c(e, t) {
			document.removeEventListener(e, t);
		}
		function l(e, t, n, r) {
			r === void 0 && (r = !1);
			var i = a ? {
				passive: !0,
				capture: r
			} : r;
			return e.addEventListener(t, n, i), { off: function() {
				e.removeEventListener(t, n, i);
			} };
		}
		function u(e) {
			return e.length === 0 ? 0 : e.reduce(function(e, t) {
				return t + e;
			}, 0) / e.length;
		}
		function d(e, t) {
			for (var n = 0; n < e.changedTouches.length; n++) if (e.changedTouches[n].identifier === t) return !0;
			return !1;
		}
		function f(e, t, n) {
			for (var r = [], i = [], a = 0; a < t.touches.length; a++) {
				var o = t.touches[a];
				r.push(o[e + "X"]), i.push(o[e + "Y"]);
			}
			n.x = u(r), n.y = u(i);
		}
		var p = ["", "-webkit-"];
		function m(e, t, n, r, i) {
			var a = t.x, t = t.y;
			r && (a += r.x, t += r.y), (i = i === void 0 || i) && (a -= parseInt(e.offsetWidth, 10) / 2, t -= parseInt(e.offsetHeight, 10) / 2);
			for (var o = "translate3d(" + a + "px," + t + "px, 0)", s = 0; s < p.length; s++) {
				var c = p[s] + "transform";
				e.style[c] = o + " " + n[s];
			}
		}
		var h = (Object.defineProperty(g.prototype, "dropEffect", {
			get: function() {
				return this.t;
			},
			set: function(e) {
				this.i.mode !== 0 && -1 < n.indexOf(e) && (this.t = e);
			},
			enumerable: !1,
			configurable: !0
		}), Object.defineProperty(g.prototype, "types", {
			get: function() {
				if (this.i.mode !== 0) return Object.freeze(this.i.types);
			},
			enumerable: !1,
			configurable: !0
		}), Object.defineProperty(g.prototype, "effectAllowed", {
			get: function() {
				return this.i.effectAllowed;
			},
			set: function(e) {
				this.i.mode === 2 && -1 < n.indexOf(e) && (this.i.effectAllowed = e);
			},
			enumerable: !1,
			configurable: !0
		}), g.prototype.setData = function(e, t) {
			if (this.i.mode === 2) {
				if (-1 < e.indexOf(" ")) throw Error("illegal arg: type contains space");
				this.i.data[e] = t, this.i.types.indexOf(e) === -1 && this.i.types.push(e);
			}
		}, g.prototype.getData = function(e) {
			if (this.i.mode === 1 || this.i.mode === 2) return this.i.data[e] || "";
		}, g.prototype.clearData = function(e) {
			this.i.mode === 2 && (e && this.i.data[e] ? (delete this.i.data[e], -1 < (e = this.i.types.indexOf(e)) && this.i.types.splice(e, 1)) : (this.i.data = {}, this.i.types = []));
		}, g.prototype.setDragImage = function(e, t, n) {
			this.i.mode === 2 && this.h(e, t, n);
		}, g);
		function g(e, t) {
			this.i = e, this.h = t, this.t = r[0];
		}
		function _(e, t) {
			return e ? e === n[0] ? r[0] : e.indexOf(n[1]) === 0 || e === n[7] ? r[1] : e.indexOf(n[4]) === 0 ? r[3] : e === n[6] ? r[2] : r[1] : t.nodeType === 3 && t.tagName === "A" ? r[3] : r[1];
		}
		function v(e, t, n, r, i, a, o) {
			return o === void 0 && (o = null), i = function(t, r, i, a, s, c, l) {
				o === void 0 && (l = null);
				var u = n.changedTouches[0], a = new Event(e, {
					bubbles: !0,
					cancelable: a
				});
				return a.dataTransfer = c, a.relatedTarget = l, a.screenX = u.screenX, a.screenY = u.screenY, a.clientX = u.clientX, a.clientY = u.clientY, a.pageX = u.pageX, a.pageY = u.pageY, t = t.getBoundingClientRect(), a.offsetX = a.clientX - t.left, a.offsetY = a.clientY - t.top, a;
			}(t, 0, 0, a = a === void 0 || a, document.defaultView, i, o), i = !t.dispatchEvent(i), r.mode = 0, i;
		}
		function y(e, t) {
			if (!e || e === n[7]) return t;
			if (t === r[1]) {
				if (e.indexOf(r[1]) === 0) return r[1];
			} else if (t === r[3]) {
				if (e.indexOf(r[3]) === 0 || -1 < e.indexOf("Link")) return r[3];
			} else if (t === r[2] && (e.indexOf(r[2]) === 0 || -1 < e.indexOf("Move"))) return r[2];
			return r[0];
		}
		var b = (x.prototype.o = function() {
			var e = this;
			this.u = 1, this.l = r[0], this.v = {
				data: {},
				effectAllowed: void 0,
				mode: 3,
				types: []
			}, this.p = {
				x: null,
				y: null
			}, this.g = {
				x: null,
				y: null
			};
			var t = this.m;
			if (this.I = new h(this.v, function(n, r, i) {
				t = n, typeof r != "number" && typeof i != "number" || (e.j = {
					x: r || 0,
					y: i || 0
				});
			}), this.v.mode = 2, this.I.dropEffect = r[0], v("dragstart", this.m, this.k, this.v, this.I)) return this.u = 3, this.C(), !1;
			f("page", this.k, this.g);
			var n, i, a = this.S.dragImageSetup(t);
			return this.A = (n = a, p.map(function(e) {
				return e = n.style[e + "transform"], e && e !== "none" ? e.replace(/translate\(\D*\d+[^,]*,\D*\d+[^,]*\)\s*/g, "") : "";
			})), a.style.position = "absolute", a.style.left = "0px", a.style.top = "0px", a.style.zIndex = "999999", a.classList.add("dnd-poly-drag-image"), a.classList.add("dnd-poly-icon"), this.O = a, this.j || (this.S.dragImageOffset ? this.j = {
				x: this.S.dragImageOffset.x,
				y: this.S.dragImageOffset.y
			} : this.S.dragImageCenterOnTouch ? (i = getComputedStyle(t), this.j = {
				x: 0 - parseInt(i.marginLeft, 10),
				y: 0 - parseInt(i.marginTop, 10)
			}) : (a = t.getBoundingClientRect(), i = getComputedStyle(t), this.j = {
				x: a.left - this.M.clientX - parseInt(i.marginLeft, 10) + a.width / 2,
				y: a.top - this.M.clientY - parseInt(i.marginTop, 10) + a.height / 2
			})), m(this.O, this.g, this.A, this.j, this.S.dragImageCenterOnTouch), document.body.appendChild(this.O), this.D = window.setInterval(function() {
				e.F ||= (e.F = !0, e.N(), !1);
			}, this.S.iterationInterval), !0;
		}, x.prototype.C = function() {
			this.D &&= (clearInterval(this.D), null), c("touchmove", this.P), c("touchend", this.T), c("touchcancel", this.T), this.O &&= (this.O.parentNode.removeChild(this.O), null), this.L(this.S, this.k, this.u);
		}, x.prototype._ = function(e) {
			var t = this;
			if (!1 !== d(e, this.M.identifier)) {
				if (this.k = e, this.u === 0) {
					var n = void 0;
					if (this.S.dragStartConditionOverride) try {
						n = this.S.dragStartConditionOverride(e);
					} catch {
						n = !1;
					}
					else n = e.touches.length === 1;
					n ? !0 === this.o() && (this.H.preventDefault(), e.preventDefault()) : this.C();
					return;
				}
				if (e.preventDefault(), f("client", e, this.p), f("page", e, this.g), this.S.dragImageTranslateOverride) try {
					var r = !1;
					if (this.S.dragImageTranslateOverride(e, {
						x: this.p.x,
						y: this.p.y
					}, this.V, function(e, n) {
						t.O && (r = !0, t.p.x += e, t.p.y += n, t.g.x += e, t.g.y += n, m(t.O, t.g, t.A, t.j, t.S.dragImageCenterOnTouch));
					}), r) return;
				} catch {}
				m(this.O, this.g, this.A, this.j, this.S.dragImageCenterOnTouch);
			}
		}, x.prototype.X = function(e) {
			if (!1 !== d(e, this.M.identifier)) {
				if (this.S.dragImageTranslateOverride) try {
					this.S.dragImageTranslateOverride(void 0, void 0, void 0, function() {});
				} catch {}
				this.u === 0 ? this.C() : (e.preventDefault(), this.u = e.type === "touchcancel" ? 3 : 2);
			}
		}, x.prototype.N = function() {
			var e = this, n = this.l;
			this.v.mode = 3, this.I.dropEffect = r[0];
			var i, a, s, c, l, u = v("drag", this.m, this.k, this.v, this.I);
			if (u && (this.l = r[0]), u || this.u === 2 || this.u === 3) return this.Y(this.u) ? (c = this.m, i = this.O, a = this.A, f = function() {
				e.q();
			}, void ((l = getComputedStyle(c)).visibility !== "hidden" && l.display !== "none" ? (i.classList.add("dnd-poly-snapback"), s = getComputedStyle(i), u = parseFloat(s.transitionDuration), isNaN(u) || u === 0 ? f() : ((c = {
				x: (d = c.getBoundingClientRect()).left,
				y: d.top
			}).x += document.body.scrollLeft || document.documentElement.scrollLeft, c.y += document.body.scrollTop || document.documentElement.scrollTop, c.x -= parseInt(l.marginLeft, 10), c.y -= parseInt(l.marginTop, 10), d = parseFloat(s.transitionDelay), d = Math.round(1e3 * (u + d)), m(i, c, a, void 0, !1), setTimeout(f, d))) : f())) : void this.q();
			var d = this.S.elementFromPoint(this.p.x, this.p.y), f = this.B;
			d !== this.V && d !== this.B && (this.V = d, this.B !== null && (this.v.mode = 3, this.I.dropEffect = r[0], v("dragexit", this.B, this.k, this.v, this.I, !1)), this.V === null ? this.B = this.V : (this.v.mode = 3, this.I.dropEffect = _(this.v.effectAllowed, this.m), v("dragenter", this.V, this.k, this.v, this.I) ? (this.B = this.V, this.l = y(this.I.effectAllowed, this.I.dropEffect)) : this.V !== document.body && (this.B = document.body))), f !== this.B && o(f) && (this.v.mode = 3, this.I.dropEffect = r[0], v("dragleave", f, this.k, this.v, this.I, !1, this.B)), o(this.B) && (this.v.mode = 3, this.I.dropEffect = _(this.v.effectAllowed, this.m), !1 === v("dragover", this.B, this.k, this.v, this.I) ? this.l = r[0] : this.l = y(this.I.effectAllowed, this.I.dropEffect)), n !== this.l && this.O.classList.remove(t + n), n = t + this.l, this.O.classList.add(n);
		}, x.prototype.Y = function(e) {
			return e = this.l === r[0] || this.B === null || e === 3, e ? o(this.B) && (this.v.mode = 3, this.I.dropEffect = r[0], v("dragleave", this.B, this.k, this.v, this.I, !1)) : o(this.B) && (this.v.mode = 1, this.I.dropEffect = this.l, !0 === v("drop", this.B, this.k, this.v, this.I) ? this.l = this.I.dropEffect : this.l = r[0]), e;
		}, x.prototype.q = function() {
			this.v.mode = 3, this.I.dropEffect = this.l, v("dragend", this.m, this.k, this.v, this.I, !1), this.u = 2, this.C();
		}, x);
		function x(e, t, n, r) {
			this.H = e, this.S = t, this.m = n, this.L = r, this.u = 0, this.V = null, this.B = null, this.k = e, this.M = e.changedTouches[0], this.P = this._.bind(this), this.T = this.X.bind(this), s("touchmove", this.P, !1), s("touchend", this.T, !1), s("touchcancel", this.T, !1);
		}
		var S, C = {
			iterationInterval: 150,
			tryFindDraggableTarget: function(e) {
				for (var t = 0, n = e.composedPath(); t < n.length; t++) {
					var r = n[t];
					do
						if (!1 !== r.draggable && (!0 === r.draggable || r.getAttribute && r.getAttribute("draggable") === "true")) return r;
					while ((r = r.parentNode) && r !== document.body);
				}
			},
			dragImageSetup: function(e) {
				var t = e.cloneNode(!0);
				return function e(t, n) {
					if (t.nodeType === 1) {
						for (var r, i, a = getComputedStyle(t), o = 0; o < a.length; o++) {
							var s = a[o];
							n.style.setProperty(s, a.getPropertyValue(s), a.getPropertyPriority(s));
						}
						n.style.pointerEvents = "none", n.removeAttribute("id"), n.removeAttribute("class"), n.removeAttribute("draggable"), n.nodeName === "CANVAS" && (r = n, i = (i = t).getContext("2d").getImageData(0, 0, i.width, i.height), r.getContext("2d").putImageData(i, 0, 0));
					}
					if (t.hasChildNodes()) for (o = 0; o < t.childNodes.length; o++) e(t.childNodes[o], n.childNodes[o]);
					(function e(t) {
						if (t instanceof HTMLElement && (t.style.pointerEvents = "none"), t.children && t.children.length) for (var n = 0; n < t.children.length; n++) e(t.children[n]);
						if (t.shadowRoot && t.shadowRoot.children.length) for (n = 0; n < t.shadowRoot.children.length; n++) e(t.shadowRoot.children[n]);
					})(n);
				}(e, t), t;
			},
			elementFromPoint: function(e, t) {
				var n = document.elementFromPoint(e, t);
				if (n) {
					for (; n.shadowRoot;) {
						var r = n.shadowRoot.elementFromPoint(e, t);
						if (r === null || r === n) break;
						n = r;
					}
					return n;
				}
			}
		};
		function w(e) {
			if (!S) {
				var t = C.tryFindDraggableTarget(e);
				if (t) try {
					S = new b(e, C, t, ee);
				} catch (t) {
					throw ee(C, e, 3), t;
				}
			}
		}
		function T(e) {
			function t(e) {
				i.off(), a.off(), o.off(), s.off(), n && n.dispatchEvent(new CustomEvent("dnd-poly-dragstart-cancel", {
					bubbles: !0,
					cancelable: !0
				})), clearTimeout(r);
			}
			var n = e.target;
			n && n.dispatchEvent(new CustomEvent("dnd-poly-dragstart-pending", {
				bubbles: !0,
				cancelable: !0
			}));
			var r = window.setTimeout(function() {
				i.off(), a.off(), o.off(), s.off(), w(e);
			}, C.holdToDrag), i = l(n, "touchend", t), a = l(n, "touchcancel", t), o = l(n, "touchmove", t), s = l(window, "scroll", t, !0);
		}
		function ee(e, t, n) {
			if (n === 0 && e.defaultActionOverride) try {
				e.defaultActionOverride(t), t.defaultPrevented;
			} catch {}
			S = null;
		}
		e.polyfill = function(e) {
			if (e && Object.keys(e).forEach(function(t) {
				C[t] = e[t];
			}), !C.forceApply && (t = (t = !!window.chrome || /chrome/i.test(navigator.userAgent), {
				dragEvents: "ondragstart" in document.documentElement,
				draggable: "draggable" in document.documentElement,
				userAgentSupportingNativeDnD: !(/iPad|iPhone|iPod|Android/.test(navigator.userAgent) || t && "ontouchstart" in document.documentElement)
			}), t.userAgentSupportingNativeDnD && t.draggable && t.dragEvents)) return !1;
			var t;
			return C.holdToDrag ? s("touchstart", T, !1) : s("touchstart", w, !1), !0;
		}, e.supportsPassiveEventListener = i, Object.defineProperty(e, "G", { value: !0 });
	});
})), nu = T((() => {})), ru = /* @__PURE__ */ m((() => {
	var e = /* @__PURE__ */ b(E()), t = /* @__PURE__ */ b(D());
	Ql(), $l(), eu();
	var n = tu();
	nu();
	var r = O();
	(0, n.polyfill)({ dragImageCenterOnTouch: !0 });
	var i = document.getElementById("my-rpg-react-root");
	if (i) try {
		t.createRoot(i).render(/* @__PURE__ */ (0, r.jsx)(e.StrictMode, { children: /* @__PURE__ */ (0, r.jsx)(Yl, {}) }));
	} catch (e) {
		console.error("[RPG Tracker] React rendering error:", e);
	}
}));
//#endregion
export default ru();
