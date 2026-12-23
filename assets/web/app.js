(() => {
  var d1 = Object.create;
  var Rf = Object.defineProperty;
  var r1 = Object.getOwnPropertyDescriptor;
  var s1 = Object.getOwnPropertyNames;
  var b1 = Object.getPrototypeOf,
    p1 = Object.prototype.hasOwnProperty;
  var Va = (t, a) => () => (
    a || t((a = { exports: {} }).exports, a),
    a.exports
  );
  var m1 = (t, a, e, l) => {
    if ((a && typeof a == "object") || typeof a == "function")
      for (let n of s1(a))
        !p1.call(t, n) &&
          n !== e &&
          Rf(t, n, {
            get: () => a[n],
            enumerable: !(l = r1(a, n)) || l.enumerable,
          });
    return t;
  };
  var Kn = (t, a, e) => (
    (e = t != null ? d1(b1(t)) : {}),
    m1(
      a || !t || !t.__esModule
        ? Rf(e, "default", { value: t, enumerable: !0 })
        : e,
      t,
    )
  );
  var Jf = Va((T) => {
    "use strict";
    var Xu = Symbol.for("react.transitional.element"),
      h1 = Symbol.for("react.portal"),
      g1 = Symbol.for("react.fragment"),
      w1 = Symbol.for("react.strict_mode"),
      x1 = Symbol.for("react.profiler"),
      y1 = Symbol.for("react.consumer"),
      v1 = Symbol.for("react.context"),
      z1 = Symbol.for("react.forward_ref"),
      S1 = Symbol.for("react.suspense"),
      A1 = Symbol.for("react.memo"),
      qf = Symbol.for("react.lazy"),
      N1 = Symbol.for("react.activity"),
      Xf = Symbol.iterator;
    function M1(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (Xf && t[Xf]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var Gf = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      kf = Object.assign,
      Qf = {};
    function qe(t, a, e) {
      ((this.props = t),
        (this.context = a),
        (this.refs = Qf),
        (this.updater = e || Gf));
    }
    qe.prototype.isReactComponent = {};
    qe.prototype.setState = function (t, a) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, a, "setState");
    };
    qe.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function Lf() {}
    Lf.prototype = qe.prototype;
    function Yu(t, a, e) {
      ((this.props = t),
        (this.context = a),
        (this.refs = Qf),
        (this.updater = e || Gf));
    }
    var ju = (Yu.prototype = new Lf());
    ju.constructor = Yu;
    kf(ju, qe.prototype);
    ju.isPureReactComponent = !0;
    var Yf = Array.isArray;
    function Ru() {}
    var W = { H: null, A: null, T: null, S: null },
      Zf = Object.prototype.hasOwnProperty;
    function Vu(t, a, e) {
      var l = e.ref;
      return {
        $$typeof: Xu,
        type: t,
        key: a,
        ref: l !== void 0 ? l : null,
        props: e,
      };
    }
    function E1(t, a) {
      return Vu(t.type, a, t.props);
    }
    function qu(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Xu;
    }
    function T1(t) {
      var a = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (e) {
          return a[e];
        })
      );
    }
    var jf = /\/+/g;
    function Du(t, a) {
      return typeof t == "object" && t !== null && t.key != null
        ? T1("" + t.key)
        : a.toString(36);
    }
    function O1(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(Ru, Ru)
              : ((t.status = "pending"),
                t.then(
                  function (a) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = a));
                  },
                  function (a) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = a));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Ve(t, a, e, l, n) {
      var i = typeof t;
      (i === "undefined" || i === "boolean") && (t = null);
      var u = !1;
      if (t === null) u = !0;
      else
        switch (i) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case Xu:
              case h1:
                u = !0;
                break;
              case qf:
                return ((u = t._init), Ve(u(t._payload), a, e, l, n));
            }
        }
      if (u)
        return (
          (n = n(t)),
          (u = l === "" ? "." + Du(t, 0) : l),
          Yf(n)
            ? ((e = ""),
              u != null && (e = u.replace(jf, "$&/") + "/"),
              Ve(n, a, e, "", function (b) {
                return b;
              }))
            : n != null &&
              (qu(n) &&
                (n = E1(
                  n,
                  e +
                    (n.key == null || (t && t.key === n.key)
                      ? ""
                      : ("" + n.key).replace(jf, "$&/") + "/") +
                    u,
                )),
              a.push(n)),
          1
        );
      u = 0;
      var c = l === "" ? "." : l + ":";
      if (Yf(t))
        for (var o = 0; o < t.length; o++)
          ((l = t[o]), (i = c + Du(l, o)), (u += Ve(l, a, e, i, n)));
      else if (((o = M1(t)), typeof o == "function"))
        for (t = o.call(t), o = 0; !(l = t.next()).done;)
          ((l = l.value), (i = c + Du(l, o++)), (u += Ve(l, a, e, i, n)));
      else if (i === "object") {
        if (typeof t.then == "function") return Ve(O1(t), a, e, l, n);
        throw (
          (a = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (a === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : a) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return u;
    }
    function Wn(t, a, e) {
      if (t == null) return t;
      var l = [],
        n = 0;
      return (
        Ve(t, l, "", "", function (i) {
          return a.call(e, i, n++);
        }),
        l
      );
    }
    function C1(t) {
      if (t._status === -1) {
        var a = t._result;
        ((a = a()),
          a.then(
            function (e) {
              (t._status === 0 || t._status === -1) &&
                ((t._status = 1), (t._result = e));
            },
            function (e) {
              (t._status === 0 || t._status === -1) &&
                ((t._status = 2), (t._result = e));
            },
          ),
          t._status === -1 && ((t._status = 0), (t._result = a)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var Vf =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var a = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(a)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      H1 = {
        map: Wn,
        forEach: function (t, a, e) {
          Wn(
            t,
            function () {
              a.apply(this, arguments);
            },
            e,
          );
        },
        count: function (t) {
          var a = 0;
          return (
            Wn(t, function () {
              a++;
            }),
            a
          );
        },
        toArray: function (t) {
          return (
            Wn(t, function (a) {
              return a;
            }) || []
          );
        },
        only: function (t) {
          if (!qu(t))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return t;
        },
      };
    T.Activity = N1;
    T.Children = H1;
    T.Component = qe;
    T.Fragment = g1;
    T.Profiler = x1;
    T.PureComponent = Yu;
    T.StrictMode = w1;
    T.Suspense = S1;
    T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W;
    T.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return W.H.useMemoCache(t);
      },
    };
    T.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    T.cacheSignal = function () {
      return null;
    };
    T.cloneElement = function (t, a, e) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var l = kf({}, t.props),
        n = t.key;
      if (a != null)
        for (i in (a.key !== void 0 && (n = "" + a.key), a))
          !Zf.call(a, i) ||
            i === "key" ||
            i === "__self" ||
            i === "__source" ||
            (i === "ref" && a.ref === void 0) ||
            (l[i] = a[i]);
      var i = arguments.length - 2;
      if (i === 1) l.children = e;
      else if (1 < i) {
        for (var u = Array(i), c = 0; c < i; c++) u[c] = arguments[c + 2];
        l.children = u;
      }
      return Vu(t.type, n, l);
    };
    T.createContext = function (t) {
      return (
        (t = {
          $$typeof: v1,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: y1, _context: t }),
        t
      );
    };
    T.createElement = function (t, a, e) {
      var l,
        n = {},
        i = null;
      if (a != null)
        for (l in (a.key !== void 0 && (i = "" + a.key), a))
          Zf.call(a, l) &&
            l !== "key" &&
            l !== "__self" &&
            l !== "__source" &&
            (n[l] = a[l]);
      var u = arguments.length - 2;
      if (u === 1) n.children = e;
      else if (1 < u) {
        for (var c = Array(u), o = 0; o < u; o++) c[o] = arguments[o + 2];
        n.children = c;
      }
      if (t && t.defaultProps)
        for (l in ((u = t.defaultProps), u)) n[l] === void 0 && (n[l] = u[l]);
      return Vu(t, i, n);
    };
    T.createRef = function () {
      return { current: null };
    };
    T.forwardRef = function (t) {
      return { $$typeof: z1, render: t };
    };
    T.isValidElement = qu;
    T.lazy = function (t) {
      return { $$typeof: qf, _payload: { _status: -1, _result: t }, _init: C1 };
    };
    T.memo = function (t, a) {
      return { $$typeof: A1, type: t, compare: a === void 0 ? null : a };
    };
    T.startTransition = function (t) {
      var a = W.T,
        e = {};
      W.T = e;
      try {
        var l = t(),
          n = W.S;
        (n !== null && n(e, l),
          typeof l == "object" &&
            l !== null &&
            typeof l.then == "function" &&
            l.then(Ru, Vf));
      } catch (i) {
        Vf(i);
      } finally {
        (a !== null && e.types !== null && (a.types = e.types), (W.T = a));
      }
    };
    T.unstable_useCacheRefresh = function () {
      return W.H.useCacheRefresh();
    };
    T.use = function (t) {
      return W.H.use(t);
    };
    T.useActionState = function (t, a, e) {
      return W.H.useActionState(t, a, e);
    };
    T.useCallback = function (t, a) {
      return W.H.useCallback(t, a);
    };
    T.useContext = function (t) {
      return W.H.useContext(t);
    };
    T.useDebugValue = function () {};
    T.useDeferredValue = function (t, a) {
      return W.H.useDeferredValue(t, a);
    };
    T.useEffect = function (t, a) {
      return W.H.useEffect(t, a);
    };
    T.useEffectEvent = function (t) {
      return W.H.useEffectEvent(t);
    };
    T.useId = function () {
      return W.H.useId();
    };
    T.useImperativeHandle = function (t, a, e) {
      return W.H.useImperativeHandle(t, a, e);
    };
    T.useInsertionEffect = function (t, a) {
      return W.H.useInsertionEffect(t, a);
    };
    T.useLayoutEffect = function (t, a) {
      return W.H.useLayoutEffect(t, a);
    };
    T.useMemo = function (t, a) {
      return W.H.useMemo(t, a);
    };
    T.useOptimistic = function (t, a) {
      return W.H.useOptimistic(t, a);
    };
    T.useReducer = function (t, a, e) {
      return W.H.useReducer(t, a, e);
    };
    T.useRef = function (t) {
      return W.H.useRef(t);
    };
    T.useState = function (t) {
      return W.H.useState(t);
    };
    T.useSyncExternalStore = function (t, a, e) {
      return W.H.useSyncExternalStore(t, a, e);
    };
    T.useTransition = function () {
      return W.H.useTransition();
    };
    T.version = "19.2.0";
  });
  var Ge = Va((wh, Kf) => {
    "use strict";
    Kf.exports = Jf();
  });
  var ld = Va((tt) => {
    "use strict";
    function Lu(t, a) {
      var e = t.length;
      t.push(a);
      t: for (; 0 < e;) {
        var l = (e - 1) >>> 1,
          n = t[l];
        if (0 < Fn(n, a)) ((t[l] = a), (t[e] = n), (e = l));
        else break t;
      }
    }
    function oa(t) {
      return t.length === 0 ? null : t[0];
    }
    function Pn(t) {
      if (t.length === 0) return null;
      var a = t[0],
        e = t.pop();
      if (e !== a) {
        t[0] = e;
        t: for (var l = 0, n = t.length, i = n >>> 1; l < i;) {
          var u = 2 * (l + 1) - 1,
            c = t[u],
            o = u + 1,
            b = t[o];
          if (0 > Fn(c, e))
            o < n && 0 > Fn(b, c)
              ? ((t[l] = b), (t[o] = e), (l = o))
              : ((t[l] = c), (t[u] = e), (l = u));
          else if (o < n && 0 > Fn(b, e)) ((t[l] = b), (t[o] = e), (l = o));
          else break t;
        }
      }
      return a;
    }
    function Fn(t, a) {
      var e = t.sortIndex - a.sortIndex;
      return e !== 0 ? e : t.id - a.id;
    }
    tt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Wf = performance),
        (tt.unstable_now = function () {
          return Wf.now();
        }))
      : ((Gu = Date),
        (Ff = Gu.now()),
        (tt.unstable_now = function () {
          return Gu.now() - Ff;
        }));
    var Wf,
      Gu,
      Ff,
      ga = [],
      qa = [],
      U1 = 1,
      Jt = null,
      Nt = 3,
      Zu = !1,
      ql = !1,
      Gl = !1,
      Ju = !1,
      _f = typeof setTimeout == "function" ? setTimeout : null,
      $f = typeof clearTimeout == "function" ? clearTimeout : null,
      If = typeof setImmediate < "u" ? setImmediate : null;
    function In(t) {
      for (var a = oa(qa); a !== null;) {
        if (a.callback === null) Pn(qa);
        else if (a.startTime <= t)
          (Pn(qa), (a.sortIndex = a.expirationTime), Lu(ga, a));
        else break;
        a = oa(qa);
      }
    }
    function Ku(t) {
      if (((Gl = !1), In(t), !ql))
        if (oa(ga) !== null) ((ql = !0), Qe || ((Qe = !0), ke()));
        else {
          var a = oa(qa);
          a !== null && Wu(Ku, a.startTime - t);
        }
    }
    var Qe = !1,
      kl = -1,
      td = 5,
      ad = -1;
    function ed() {
      return Ju ? !0 : !(tt.unstable_now() - ad < td);
    }
    function ku() {
      if (((Ju = !1), Qe)) {
        var t = tt.unstable_now();
        ad = t;
        var a = !0;
        try {
          t: {
            ((ql = !1), Gl && ((Gl = !1), $f(kl), (kl = -1)), (Zu = !0));
            var e = Nt;
            try {
              a: {
                for (
                  In(t), Jt = oa(ga);
                  Jt !== null && !(Jt.expirationTime > t && ed());
                ) {
                  var l = Jt.callback;
                  if (typeof l == "function") {
                    ((Jt.callback = null), (Nt = Jt.priorityLevel));
                    var n = l(Jt.expirationTime <= t);
                    if (((t = tt.unstable_now()), typeof n == "function")) {
                      ((Jt.callback = n), In(t), (a = !0));
                      break a;
                    }
                    (Jt === oa(ga) && Pn(ga), In(t));
                  } else Pn(ga);
                  Jt = oa(ga);
                }
                if (Jt !== null) a = !0;
                else {
                  var i = oa(qa);
                  (i !== null && Wu(Ku, i.startTime - t), (a = !1));
                }
              }
              break t;
            } finally {
              ((Jt = null), (Nt = e), (Zu = !1));
            }
            a = void 0;
          }
        } finally {
          a ? ke() : (Qe = !1);
        }
      }
    }
    var ke;
    typeof If == "function"
      ? (ke = function () {
          If(ku);
        })
      : typeof MessageChannel < "u"
        ? ((Qu = new MessageChannel()),
          (Pf = Qu.port2),
          (Qu.port1.onmessage = ku),
          (ke = function () {
            Pf.postMessage(null);
          }))
        : (ke = function () {
            _f(ku, 0);
          });
    var Qu, Pf;
    function Wu(t, a) {
      kl = _f(function () {
        t(tt.unstable_now());
      }, a);
    }
    tt.unstable_IdlePriority = 5;
    tt.unstable_ImmediatePriority = 1;
    tt.unstable_LowPriority = 4;
    tt.unstable_NormalPriority = 3;
    tt.unstable_Profiling = null;
    tt.unstable_UserBlockingPriority = 2;
    tt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    tt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (td = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    tt.unstable_getCurrentPriorityLevel = function () {
      return Nt;
    };
    tt.unstable_next = function (t) {
      switch (Nt) {
        case 1:
        case 2:
        case 3:
          var a = 3;
          break;
        default:
          a = Nt;
      }
      var e = Nt;
      Nt = a;
      try {
        return t();
      } finally {
        Nt = e;
      }
    };
    tt.unstable_requestPaint = function () {
      Ju = !0;
    };
    tt.unstable_runWithPriority = function (t, a) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var e = Nt;
      Nt = t;
      try {
        return a();
      } finally {
        Nt = e;
      }
    };
    tt.unstable_scheduleCallback = function (t, a, e) {
      var l = tt.unstable_now();
      switch (
        (typeof e == "object" && e !== null
          ? ((e = e.delay), (e = typeof e == "number" && 0 < e ? l + e : l))
          : (e = l),
        t)
      ) {
        case 1:
          var n = -1;
          break;
        case 2:
          n = 250;
          break;
        case 5:
          n = 1073741823;
          break;
        case 4:
          n = 1e4;
          break;
        default:
          n = 5e3;
      }
      return (
        (n = e + n),
        (t = {
          id: U1++,
          callback: a,
          priorityLevel: t,
          startTime: e,
          expirationTime: n,
          sortIndex: -1,
        }),
        e > l
          ? ((t.sortIndex = e),
            Lu(qa, t),
            oa(ga) === null &&
              t === oa(qa) &&
              (Gl ? ($f(kl), (kl = -1)) : (Gl = !0), Wu(Ku, e - l)))
          : ((t.sortIndex = n),
            Lu(ga, t),
            ql || Zu || ((ql = !0), Qe || ((Qe = !0), ke()))),
        t
      );
    };
    tt.unstable_shouldYield = ed;
    tt.unstable_wrapCallback = function (t) {
      var a = Nt;
      return function () {
        var e = Nt;
        Nt = a;
        try {
          return t.apply(this, arguments);
        } finally {
          Nt = e;
        }
      };
    };
  });
  var id = Va((yh, nd) => {
    "use strict";
    nd.exports = ld();
  });
  var cd = Va((Et) => {
    "use strict";
    var B1 = Ge();
    function ud(t) {
      var a = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          a += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        a +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Ga() {}
    var Mt = {
        d: {
          f: Ga,
          r: function () {
            throw Error(ud(522));
          },
          D: Ga,
          C: Ga,
          L: Ga,
          m: Ga,
          X: Ga,
          S: Ga,
          M: Ga,
        },
        p: 0,
        findDOMNode: null,
      },
      D1 = Symbol.for("react.portal");
    function R1(t, a, e) {
      var l =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: D1,
        key: l == null ? null : "" + l,
        children: t,
        containerInfo: a,
        implementation: e,
      };
    }
    var Ql = B1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function _n(t, a) {
      if (t === "font") return "";
      if (typeof a == "string") return a === "use-credentials" ? a : "";
    }
    Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Mt;
    Et.createPortal = function (t, a) {
      var e =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!a || (a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11))
        throw Error(ud(299));
      return R1(t, a, null, e);
    };
    Et.flushSync = function (t) {
      var a = Ql.T,
        e = Mt.p;
      try {
        if (((Ql.T = null), (Mt.p = 2), t)) return t();
      } finally {
        ((Ql.T = a), (Mt.p = e), Mt.d.f());
      }
    };
    Et.preconnect = function (t, a) {
      typeof t == "string" &&
        (a
          ? ((a = a.crossOrigin),
            (a =
              typeof a == "string"
                ? a === "use-credentials"
                  ? a
                  : ""
                : void 0))
          : (a = null),
        Mt.d.C(t, a));
    };
    Et.prefetchDNS = function (t) {
      typeof t == "string" && Mt.d.D(t);
    };
    Et.preinit = function (t, a) {
      if (typeof t == "string" && a && typeof a.as == "string") {
        var e = a.as,
          l = _n(e, a.crossOrigin),
          n = typeof a.integrity == "string" ? a.integrity : void 0,
          i = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
        e === "style"
          ? Mt.d.S(t, typeof a.precedence == "string" ? a.precedence : void 0, {
              crossOrigin: l,
              integrity: n,
              fetchPriority: i,
            })
          : e === "script" &&
            Mt.d.X(t, {
              crossOrigin: l,
              integrity: n,
              fetchPriority: i,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0,
            });
      }
    };
    Et.preinitModule = function (t, a) {
      if (typeof t == "string")
        if (typeof a == "object" && a !== null) {
          if (a.as == null || a.as === "script") {
            var e = _n(a.as, a.crossOrigin);
            Mt.d.M(t, {
              crossOrigin: e,
              integrity: typeof a.integrity == "string" ? a.integrity : void 0,
              nonce: typeof a.nonce == "string" ? a.nonce : void 0,
            });
          }
        } else a == null && Mt.d.M(t);
    };
    Et.preload = function (t, a) {
      if (
        typeof t == "string" &&
        typeof a == "object" &&
        a !== null &&
        typeof a.as == "string"
      ) {
        var e = a.as,
          l = _n(e, a.crossOrigin);
        Mt.d.L(t, e, {
          crossOrigin: l,
          integrity: typeof a.integrity == "string" ? a.integrity : void 0,
          nonce: typeof a.nonce == "string" ? a.nonce : void 0,
          type: typeof a.type == "string" ? a.type : void 0,
          fetchPriority:
            typeof a.fetchPriority == "string" ? a.fetchPriority : void 0,
          referrerPolicy:
            typeof a.referrerPolicy == "string" ? a.referrerPolicy : void 0,
          imageSrcSet:
            typeof a.imageSrcSet == "string" ? a.imageSrcSet : void 0,
          imageSizes: typeof a.imageSizes == "string" ? a.imageSizes : void 0,
          media: typeof a.media == "string" ? a.media : void 0,
        });
      }
    };
    Et.preloadModule = function (t, a) {
      if (typeof t == "string")
        if (a) {
          var e = _n(a.as, a.crossOrigin);
          Mt.d.m(t, {
            as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
            crossOrigin: e,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0,
          });
        } else Mt.d.m(t);
    };
    Et.requestFormReset = function (t) {
      Mt.d.r(t);
    };
    Et.unstable_batchedUpdates = function (t, a) {
      return t(a);
    };
    Et.useFormState = function (t, a, e) {
      return Ql.H.useFormState(t, a, e);
    };
    Et.useFormStatus = function () {
      return Ql.H.useHostTransitionStatus();
    };
    Et.version = "19.2.0";
  });
  var dd = Va((zh, fd) => {
    "use strict";
    function od() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(od);
        } catch (t) {
          console.error(t);
        }
    }
    (od(), (fd.exports = cd()));
  });
  var zb = Va((Su) => {
    "use strict";
    var mt = id(),
      Xr = Ge(),
      X1 = dd();
    function x(t) {
      var a = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        a += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          a += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        a +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Yr(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Cn(t) {
      var a = t,
        e = t;
      if (t.alternate) for (; a.return;) a = a.return;
      else {
        t = a;
        do ((a = t), (a.flags & 4098) !== 0 && (e = a.return), (t = a.return));
        while (t);
      }
      return a.tag === 3 ? e : null;
    }
    function jr(t) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (
          (a === null &&
            ((t = t.alternate), t !== null && (a = t.memoizedState)),
          a !== null)
        )
          return a.dehydrated;
      }
      return null;
    }
    function Vr(t) {
      if (t.tag === 31) {
        var a = t.memoizedState;
        if (
          (a === null &&
            ((t = t.alternate), t !== null && (a = t.memoizedState)),
          a !== null)
        )
          return a.dehydrated;
      }
      return null;
    }
    function rd(t) {
      if (Cn(t) !== t) throw Error(x(188));
    }
    function Y1(t) {
      var a = t.alternate;
      if (!a) {
        if (((a = Cn(t)), a === null)) throw Error(x(188));
        return a !== t ? null : t;
      }
      for (var e = t, l = a; ;) {
        var n = e.return;
        if (n === null) break;
        var i = n.alternate;
        if (i === null) {
          if (((l = n.return), l !== null)) {
            e = l;
            continue;
          }
          break;
        }
        if (n.child === i.child) {
          for (i = n.child; i;) {
            if (i === e) return (rd(n), t);
            if (i === l) return (rd(n), a);
            i = i.sibling;
          }
          throw Error(x(188));
        }
        if (e.return !== l.return) ((e = n), (l = i));
        else {
          for (var u = !1, c = n.child; c;) {
            if (c === e) {
              ((u = !0), (e = n), (l = i));
              break;
            }
            if (c === l) {
              ((u = !0), (l = n), (e = i));
              break;
            }
            c = c.sibling;
          }
          if (!u) {
            for (c = i.child; c;) {
              if (c === e) {
                ((u = !0), (e = i), (l = n));
                break;
              }
              if (c === l) {
                ((u = !0), (l = i), (e = n));
                break;
              }
              c = c.sibling;
            }
            if (!u) throw Error(x(189));
          }
        }
        if (e.alternate !== l) throw Error(x(190));
      }
      if (e.tag !== 3) throw Error(x(188));
      return e.stateNode.current === e ? t : a;
    }
    function qr(t) {
      var a = t.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return t;
      for (t = t.child; t !== null;) {
        if (((a = qr(t)), a !== null)) return a;
        t = t.sibling;
      }
      return null;
    }
    var P = Object.assign,
      j1 = Symbol.for("react.element"),
      $n = Symbol.for("react.transitional.element"),
      Pl = Symbol.for("react.portal"),
      Fe = Symbol.for("react.fragment"),
      Gr = Symbol.for("react.strict_mode"),
      Tc = Symbol.for("react.profiler"),
      kr = Symbol.for("react.consumer"),
      Na = Symbol.for("react.context"),
      Ao = Symbol.for("react.forward_ref"),
      Oc = Symbol.for("react.suspense"),
      Cc = Symbol.for("react.suspense_list"),
      No = Symbol.for("react.memo"),
      ka = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    var Hc = Symbol.for("react.activity");
    Symbol.for("react.legacy_hidden");
    Symbol.for("react.tracing_marker");
    var V1 = Symbol.for("react.memo_cache_sentinel");
    Symbol.for("react.view_transition");
    var sd = Symbol.iterator;
    function Ll(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (sd && t[sd]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var q1 = Symbol.for("react.client.reference");
    function Uc(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === q1 ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Fe:
          return "Fragment";
        case Tc:
          return "Profiler";
        case Gr:
          return "StrictMode";
        case Oc:
          return "Suspense";
        case Cc:
          return "SuspenseList";
        case Hc:
          return "Activity";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case Pl:
            return "Portal";
          case Na:
            return t.displayName || "Context";
          case kr:
            return (t._context.displayName || "Context") + ".Consumer";
          case Ao:
            var a = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = a.displayName || a.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case No:
            return (
              (a = t.displayName || null),
              a !== null ? a : Uc(t.type) || "Memo"
            );
          case ka:
            ((a = t._payload), (t = t._init));
            try {
              return Uc(t(a));
            } catch {}
        }
      return null;
    }
    var _l = Array.isArray,
      N = Xr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      q = X1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ve = { pending: !1, data: null, method: null, action: null },
      Bc = [],
      Ie = -1;
    function ba(t) {
      return { current: t };
    }
    function xt(t) {
      0 > Ie || ((t.current = Bc[Ie]), (Bc[Ie] = null), Ie--);
    }
    function K(t, a) {
      (Ie++, (Bc[Ie] = t.current), (t.current = a));
    }
    var sa = ba(null),
      hn = ba(null),
      $a = ba(null),
      Ui = ba(null);
    function Bi(t, a) {
      switch ((K($a, a), K(hn, t), K(sa, null), a.nodeType)) {
        case 9:
        case 11:
          t = (t = a.documentElement) && (t = t.namespaceURI) ? xr(t) : 0;
          break;
        default:
          if (((t = a.tagName), (a = a.namespaceURI)))
            ((a = xr(a)), (t = ob(a, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (xt(sa), K(sa, t));
    }
    function pl() {
      (xt(sa), xt(hn), xt($a));
    }
    function Dc(t) {
      t.memoizedState !== null && K(Ui, t);
      var a = sa.current,
        e = ob(a, t.type);
      a !== e && (K(hn, t), K(sa, e));
    }
    function Di(t) {
      (hn.current === t && (xt(sa), xt(hn)),
        Ui.current === t && (xt(Ui), (En._currentValue = ve)));
    }
    var Fu, bd;
    function ge(t) {
      if (Fu === void 0)
        try {
          throw Error();
        } catch (e) {
          var a = e.stack.trim().match(/\n( *(at )?)/);
          ((Fu = (a && a[1]) || ""),
            (bd =
              -1 <
              e.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < e.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        Fu +
        t +
        bd
      );
    }
    var Iu = !1;
    function Pu(t, a) {
      if (!t || Iu) return "";
      Iu = !0;
      var e = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function () {
            try {
              if (a) {
                var g = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(g.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(g, []);
                  } catch (h) {
                    var s = h;
                  }
                  Reflect.construct(t, [], g);
                } else {
                  try {
                    g.call();
                  } catch (h) {
                    s = h;
                  }
                  t.call(g.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (h) {
                  s = h;
                }
                (g = t()) &&
                  typeof g.catch == "function" &&
                  g.catch(function () {});
              }
            } catch (h) {
              if (h && s && typeof h.stack == "string")
                return [h.stack, s.stack];
            }
            return [null, null];
          },
        };
        l.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name",
        );
        n &&
          n.configurable &&
          Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var i = l.DetermineComponentFrameRoot(),
          u = i[0],
          c = i[1];
        if (u && c) {
          var o = u.split(`
`),
            b = c.split(`
`);
          for (
            n = l = 0;
            l < o.length && !o[l].includes("DetermineComponentFrameRoot");
          )
            l++;
          for (; n < b.length && !b[n].includes("DetermineComponentFrameRoot");)
            n++;
          if (l === o.length || n === b.length)
            for (
              l = o.length - 1, n = b.length - 1;
              1 <= l && 0 <= n && o[l] !== b[n];
            )
              n--;
          for (; 1 <= l && 0 <= n; l--, n--)
            if (o[l] !== b[n]) {
              if (l !== 1 || n !== 1)
                do
                  if ((l--, n--, 0 > n || o[l] !== b[n])) {
                    var m =
                      `
` + o[l].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        m.includes("<anonymous>") &&
                        (m = m.replace("<anonymous>", t.displayName)),
                      m
                    );
                  }
                while (1 <= l && 0 <= n);
              break;
            }
        }
      } finally {
        ((Iu = !1), (Error.prepareStackTrace = e));
      }
      return (e = t ? t.displayName || t.name : "") ? ge(e) : "";
    }
    function G1(t, a) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return ge(t.type);
        case 16:
          return ge("Lazy");
        case 13:
          return t.child !== a && a !== null
            ? ge("Suspense Fallback")
            : ge("Suspense");
        case 19:
          return ge("SuspenseList");
        case 0:
        case 15:
          return Pu(t.type, !1);
        case 11:
          return Pu(t.type.render, !1);
        case 1:
          return Pu(t.type, !0);
        case 31:
          return ge("Activity");
        default:
          return "";
      }
    }
    function pd(t) {
      try {
        var a = "",
          e = null;
        do ((a += G1(t, e)), (e = t), (t = t.return));
        while (t);
        return a;
      } catch (l) {
        return (
          `
Error generating stack: ` +
          l.message +
          `
` +
          l.stack
        );
      }
    }
    var Rc = Object.prototype.hasOwnProperty,
      Mo = mt.unstable_scheduleCallback,
      _u = mt.unstable_cancelCallback,
      k1 = mt.unstable_shouldYield,
      Q1 = mt.unstable_requestPaint,
      qt = mt.unstable_now,
      L1 = mt.unstable_getCurrentPriorityLevel,
      Qr = mt.unstable_ImmediatePriority,
      Lr = mt.unstable_UserBlockingPriority,
      Ri = mt.unstable_NormalPriority,
      Z1 = mt.unstable_LowPriority,
      Zr = mt.unstable_IdlePriority,
      J1 = mt.log,
      K1 = mt.unstable_setDisableYieldValue,
      Hn = null,
      Gt = null;
    function Wa(t) {
      if (
        (typeof J1 == "function" && K1(t),
        Gt && typeof Gt.setStrictMode == "function")
      )
        try {
          Gt.setStrictMode(Hn, t);
        } catch {}
    }
    var kt = Math.clz32 ? Math.clz32 : I1,
      W1 = Math.log,
      F1 = Math.LN2;
    function I1(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((W1(t) / F1) | 0)) | 0);
    }
    var ti = 256,
      ai = 262144,
      ei = 4194304;
    function we(t) {
      var a = t & 42;
      if (a !== 0) return a;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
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
          return t & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function cu(t, a, e) {
      var l = t.pendingLanes;
      if (l === 0) return 0;
      var n = 0,
        i = t.suspendedLanes,
        u = t.pingedLanes;
      t = t.warmLanes;
      var c = l & 134217727;
      return (
        c !== 0
          ? ((l = c & ~i),
            l !== 0
              ? (n = we(l))
              : ((u &= c),
                u !== 0
                  ? (n = we(u))
                  : e || ((e = c & ~t), e !== 0 && (n = we(e)))))
          : ((c = l & ~i),
            c !== 0
              ? (n = we(c))
              : u !== 0
                ? (n = we(u))
                : e || ((e = l & ~t), e !== 0 && (n = we(e)))),
        n === 0
          ? 0
          : a !== 0 &&
              a !== n &&
              (a & i) === 0 &&
              ((i = n & -n),
              (e = a & -a),
              i >= e || (i === 32 && (e & 4194048) !== 0))
            ? a
            : n
      );
    }
    function Un(t, a) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & a) === 0;
    }
    function P1(t, a) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return a + 250;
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
        case 2097152:
          return a + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Jr() {
      var t = ei;
      return ((ei <<= 1), (ei & 62914560) === 0 && (ei = 4194304), t);
    }
    function $u(t) {
      for (var a = [], e = 0; 31 > e; e++) a.push(t);
      return a;
    }
    function Bn(t, a) {
      ((t.pendingLanes |= a),
        a !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function _1(t, a, e, l, n, i) {
      var u = t.pendingLanes;
      ((t.pendingLanes = e),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= e),
        (t.entangledLanes &= e),
        (t.errorRecoveryDisabledLanes &= e),
        (t.shellSuspendCounter = 0));
      var c = t.entanglements,
        o = t.expirationTimes,
        b = t.hiddenUpdates;
      for (e = u & ~e; 0 < e;) {
        var m = 31 - kt(e),
          g = 1 << m;
        ((c[m] = 0), (o[m] = -1));
        var s = b[m];
        if (s !== null)
          for (b[m] = null, m = 0; m < s.length; m++) {
            var h = s[m];
            h !== null && (h.lane &= -536870913);
          }
        e &= ~g;
      }
      (l !== 0 && Kr(t, l, 0),
        i !== 0 &&
          n === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= i & ~(u & ~a)));
    }
    function Kr(t, a, e) {
      ((t.pendingLanes |= a), (t.suspendedLanes &= ~a));
      var l = 31 - kt(a);
      ((t.entangledLanes |= a),
        (t.entanglements[l] = t.entanglements[l] | 1073741824 | (e & 261930)));
    }
    function Wr(t, a) {
      var e = (t.entangledLanes |= a);
      for (t = t.entanglements; e;) {
        var l = 31 - kt(e),
          n = 1 << l;
        ((n & a) | (t[l] & a) && (t[l] |= a), (e &= ~n));
      }
    }
    function Fr(t, a) {
      var e = a & -a;
      return (
        (e = (e & 42) !== 0 ? 1 : Eo(e)),
        (e & (t.suspendedLanes | a)) !== 0 ? 0 : e
      );
    }
    function Eo(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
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
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function To(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function Ir() {
      var t = q.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : xb(t.type));
    }
    function md(t, a) {
      var e = q.p;
      try {
        return ((q.p = t), a());
      } finally {
        q.p = e;
      }
    }
    var se = Math.random().toString(36).slice(2),
      vt = "__reactFiber$" + se,
      Dt = "__reactProps$" + se,
      Nl = "__reactContainer$" + se,
      Xc = "__reactEvents$" + se,
      $1 = "__reactListeners$" + se,
      tp = "__reactHandles$" + se,
      hd = "__reactResources$" + se,
      Dn = "__reactMarker$" + se;
    function Oo(t) {
      (delete t[vt], delete t[Dt], delete t[Xc], delete t[$1], delete t[tp]);
    }
    function Pe(t) {
      var a = t[vt];
      if (a) return a;
      for (var e = t.parentNode; e;) {
        if ((a = e[Nl] || e[vt])) {
          if (
            ((e = a.alternate),
            a.child !== null || (e !== null && e.child !== null))
          )
            for (t = Ar(t); t !== null;) {
              if ((e = t[vt])) return e;
              t = Ar(t);
            }
          return a;
        }
        ((t = e), (e = t.parentNode));
      }
      return null;
    }
    function Ml(t) {
      if ((t = t[vt] || t[Nl])) {
        var a = t.tag;
        if (
          a === 5 ||
          a === 6 ||
          a === 13 ||
          a === 31 ||
          a === 26 ||
          a === 27 ||
          a === 3
        )
          return t;
      }
      return null;
    }
    function $l(t) {
      var a = t.tag;
      if (a === 5 || a === 26 || a === 27 || a === 6) return t.stateNode;
      throw Error(x(33));
    }
    function cl(t) {
      var a = t[hd];
      return (
        a ||
          (a = t[hd] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        a
      );
    }
    function wt(t) {
      t[Dn] = !0;
    }
    var Pr = new Set(),
      _r = {};
    function He(t, a) {
      (ml(t, a), ml(t + "Capture", a));
    }
    function ml(t, a) {
      for (_r[t] = a, t = 0; t < a.length; t++) Pr.add(a[t]);
    }
    var ap = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      gd = {},
      wd = {};
    function ep(t) {
      return Rc.call(wd, t)
        ? !0
        : Rc.call(gd, t)
          ? !1
          : ap.test(t)
            ? (wd[t] = !0)
            : ((gd[t] = !0), !1);
    }
    function gi(t, a, e) {
      if (ep(a))
        if (e === null) t.removeAttribute(a);
        else {
          switch (typeof e) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(a);
              return;
            case "boolean":
              var l = a.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                t.removeAttribute(a);
                return;
              }
          }
          t.setAttribute(a, "" + e);
        }
    }
    function li(t, a, e) {
      if (e === null) t.removeAttribute(a);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(a);
            return;
        }
        t.setAttribute(a, "" + e);
      }
    }
    function wa(t, a, e, l) {
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttributeNS(a, e, "" + l);
      }
    }
    function Wt(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function $r(t) {
      var a = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (a === "checkbox" || a === "radio")
      );
    }
    function lp(t, a, e) {
      var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, a);
      if (
        !t.hasOwnProperty(a) &&
        typeof l < "u" &&
        typeof l.get == "function" &&
        typeof l.set == "function"
      ) {
        var n = l.get,
          i = l.set;
        return (
          Object.defineProperty(t, a, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (u) {
              ((e = "" + u), i.call(this, u));
            },
          }),
          Object.defineProperty(t, a, { enumerable: l.enumerable }),
          {
            getValue: function () {
              return e;
            },
            setValue: function (u) {
              e = "" + u;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[a]);
            },
          }
        );
      }
    }
    function Yc(t) {
      if (!t._valueTracker) {
        var a = $r(t) ? "checked" : "value";
        t._valueTracker = lp(t, a, "" + t[a]);
      }
    }
    function ts(t) {
      if (!t) return !1;
      var a = t._valueTracker;
      if (!a) return !0;
      var e = a.getValue(),
        l = "";
      return (
        t && (l = $r(t) ? (t.checked ? "true" : "false") : t.value),
        (t = l),
        t !== e ? (a.setValue(t), !0) : !1
      );
    }
    function Xi(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    var np = /[\n"\\]/g;
    function Pt(t) {
      return t.replace(np, function (a) {
        return "\\" + a.charCodeAt(0).toString(16) + " ";
      });
    }
    function jc(t, a, e, l, n, i, u, c) {
      ((t.name = ""),
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean"
          ? (t.type = u)
          : t.removeAttribute("type"),
        a != null
          ? u === "number"
            ? ((a === 0 && t.value === "") || t.value != a) &&
              (t.value = "" + Wt(a))
            : t.value !== "" + Wt(a) && (t.value = "" + Wt(a))
          : (u !== "submit" && u !== "reset") || t.removeAttribute("value"),
        a != null
          ? Vc(t, u, Wt(a))
          : e != null
            ? Vc(t, u, Wt(e))
            : l != null && t.removeAttribute("value"),
        n == null && i != null && (t.defaultChecked = !!i),
        n != null &&
          (t.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean"
          ? (t.name = "" + Wt(c))
          : t.removeAttribute("name"));
    }
    function as(t, a, e, l, n, i, u, c) {
      if (
        (i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (t.type = i),
        a != null || e != null)
      ) {
        if (!((i !== "submit" && i !== "reset") || a != null)) {
          Yc(t);
          return;
        }
        ((e = e != null ? "" + Wt(e) : ""),
          (a = a != null ? "" + Wt(a) : e),
          c || a === t.value || (t.value = a),
          (t.defaultValue = a));
      }
      ((l = l ?? n),
        (l = typeof l != "function" && typeof l != "symbol" && !!l),
        (t.checked = c ? t.checked : !!l),
        (t.defaultChecked = !!l),
        u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.name = u),
        Yc(t));
    }
    function Vc(t, a, e) {
      (a === "number" && Xi(t.ownerDocument) === t) ||
        t.defaultValue === "" + e ||
        (t.defaultValue = "" + e);
    }
    function ol(t, a, e, l) {
      if (((t = t.options), a)) {
        a = {};
        for (var n = 0; n < e.length; n++) a["$" + e[n]] = !0;
        for (e = 0; e < t.length; e++)
          ((n = a.hasOwnProperty("$" + t[e].value)),
            t[e].selected !== n && (t[e].selected = n),
            n && l && (t[e].defaultSelected = !0));
      } else {
        for (e = "" + Wt(e), a = null, n = 0; n < t.length; n++) {
          if (t[n].value === e) {
            ((t[n].selected = !0), l && (t[n].defaultSelected = !0));
            return;
          }
          a !== null || t[n].disabled || (a = t[n]);
        }
        a !== null && (a.selected = !0);
      }
    }
    function es(t, a, e) {
      if (
        a != null &&
        ((a = "" + Wt(a)), a !== t.value && (t.value = a), e == null)
      ) {
        t.defaultValue !== a && (t.defaultValue = a);
        return;
      }
      t.defaultValue = e != null ? "" + Wt(e) : "";
    }
    function ls(t, a, e, l) {
      if (a == null) {
        if (l != null) {
          if (e != null) throw Error(x(92));
          if (_l(l)) {
            if (1 < l.length) throw Error(x(93));
            l = l[0];
          }
          e = l;
        }
        (e == null && (e = ""), (a = e));
      }
      ((e = Wt(a)),
        (t.defaultValue = e),
        (l = t.textContent),
        l === e && l !== "" && l !== null && (t.value = l),
        Yc(t));
    }
    function hl(t, a) {
      if (a) {
        var e = t.firstChild;
        if (e && e === t.lastChild && e.nodeType === 3) {
          e.nodeValue = a;
          return;
        }
      }
      t.textContent = a;
    }
    var ip = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function xd(t, a, e) {
      var l = a.indexOf("--") === 0;
      e == null || typeof e == "boolean" || e === ""
        ? l
          ? t.setProperty(a, "")
          : a === "float"
            ? (t.cssFloat = "")
            : (t[a] = "")
        : l
          ? t.setProperty(a, e)
          : typeof e != "number" || e === 0 || ip.has(a)
            ? a === "float"
              ? (t.cssFloat = e)
              : (t[a] = ("" + e).trim())
            : (t[a] = e + "px");
    }
    function ns(t, a, e) {
      if (a != null && typeof a != "object") throw Error(x(62));
      if (((t = t.style), e != null)) {
        for (var l in e)
          !e.hasOwnProperty(l) ||
            (a != null && a.hasOwnProperty(l)) ||
            (l.indexOf("--") === 0
              ? t.setProperty(l, "")
              : l === "float"
                ? (t.cssFloat = "")
                : (t[l] = ""));
        for (var n in a)
          ((l = a[n]), a.hasOwnProperty(n) && e[n] !== l && xd(t, n, l));
      } else for (var i in a) a.hasOwnProperty(i) && xd(t, i, a[i]);
    }
    function Co(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var up = new Map([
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
        ["xHeight", "x-height"],
      ]),
      cp =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function wi(t) {
      return cp.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function Ma() {}
    var qc = null;
    function Ho(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var _e = null,
      fl = null;
    function yd(t) {
      var a = Ml(t);
      if (a && (t = a.stateNode)) {
        var e = t[Dt] || null;
        t: switch (((t = a.stateNode), a.type)) {
          case "input":
            if (
              (jc(
                t,
                e.value,
                e.defaultValue,
                e.defaultValue,
                e.checked,
                e.defaultChecked,
                e.type,
                e.name,
              ),
              (a = e.name),
              e.type === "radio" && a != null)
            ) {
              for (e = t; e.parentNode;) e = e.parentNode;
              for (
                e = e.querySelectorAll(
                  'input[name="' + Pt("" + a) + '"][type="radio"]',
                ),
                  a = 0;
                a < e.length;
                a++
              ) {
                var l = e[a];
                if (l !== t && l.form === t.form) {
                  var n = l[Dt] || null;
                  if (!n) throw Error(x(90));
                  jc(
                    l,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name,
                  );
                }
              }
              for (a = 0; a < e.length; a++)
                ((l = e[a]), l.form === t.form && ts(l));
            }
            break t;
          case "textarea":
            es(t, e.value, e.defaultValue);
            break t;
          case "select":
            ((a = e.value), a != null && ol(t, !!e.multiple, a, !1));
        }
      }
    }
    var tc = !1;
    function is(t, a, e) {
      if (tc) return t(a, e);
      tc = !0;
      try {
        var l = t(a);
        return l;
      } finally {
        if (
          ((tc = !1),
          (_e !== null || fl !== null) &&
            (xu(), _e && ((a = _e), (t = fl), (fl = _e = null), yd(a), t)))
        )
          for (a = 0; a < t.length; a++) yd(t[a]);
      }
    }
    function gn(t, a) {
      var e = t.stateNode;
      if (e === null) return null;
      var l = e[Dt] || null;
      if (l === null) return null;
      e = l[a];
      t: switch (a) {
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
          ((l = !l.disabled) ||
            ((t = t.type),
            (l = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !l));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (e && typeof e != "function") throw Error(x(231, a, typeof e));
      return e;
    }
    var Ha = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Gc = !1;
    if (Ha)
      try {
        ((Le = {}),
          Object.defineProperty(Le, "passive", {
            get: function () {
              Gc = !0;
            },
          }),
          window.addEventListener("test", Le, Le),
          window.removeEventListener("test", Le, Le));
      } catch {
        Gc = !1;
      }
    var Le,
      Fa = null,
      Uo = null,
      xi = null;
    function us() {
      if (xi) return xi;
      var t,
        a = Uo,
        e = a.length,
        l,
        n = "value" in Fa ? Fa.value : Fa.textContent,
        i = n.length;
      for (t = 0; t < e && a[t] === n[t]; t++);
      var u = e - t;
      for (l = 1; l <= u && a[e - l] === n[i - l]; l++);
      return (xi = n.slice(t, 1 < l ? 1 - l : void 0));
    }
    function yi(t) {
      var a = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && a === 13 && (t = 13))
          : (t = a),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function ni() {
      return !0;
    }
    function vd() {
      return !1;
    }
    function Rt(t) {
      function a(e, l, n, i, u) {
        ((this._reactName = e),
          (this._targetInst = n),
          (this.type = l),
          (this.nativeEvent = i),
          (this.target = u),
          (this.currentTarget = null));
        for (var c in t)
          t.hasOwnProperty(c) && ((e = t[c]), (this[c] = e ? e(i) : i[c]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented != null
              ? i.defaultPrevented
              : i.returnValue === !1
          )
            ? ni
            : vd),
          (this.isPropagationStopped = vd),
          this
        );
      }
      return (
        P(a.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != "unknown" && (e.returnValue = !1),
              (this.isDefaultPrevented = ni));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
              (this.isPropagationStopped = ni));
          },
          persist: function () {},
          isPersistent: ni,
        }),
        a
      );
    }
    var Ue = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      ou = Rt(Ue),
      Rn = P({}, Ue, { view: 0, detail: 0 }),
      op = Rt(Rn),
      ac,
      ec,
      Zl,
      fu = P({}, Rn, {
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
        getModifierState: Bo,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== Zl &&
                (Zl && t.type === "mousemove"
                  ? ((ac = t.screenX - Zl.screenX),
                    (ec = t.screenY - Zl.screenY))
                  : (ec = ac = 0),
                (Zl = t)),
              ac);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : ec;
        },
      }),
      zd = Rt(fu),
      fp = P({}, fu, { dataTransfer: 0 }),
      dp = Rt(fp),
      rp = P({}, Rn, { relatedTarget: 0 }),
      lc = Rt(rp),
      sp = P({}, Ue, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      bp = Rt(sp),
      pp = P({}, Ue, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      mp = Rt(pp),
      hp = P({}, Ue, { data: 0 }),
      Sd = Rt(hp),
      gp = {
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
        MozPrintableKey: "Unidentified",
      },
      wp = {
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
        224: "Meta",
      },
      xp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function yp(t) {
      var a = this.nativeEvent;
      return a.getModifierState
        ? a.getModifierState(t)
        : (t = xp[t])
          ? !!a[t]
          : !1;
    }
    function Bo() {
      return yp;
    }
    var vp = P({}, Rn, {
        key: function (t) {
          if (t.key) {
            var a = gp[t.key] || t.key;
            if (a !== "Unidentified") return a;
          }
          return t.type === "keypress"
            ? ((t = yi(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? wp[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Bo,
        charCode: function (t) {
          return t.type === "keypress" ? yi(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? yi(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      zp = Rt(vp),
      Sp = P({}, fu, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      Ad = Rt(Sp),
      Ap = P({}, Rn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Bo,
      }),
      Np = Rt(Ap),
      Mp = P({}, Ue, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Ep = Rt(Mp),
      Tp = P({}, fu, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      Op = Rt(Tp),
      Cp = P({}, Ue, { newState: 0, oldState: 0 }),
      Hp = Rt(Cp),
      Up = [9, 13, 27, 32],
      Do = Ha && "CompositionEvent" in window,
      en = null;
    Ha && "documentMode" in document && (en = document.documentMode);
    var Bp = Ha && "TextEvent" in window && !en,
      cs = Ha && (!Do || (en && 8 < en && 11 >= en)),
      Nd = " ",
      Md = !1;
    function os(t, a) {
      switch (t) {
        case "keyup":
          return Up.indexOf(a.keyCode) !== -1;
        case "keydown":
          return a.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function fs(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var $e = !1;
    function Dp(t, a) {
      switch (t) {
        case "compositionend":
          return fs(a);
        case "keypress":
          return a.which !== 32 ? null : ((Md = !0), Nd);
        case "textInput":
          return ((t = a.data), t === Nd && Md ? null : t);
        default:
          return null;
      }
    }
    function Rp(t, a) {
      if ($e)
        return t === "compositionend" || (!Do && os(t, a))
          ? ((t = us()), (xi = Uo = Fa = null), ($e = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(a.ctrlKey || a.altKey || a.metaKey) ||
            (a.ctrlKey && a.altKey)
          ) {
            if (a.char && 1 < a.char.length) return a.char;
            if (a.which) return String.fromCharCode(a.which);
          }
          return null;
        case "compositionend":
          return cs && a.locale !== "ko" ? null : a.data;
        default:
          return null;
      }
    }
    var Xp = {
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
      week: !0,
    };
    function Ed(t) {
      var a = t && t.nodeName && t.nodeName.toLowerCase();
      return a === "input" ? !!Xp[t.type] : a === "textarea";
    }
    function ds(t, a, e, l) {
      (_e ? (fl ? fl.push(l) : (fl = [l])) : (_e = l),
        (a = tu(a, "onChange")),
        0 < a.length &&
          ((e = new ou("onChange", "change", null, e, l)),
          t.push({ event: e, listeners: a })));
    }
    var ln = null,
      wn = null;
    function Yp(t) {
      ib(t, 0);
    }
    function du(t) {
      var a = $l(t);
      if (ts(a)) return t;
    }
    function Td(t, a) {
      if (t === "change") return a;
    }
    var rs = !1;
    Ha &&
      (Ha
        ? ((ui = "oninput" in document),
          ui ||
            ((nc = document.createElement("div")),
            nc.setAttribute("oninput", "return;"),
            (ui = typeof nc.oninput == "function")),
          (ii = ui))
        : (ii = !1),
      (rs = ii && (!document.documentMode || 9 < document.documentMode)));
    var ii, ui, nc;
    function Od() {
      ln && (ln.detachEvent("onpropertychange", ss), (wn = ln = null));
    }
    function ss(t) {
      if (t.propertyName === "value" && du(wn)) {
        var a = [];
        (ds(a, wn, t, Ho(t)), is(Yp, a));
      }
    }
    function jp(t, a, e) {
      t === "focusin"
        ? (Od(), (ln = a), (wn = e), ln.attachEvent("onpropertychange", ss))
        : t === "focusout" && Od();
    }
    function Vp(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return du(wn);
    }
    function qp(t, a) {
      if (t === "click") return du(a);
    }
    function Gp(t, a) {
      if (t === "input" || t === "change") return du(a);
    }
    function kp(t, a) {
      return (t === a && (t !== 0 || 1 / t === 1 / a)) || (t !== t && a !== a);
    }
    var Lt = typeof Object.is == "function" ? Object.is : kp;
    function xn(t, a) {
      if (Lt(t, a)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof a != "object" ||
        a === null
      )
        return !1;
      var e = Object.keys(t),
        l = Object.keys(a);
      if (e.length !== l.length) return !1;
      for (l = 0; l < e.length; l++) {
        var n = e[l];
        if (!Rc.call(a, n) || !Lt(t[n], a[n])) return !1;
      }
      return !0;
    }
    function Cd(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t;
    }
    function Hd(t, a) {
      var e = Cd(t);
      t = 0;
      for (var l; e;) {
        if (e.nodeType === 3) {
          if (((l = t + e.textContent.length), t <= a && l >= a))
            return { node: e, offset: a - t };
          t = l;
        }
        t: {
          for (; e;) {
            if (e.nextSibling) {
              e = e.nextSibling;
              break t;
            }
            e = e.parentNode;
          }
          e = void 0;
        }
        e = Cd(e);
      }
    }
    function bs(t, a) {
      return t && a
        ? t === a
          ? !0
          : t && t.nodeType === 3
            ? !1
            : a && a.nodeType === 3
              ? bs(t, a.parentNode)
              : "contains" in t
                ? t.contains(a)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(a) & 16)
                  : !1
        : !1;
    }
    function ps(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var a = Xi(t.document); a instanceof t.HTMLIFrameElement;) {
        try {
          var e = typeof a.contentWindow.location.href == "string";
        } catch {
          e = !1;
        }
        if (e) t = a.contentWindow;
        else break;
        a = Xi(t.document);
      }
      return a;
    }
    function Ro(t) {
      var a = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        a &&
        ((a === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          a === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var Qp = Ha && "documentMode" in document && 11 >= document.documentMode,
      tl = null,
      kc = null,
      nn = null,
      Qc = !1;
    function Ud(t, a, e) {
      var l =
        e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
      Qc ||
        tl == null ||
        tl !== Xi(l) ||
        ((l = tl),
        "selectionStart" in l && Ro(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
              (l.ownerDocument && l.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (nn && xn(nn, l)) ||
          ((nn = l),
          (l = tu(kc, "onSelect")),
          0 < l.length &&
            ((a = new ou("onSelect", "select", null, a, e)),
            t.push({ event: a, listeners: l }),
            (a.target = tl))));
    }
    function he(t, a) {
      var e = {};
      return (
        (e[t.toLowerCase()] = a.toLowerCase()),
        (e["Webkit" + t] = "webkit" + a),
        (e["Moz" + t] = "moz" + a),
        e
      );
    }
    var al = {
        animationend: he("Animation", "AnimationEnd"),
        animationiteration: he("Animation", "AnimationIteration"),
        animationstart: he("Animation", "AnimationStart"),
        transitionrun: he("Transition", "TransitionRun"),
        transitionstart: he("Transition", "TransitionStart"),
        transitioncancel: he("Transition", "TransitionCancel"),
        transitionend: he("Transition", "TransitionEnd"),
      },
      ic = {},
      ms = {};
    Ha &&
      ((ms = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete al.animationend.animation,
        delete al.animationiteration.animation,
        delete al.animationstart.animation),
      "TransitionEvent" in window || delete al.transitionend.transition);
    function Be(t) {
      if (ic[t]) return ic[t];
      if (!al[t]) return t;
      var a = al[t],
        e;
      for (e in a) if (a.hasOwnProperty(e) && e in ms) return (ic[t] = a[e]);
      return t;
    }
    var hs = Be("animationend"),
      gs = Be("animationiteration"),
      ws = Be("animationstart"),
      Lp = Be("transitionrun"),
      Zp = Be("transitionstart"),
      Jp = Be("transitioncancel"),
      xs = Be("transitionend"),
      ys = new Map(),
      Lc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Lc.push("scrollEnd");
    function ia(t, a) {
      (ys.set(t, a), He(a, [t]));
    }
    var Yi =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var a = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(a)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      Kt = [],
      el = 0,
      Xo = 0;
    function ru() {
      for (var t = el, a = (Xo = el = 0); a < t;) {
        var e = Kt[a];
        Kt[a++] = null;
        var l = Kt[a];
        Kt[a++] = null;
        var n = Kt[a];
        Kt[a++] = null;
        var i = Kt[a];
        if (((Kt[a++] = null), l !== null && n !== null)) {
          var u = l.pending;
          (u === null ? (n.next = n) : ((n.next = u.next), (u.next = n)),
            (l.pending = n));
        }
        i !== 0 && vs(e, n, i);
      }
    }
    function su(t, a, e, l) {
      ((Kt[el++] = t),
        (Kt[el++] = a),
        (Kt[el++] = e),
        (Kt[el++] = l),
        (Xo |= l),
        (t.lanes |= l),
        (t = t.alternate),
        t !== null && (t.lanes |= l));
    }
    function Yo(t, a, e, l) {
      return (su(t, a, e, l), ji(t));
    }
    function De(t, a) {
      return (su(t, null, null, a), ji(t));
    }
    function vs(t, a, e) {
      t.lanes |= e;
      var l = t.alternate;
      l !== null && (l.lanes |= e);
      for (var n = !1, i = t.return; i !== null;)
        ((i.childLanes |= e),
          (l = i.alternate),
          l !== null && (l.childLanes |= e),
          i.tag === 22 &&
            ((t = i.stateNode), t === null || t._visibility & 1 || (n = !0)),
          (t = i),
          (i = i.return));
      return t.tag === 3
        ? ((i = t.stateNode),
          n &&
            a !== null &&
            ((n = 31 - kt(e)),
            (t = i.hiddenUpdates),
            (l = t[n]),
            l === null ? (t[n] = [a]) : l.push(a),
            (a.lane = e | 536870912)),
          i)
        : null;
    }
    function ji(t) {
      if (50 < pn) throw ((pn = 0), (so = null), Error(x(185)));
      for (var a = t.return; a !== null;) ((t = a), (a = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var ll = {};
    function Kp(t, a, e, l) {
      ((this.tag = t),
        (this.key = e),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = a),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = l),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function jt(t, a, e, l) {
      return new Kp(t, a, e, l);
    }
    function jo(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function Ta(t, a) {
      var e = t.alternate;
      return (
        e === null
          ? ((e = jt(t.tag, a, t.key, t.mode)),
            (e.elementType = t.elementType),
            (e.type = t.type),
            (e.stateNode = t.stateNode),
            (e.alternate = t),
            (t.alternate = e))
          : ((e.pendingProps = a),
            (e.type = t.type),
            (e.flags = 0),
            (e.subtreeFlags = 0),
            (e.deletions = null)),
        (e.flags = t.flags & 65011712),
        (e.childLanes = t.childLanes),
        (e.lanes = t.lanes),
        (e.child = t.child),
        (e.memoizedProps = t.memoizedProps),
        (e.memoizedState = t.memoizedState),
        (e.updateQueue = t.updateQueue),
        (a = t.dependencies),
        (e.dependencies =
          a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }),
        (e.sibling = t.sibling),
        (e.index = t.index),
        (e.ref = t.ref),
        (e.refCleanup = t.refCleanup),
        e
      );
    }
    function zs(t, a) {
      t.flags &= 65011714;
      var e = t.alternate;
      return (
        e === null
          ? ((t.childLanes = 0),
            (t.lanes = a),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = e.childLanes),
            (t.lanes = e.lanes),
            (t.child = e.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = e.memoizedProps),
            (t.memoizedState = e.memoizedState),
            (t.updateQueue = e.updateQueue),
            (t.type = e.type),
            (a = e.dependencies),
            (t.dependencies =
              a === null
                ? null
                : { lanes: a.lanes, firstContext: a.firstContext })),
        t
      );
    }
    function vi(t, a, e, l, n, i) {
      var u = 0;
      if (((l = t), typeof t == "function")) jo(t) && (u = 1);
      else if (typeof t == "string")
        u = Im(t, e, sa.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (t) {
          case Hc:
            return (
              (t = jt(31, e, a, n)),
              (t.elementType = Hc),
              (t.lanes = i),
              t
            );
          case Fe:
            return ze(e.children, n, i, a);
          case Gr:
            ((u = 8), (n |= 24));
            break;
          case Tc:
            return (
              (t = jt(12, e, a, n | 2)),
              (t.elementType = Tc),
              (t.lanes = i),
              t
            );
          case Oc:
            return (
              (t = jt(13, e, a, n)),
              (t.elementType = Oc),
              (t.lanes = i),
              t
            );
          case Cc:
            return (
              (t = jt(19, e, a, n)),
              (t.elementType = Cc),
              (t.lanes = i),
              t
            );
          default:
            if (typeof t == "object" && t !== null)
              switch (t.$$typeof) {
                case Na:
                  u = 10;
                  break t;
                case kr:
                  u = 9;
                  break t;
                case Ao:
                  u = 11;
                  break t;
                case No:
                  u = 14;
                  break t;
                case ka:
                  ((u = 16), (l = null));
                  break t;
              }
            ((u = 29),
              (e = Error(x(130, t === null ? "null" : typeof t, ""))),
              (l = null));
        }
      return (
        (a = jt(u, e, a, n)),
        (a.elementType = t),
        (a.type = l),
        (a.lanes = i),
        a
      );
    }
    function ze(t, a, e, l) {
      return ((t = jt(7, t, l, a)), (t.lanes = e), t);
    }
    function uc(t, a, e) {
      return ((t = jt(6, t, null, a)), (t.lanes = e), t);
    }
    function Ss(t) {
      var a = jt(18, null, null, 0);
      return ((a.stateNode = t), a);
    }
    function cc(t, a, e) {
      return (
        (a = jt(4, t.children !== null ? t.children : [], t.key, a)),
        (a.lanes = e),
        (a.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        a
      );
    }
    var Bd = new WeakMap();
    function _t(t, a) {
      if (typeof t == "object" && t !== null) {
        var e = Bd.get(t);
        return e !== void 0
          ? e
          : ((a = { value: t, source: a, stack: pd(a) }), Bd.set(t, a), a);
      }
      return { value: t, source: a, stack: pd(a) };
    }
    var nl = [],
      il = 0,
      Vi = null,
      yn = 0,
      Ft = [],
      It = 0,
      oe = null,
      fa = 1,
      da = "";
    function Sa(t, a) {
      ((nl[il++] = yn), (nl[il++] = Vi), (Vi = t), (yn = a));
    }
    function As(t, a, e) {
      ((Ft[It++] = fa), (Ft[It++] = da), (Ft[It++] = oe), (oe = t));
      var l = fa;
      t = da;
      var n = 32 - kt(l) - 1;
      ((l &= ~(1 << n)), (e += 1));
      var i = 32 - kt(a) + n;
      if (30 < i) {
        var u = n - (n % 5);
        ((i = (l & ((1 << u) - 1)).toString(32)),
          (l >>= u),
          (n -= u),
          (fa = (1 << (32 - kt(a) + n)) | (e << n) | l),
          (da = i + t));
      } else ((fa = (1 << i) | (e << n) | l), (da = t));
    }
    function Vo(t) {
      t.return !== null && (Sa(t, 1), As(t, 1, 0));
    }
    function qo(t) {
      for (; t === Vi;)
        ((Vi = nl[--il]), (nl[il] = null), (yn = nl[--il]), (nl[il] = null));
      for (; t === oe;)
        ((oe = Ft[--It]),
          (Ft[It] = null),
          (da = Ft[--It]),
          (Ft[It] = null),
          (fa = Ft[--It]),
          (Ft[It] = null));
    }
    function Ns(t, a) {
      ((Ft[It++] = fa),
        (Ft[It++] = da),
        (Ft[It++] = oe),
        (fa = a.id),
        (da = a.overflow),
        (oe = t));
    }
    var zt = null,
      I = null,
      j = !1,
      te = null,
      $t = !1,
      Zc = Error(x(519));
    function fe(t) {
      var a = Error(
        x(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (vn(_t(a, t)), Zc);
    }
    function Dd(t) {
      var a = t.stateNode,
        e = t.type,
        l = t.memoizedProps;
      switch (((a[vt] = t), (a[Dt] = l), e)) {
        case "dialog":
          (R("cancel", a), R("close", a));
          break;
        case "iframe":
        case "object":
        case "embed":
          R("load", a);
          break;
        case "video":
        case "audio":
          for (e = 0; e < Nn.length; e++) R(Nn[e], a);
          break;
        case "source":
          R("error", a);
          break;
        case "img":
        case "image":
        case "link":
          (R("error", a), R("load", a));
          break;
        case "details":
          R("toggle", a);
          break;
        case "input":
          (R("invalid", a),
            as(
              a,
              l.value,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
              !0,
            ));
          break;
        case "select":
          R("invalid", a);
          break;
        case "textarea":
          (R("invalid", a), ls(a, l.value, l.defaultValue, l.children));
      }
      ((e = l.children),
        (typeof e != "string" &&
          typeof e != "number" &&
          typeof e != "bigint") ||
        a.textContent === "" + e ||
        l.suppressHydrationWarning === !0 ||
        cb(a.textContent, e)
          ? (l.popover != null && (R("beforetoggle", a), R("toggle", a)),
            l.onScroll != null && R("scroll", a),
            l.onScrollEnd != null && R("scrollend", a),
            l.onClick != null && (a.onclick = Ma),
            (a = !0))
          : (a = !1),
        a || fe(t, !0));
    }
    function Rd(t) {
      for (zt = t.return; zt;)
        switch (zt.tag) {
          case 5:
          case 31:
          case 13:
            $t = !1;
            return;
          case 27:
          case 3:
            $t = !0;
            return;
          default:
            zt = zt.return;
        }
    }
    function Ze(t) {
      if (t !== zt) return !1;
      if (!j) return (Rd(t), (j = !0), !1);
      var a = t.tag,
        e;
      if (
        ((e = a !== 3 && a !== 27) &&
          ((e = a === 5) &&
            ((e = t.type),
            (e =
              !(e !== "form" && e !== "button") ||
              go(t.type, t.memoizedProps))),
          (e = !e)),
        e && I && fe(t),
        Rd(t),
        a === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(x(317));
        I = Sr(t);
      } else if (a === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(x(317));
        I = Sr(t);
      } else
        a === 27
          ? ((a = I), be(t.type) ? ((t = vo), (vo = null), (I = t)) : (I = a))
          : (I = zt ? aa(t.stateNode.nextSibling) : null);
      return !0;
    }
    function Me() {
      ((I = zt = null), (j = !1));
    }
    function oc() {
      var t = te;
      return (
        t !== null &&
          (Ut === null ? (Ut = t) : Ut.push.apply(Ut, t), (te = null)),
        t
      );
    }
    function vn(t) {
      te === null ? (te = [t]) : te.push(t);
    }
    var Jc = ba(null),
      Re = null,
      Ea = null;
    function La(t, a, e) {
      (K(Jc, a._currentValue), (a._currentValue = e));
    }
    function Oa(t) {
      ((t._currentValue = Jc.current), xt(Jc));
    }
    function Kc(t, a, e) {
      for (; t !== null;) {
        var l = t.alternate;
        if (
          ((t.childLanes & a) !== a
            ? ((t.childLanes |= a), l !== null && (l.childLanes |= a))
            : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a),
          t === e)
        )
          break;
        t = t.return;
      }
    }
    function Wc(t, a, e, l) {
      var n = t.child;
      for (n !== null && (n.return = t); n !== null;) {
        var i = n.dependencies;
        if (i !== null) {
          var u = n.child;
          i = i.firstContext;
          t: for (; i !== null;) {
            var c = i;
            i = n;
            for (var o = 0; o < a.length; o++)
              if (c.context === a[o]) {
                ((i.lanes |= e),
                  (c = i.alternate),
                  c !== null && (c.lanes |= e),
                  Kc(i.return, e, t),
                  l || (u = null));
                break t;
              }
            i = c.next;
          }
        } else if (n.tag === 18) {
          if (((u = n.return), u === null)) throw Error(x(341));
          ((u.lanes |= e),
            (i = u.alternate),
            i !== null && (i.lanes |= e),
            Kc(u, e, t),
            (u = null));
        } else u = n.child;
        if (u !== null) u.return = n;
        else
          for (u = n; u !== null;) {
            if (u === t) {
              u = null;
              break;
            }
            if (((n = u.sibling), n !== null)) {
              ((n.return = u.return), (u = n));
              break;
            }
            u = u.return;
          }
        n = u;
      }
    }
    function El(t, a, e, l) {
      t = null;
      for (var n = a, i = !1; n !== null;) {
        if (!i) {
          if ((n.flags & 524288) !== 0) i = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var u = n.alternate;
          if (u === null) throw Error(x(387));
          if (((u = u.memoizedProps), u !== null)) {
            var c = n.type;
            Lt(n.pendingProps.value, u.value) ||
              (t !== null ? t.push(c) : (t = [c]));
          }
        } else if (n === Ui.current) {
          if (((u = n.alternate), u === null)) throw Error(x(387));
          u.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (t !== null ? t.push(En) : (t = [En]));
        }
        n = n.return;
      }
      (t !== null && Wc(a, t, e, l), (a.flags |= 262144));
    }
    function qi(t) {
      for (t = t.firstContext; t !== null;) {
        if (!Lt(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function Ee(t) {
      ((Re = t),
        (Ea = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function St(t) {
      return Ms(Re, t);
    }
    function ci(t, a) {
      return (Re === null && Ee(t), Ms(t, a));
    }
    function Ms(t, a) {
      var e = a._currentValue;
      if (((a = { context: a, memoizedValue: e, next: null }), Ea === null)) {
        if (t === null) throw Error(x(308));
        ((Ea = a),
          (t.dependencies = { lanes: 0, firstContext: a }),
          (t.flags |= 524288));
      } else Ea = Ea.next = a;
      return e;
    }
    var Wp =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                a = (this.signal = {
                  aborted: !1,
                  addEventListener: function (e, l) {
                    t.push(l);
                  },
                });
              this.abort = function () {
                ((a.aborted = !0),
                  t.forEach(function (e) {
                    return e();
                  }));
              };
            },
      Fp = mt.unstable_scheduleCallback,
      Ip = mt.unstable_NormalPriority,
      dt = {
        $$typeof: Na,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Go() {
      return { controller: new Wp(), data: new Map(), refCount: 0 };
    }
    function Xn(t) {
      (t.refCount--,
        t.refCount === 0 &&
          Fp(Ip, function () {
            t.controller.abort();
          }));
    }
    var un = null,
      Fc = 0,
      gl = 0,
      dl = null;
    function Pp(t, a) {
      if (un === null) {
        var e = (un = []);
        ((Fc = 0),
          (gl = bf()),
          (dl = {
            status: "pending",
            value: void 0,
            then: function (l) {
              e.push(l);
            },
          }));
      }
      return (Fc++, a.then(Xd, Xd), a);
    }
    function Xd() {
      if (--Fc === 0 && un !== null) {
        dl !== null && (dl.status = "fulfilled");
        var t = un;
        ((un = null), (gl = 0), (dl = null));
        for (var a = 0; a < t.length; a++) (0, t[a])();
      }
    }
    function _p(t, a) {
      var e = [],
        l = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            e.push(n);
          },
        };
      return (
        t.then(
          function () {
            ((l.status = "fulfilled"), (l.value = a));
            for (var n = 0; n < e.length; n++) (0, e[n])(a);
          },
          function (n) {
            for (l.status = "rejected", l.reason = n, n = 0; n < e.length; n++)
              (0, e[n])(void 0);
          },
        ),
        l
      );
    }
    var Yd = N.S;
    N.S = function (t, a) {
      ((q0 = qt()),
        typeof a == "object" &&
          a !== null &&
          typeof a.then == "function" &&
          Pp(t, a),
        Yd !== null && Yd(t, a));
    };
    var Se = ba(null);
    function ko() {
      var t = Se.current;
      return t !== null ? t : J.pooledCache;
    }
    function zi(t, a) {
      a === null ? K(Se, Se.current) : K(Se, a.pool);
    }
    function Es() {
      var t = ko();
      return t === null ? null : { parent: dt._currentValue, pool: t };
    }
    var Tl = Error(x(460)),
      Qo = Error(x(474)),
      bu = Error(x(542)),
      Gi = { then: function () {} };
    function jd(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function Ts(t, a, e) {
      switch (
        ((e = t[e]),
        e === void 0 ? t.push(a) : e !== a && (a.then(Ma, Ma), (a = e)),
        a.status)
      ) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw ((t = a.reason), qd(t), t);
        default:
          if (typeof a.status == "string") a.then(Ma, Ma);
          else {
            if (((t = J), t !== null && 100 < t.shellSuspendCounter))
              throw Error(x(482));
            ((t = a),
              (t.status = "pending"),
              t.then(
                function (l) {
                  if (a.status === "pending") {
                    var n = a;
                    ((n.status = "fulfilled"), (n.value = l));
                  }
                },
                function (l) {
                  if (a.status === "pending") {
                    var n = a;
                    ((n.status = "rejected"), (n.reason = l));
                  }
                },
              ));
          }
          switch (a.status) {
            case "fulfilled":
              return a.value;
            case "rejected":
              throw ((t = a.reason), qd(t), t);
          }
          throw ((Ae = a), Tl);
      }
    }
    function xe(t) {
      try {
        var a = t._init;
        return a(t._payload);
      } catch (e) {
        throw e !== null && typeof e == "object" && typeof e.then == "function"
          ? ((Ae = e), Tl)
          : e;
      }
    }
    var Ae = null;
    function Vd() {
      if (Ae === null) throw Error(x(459));
      var t = Ae;
      return ((Ae = null), t);
    }
    function qd(t) {
      if (t === Tl || t === bu) throw Error(x(483));
    }
    var rl = null,
      zn = 0;
    function oi(t) {
      var a = zn;
      return ((zn += 1), rl === null && (rl = []), Ts(rl, t, a));
    }
    function Jl(t, a) {
      ((a = a.props.ref), (t.ref = a !== void 0 ? a : null));
    }
    function fi(t, a) {
      throw a.$$typeof === j1
        ? Error(x(525))
        : ((t = Object.prototype.toString.call(a)),
          Error(
            x(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(a).join(", ") + "}"
                : t,
            ),
          ));
    }
    function Os(t) {
      function a(r, d) {
        if (t) {
          var p = r.deletions;
          p === null ? ((r.deletions = [d]), (r.flags |= 16)) : p.push(d);
        }
      }
      function e(r, d) {
        if (!t) return null;
        for (; d !== null;) (a(r, d), (d = d.sibling));
        return null;
      }
      function l(r) {
        for (var d = new Map(); r !== null;)
          (r.key !== null ? d.set(r.key, r) : d.set(r.index, r),
            (r = r.sibling));
        return d;
      }
      function n(r, d) {
        return ((r = Ta(r, d)), (r.index = 0), (r.sibling = null), r);
      }
      function i(r, d, p) {
        return (
          (r.index = p),
          t
            ? ((p = r.alternate),
              p !== null
                ? ((p = p.index), p < d ? ((r.flags |= 67108866), d) : p)
                : ((r.flags |= 67108866), d))
            : ((r.flags |= 1048576), d)
        );
      }
      function u(r) {
        return (t && r.alternate === null && (r.flags |= 67108866), r);
      }
      function c(r, d, p, w) {
        return d === null || d.tag !== 6
          ? ((d = uc(p, r.mode, w)), (d.return = r), d)
          : ((d = n(d, p)), (d.return = r), d);
      }
      function o(r, d, p, w) {
        var S = p.type;
        return S === Fe
          ? m(r, d, p.props.children, w, p.key)
          : d !== null &&
              (d.elementType === S ||
                (typeof S == "object" &&
                  S !== null &&
                  S.$$typeof === ka &&
                  xe(S) === d.type))
            ? ((d = n(d, p.props)), Jl(d, p), (d.return = r), d)
            : ((d = vi(p.type, p.key, p.props, null, r.mode, w)),
              Jl(d, p),
              (d.return = r),
              d);
      }
      function b(r, d, p, w) {
        return d === null ||
          d.tag !== 4 ||
          d.stateNode.containerInfo !== p.containerInfo ||
          d.stateNode.implementation !== p.implementation
          ? ((d = cc(p, r.mode, w)), (d.return = r), d)
          : ((d = n(d, p.children || [])), (d.return = r), d);
      }
      function m(r, d, p, w, S) {
        return d === null || d.tag !== 7
          ? ((d = ze(p, r.mode, w, S)), (d.return = r), d)
          : ((d = n(d, p)), (d.return = r), d);
      }
      function g(r, d, p) {
        if (
          (typeof d == "string" && d !== "") ||
          typeof d == "number" ||
          typeof d == "bigint"
        )
          return ((d = uc("" + d, r.mode, p)), (d.return = r), d);
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case $n:
              return (
                (p = vi(d.type, d.key, d.props, null, r.mode, p)),
                Jl(p, d),
                (p.return = r),
                p
              );
            case Pl:
              return ((d = cc(d, r.mode, p)), (d.return = r), d);
            case ka:
              return ((d = xe(d)), g(r, d, p));
          }
          if (_l(d) || Ll(d))
            return ((d = ze(d, r.mode, p, null)), (d.return = r), d);
          if (typeof d.then == "function") return g(r, oi(d), p);
          if (d.$$typeof === Na) return g(r, ci(r, d), p);
          fi(r, d);
        }
        return null;
      }
      function s(r, d, p, w) {
        var S = d !== null ? d.key : null;
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return S !== null ? null : c(r, d, "" + p, w);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case $n:
              return p.key === S ? o(r, d, p, w) : null;
            case Pl:
              return p.key === S ? b(r, d, p, w) : null;
            case ka:
              return ((p = xe(p)), s(r, d, p, w));
          }
          if (_l(p) || Ll(p)) return S !== null ? null : m(r, d, p, w, null);
          if (typeof p.then == "function") return s(r, d, oi(p), w);
          if (p.$$typeof === Na) return s(r, d, ci(r, p), w);
          fi(r, p);
        }
        return null;
      }
      function h(r, d, p, w, S) {
        if (
          (typeof w == "string" && w !== "") ||
          typeof w == "number" ||
          typeof w == "bigint"
        )
          return ((r = r.get(p) || null), c(d, r, "" + w, S));
        if (typeof w == "object" && w !== null) {
          switch (w.$$typeof) {
            case $n:
              return (
                (r = r.get(w.key === null ? p : w.key) || null),
                o(d, r, w, S)
              );
            case Pl:
              return (
                (r = r.get(w.key === null ? p : w.key) || null),
                b(d, r, w, S)
              );
            case ka:
              return ((w = xe(w)), h(r, d, p, w, S));
          }
          if (_l(w) || Ll(w))
            return ((r = r.get(p) || null), m(d, r, w, S, null));
          if (typeof w.then == "function") return h(r, d, p, oi(w), S);
          if (w.$$typeof === Na) return h(r, d, p, ci(d, w), S);
          fi(d, w);
        }
        return null;
      }
      function v(r, d, p, w) {
        for (
          var S = null, D = null, z = d, M = (d = 0), H = null;
          z !== null && M < p.length;
          M++
        ) {
          z.index > M ? ((H = z), (z = null)) : (H = z.sibling);
          var B = s(r, z, p[M], w);
          if (B === null) {
            z === null && (z = H);
            break;
          }
          (t && z && B.alternate === null && a(r, z),
            (d = i(B, d, M)),
            D === null ? (S = B) : (D.sibling = B),
            (D = B),
            (z = H));
        }
        if (M === p.length) return (e(r, z), j && Sa(r, M), S);
        if (z === null) {
          for (; M < p.length; M++)
            ((z = g(r, p[M], w)),
              z !== null &&
                ((d = i(z, d, M)),
                D === null ? (S = z) : (D.sibling = z),
                (D = z)));
          return (j && Sa(r, M), S);
        }
        for (z = l(z); M < p.length; M++)
          ((H = h(z, r, M, p[M], w)),
            H !== null &&
              (t &&
                H.alternate !== null &&
                z.delete(H.key === null ? M : H.key),
              (d = i(H, d, M)),
              D === null ? (S = H) : (D.sibling = H),
              (D = H)));
        return (
          t &&
            z.forEach(function (U) {
              return a(r, U);
            }),
          j && Sa(r, M),
          S
        );
      }
      function A(r, d, p, w) {
        if (p == null) throw Error(x(151));
        for (
          var S = null, D = null, z = d, M = (d = 0), H = null, B = p.next();
          z !== null && !B.done;
          M++, B = p.next()
        ) {
          z.index > M ? ((H = z), (z = null)) : (H = z.sibling);
          var U = s(r, z, B.value, w);
          if (U === null) {
            z === null && (z = H);
            break;
          }
          (t && z && U.alternate === null && a(r, z),
            (d = i(U, d, M)),
            D === null ? (S = U) : (D.sibling = U),
            (D = U),
            (z = H));
        }
        if (B.done) return (e(r, z), j && Sa(r, M), S);
        if (z === null) {
          for (; !B.done; M++, B = p.next())
            ((B = g(r, B.value, w)),
              B !== null &&
                ((d = i(B, d, M)),
                D === null ? (S = B) : (D.sibling = B),
                (D = B)));
          return (j && Sa(r, M), S);
        }
        for (z = l(z); !B.done; M++, B = p.next())
          ((B = h(z, r, M, B.value, w)),
            B !== null &&
              (t &&
                B.alternate !== null &&
                z.delete(B.key === null ? M : B.key),
              (d = i(B, d, M)),
              D === null ? (S = B) : (D.sibling = B),
              (D = B)));
        return (
          t &&
            z.forEach(function (_) {
              return a(r, _);
            }),
          j && Sa(r, M),
          S
        );
      }
      function C(r, d, p, w) {
        if (
          (typeof p == "object" &&
            p !== null &&
            p.type === Fe &&
            p.key === null &&
            (p = p.props.children),
          typeof p == "object" && p !== null)
        ) {
          switch (p.$$typeof) {
            case $n:
              t: {
                for (var S = p.key; d !== null;) {
                  if (d.key === S) {
                    if (((S = p.type), S === Fe)) {
                      if (d.tag === 7) {
                        (e(r, d.sibling),
                          (w = n(d, p.props.children)),
                          (w.return = r),
                          (r = w));
                        break t;
                      }
                    } else if (
                      d.elementType === S ||
                      (typeof S == "object" &&
                        S !== null &&
                        S.$$typeof === ka &&
                        xe(S) === d.type)
                    ) {
                      (e(r, d.sibling),
                        (w = n(d, p.props)),
                        Jl(w, p),
                        (w.return = r),
                        (r = w));
                      break t;
                    }
                    e(r, d);
                    break;
                  } else a(r, d);
                  d = d.sibling;
                }
                p.type === Fe
                  ? ((w = ze(p.props.children, r.mode, w, p.key)),
                    (w.return = r),
                    (r = w))
                  : ((w = vi(p.type, p.key, p.props, null, r.mode, w)),
                    Jl(w, p),
                    (w.return = r),
                    (r = w));
              }
              return u(r);
            case Pl:
              t: {
                for (S = p.key; d !== null;) {
                  if (d.key === S)
                    if (
                      d.tag === 4 &&
                      d.stateNode.containerInfo === p.containerInfo &&
                      d.stateNode.implementation === p.implementation
                    ) {
                      (e(r, d.sibling),
                        (w = n(d, p.children || [])),
                        (w.return = r),
                        (r = w));
                      break t;
                    } else {
                      e(r, d);
                      break;
                    }
                  else a(r, d);
                  d = d.sibling;
                }
                ((w = cc(p, r.mode, w)), (w.return = r), (r = w));
              }
              return u(r);
            case ka:
              return ((p = xe(p)), C(r, d, p, w));
          }
          if (_l(p)) return v(r, d, p, w);
          if (Ll(p)) {
            if (((S = Ll(p)), typeof S != "function")) throw Error(x(150));
            return ((p = S.call(p)), A(r, d, p, w));
          }
          if (typeof p.then == "function") return C(r, d, oi(p), w);
          if (p.$$typeof === Na) return C(r, d, ci(r, p), w);
          fi(r, p);
        }
        return (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
          ? ((p = "" + p),
            d !== null && d.tag === 6
              ? (e(r, d.sibling), (w = n(d, p)), (w.return = r), (r = w))
              : (e(r, d), (w = uc(p, r.mode, w)), (w.return = r), (r = w)),
            u(r))
          : e(r, d);
      }
      return function (r, d, p, w) {
        try {
          zn = 0;
          var S = C(r, d, p, w);
          return ((rl = null), S);
        } catch (z) {
          if (z === Tl || z === bu) throw z;
          var D = jt(29, z, null, r.mode);
          return ((D.lanes = w), (D.return = r), D);
        } finally {
        }
      };
    }
    var Te = Os(!0),
      Cs = Os(!1),
      Qa = !1;
    function Lo(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Ic(t, a) {
      ((t = t.updateQueue),
        a.updateQueue === t &&
          (a.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function ae(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function ee(t, a, e) {
      var l = t.updateQueue;
      if (l === null) return null;
      if (((l = l.shared), (V & 2) !== 0)) {
        var n = l.pending;
        return (
          n === null ? (a.next = a) : ((a.next = n.next), (n.next = a)),
          (l.pending = a),
          (a = ji(t)),
          vs(t, null, e),
          a
        );
      }
      return (su(t, l, a, e), ji(t));
    }
    function cn(t, a, e) {
      if (
        ((a = a.updateQueue),
        a !== null && ((a = a.shared), (e & 4194048) !== 0))
      ) {
        var l = a.lanes;
        ((l &= t.pendingLanes), (e |= l), (a.lanes = e), Wr(t, e));
      }
    }
    function fc(t, a) {
      var e = t.updateQueue,
        l = t.alternate;
      if (l !== null && ((l = l.updateQueue), e === l)) {
        var n = null,
          i = null;
        if (((e = e.firstBaseUpdate), e !== null)) {
          do {
            var u = {
              lane: e.lane,
              tag: e.tag,
              payload: e.payload,
              callback: null,
              next: null,
            };
            (i === null ? (n = i = u) : (i = i.next = u), (e = e.next));
          } while (e !== null);
          i === null ? (n = i = a) : (i = i.next = a);
        } else n = i = a;
        ((e = {
          baseState: l.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: i,
          shared: l.shared,
          callbacks: l.callbacks,
        }),
          (t.updateQueue = e));
        return;
      }
      ((t = e.lastBaseUpdate),
        t === null ? (e.firstBaseUpdate = a) : (t.next = a),
        (e.lastBaseUpdate = a));
    }
    var Pc = !1;
    function on() {
      if (Pc) {
        var t = dl;
        if (t !== null) throw t;
      }
    }
    function fn(t, a, e, l) {
      Pc = !1;
      var n = t.updateQueue;
      Qa = !1;
      var i = n.firstBaseUpdate,
        u = n.lastBaseUpdate,
        c = n.shared.pending;
      if (c !== null) {
        n.shared.pending = null;
        var o = c,
          b = o.next;
        ((o.next = null), u === null ? (i = b) : (u.next = b), (u = o));
        var m = t.alternate;
        m !== null &&
          ((m = m.updateQueue),
          (c = m.lastBaseUpdate),
          c !== u &&
            (c === null ? (m.firstBaseUpdate = b) : (c.next = b),
            (m.lastBaseUpdate = o)));
      }
      if (i !== null) {
        var g = n.baseState;
        ((u = 0), (m = b = o = null), (c = i));
        do {
          var s = c.lane & -536870913,
            h = s !== c.lane;
          if (h ? (Y & s) === s : (l & s) === s) {
            (s !== 0 && s === gl && (Pc = !0),
              m !== null &&
                (m = m.next =
                  {
                    lane: 0,
                    tag: c.tag,
                    payload: c.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var v = t,
                A = c;
              s = a;
              var C = e;
              switch (A.tag) {
                case 1:
                  if (((v = A.payload), typeof v == "function")) {
                    g = v.call(C, g, s);
                    break t;
                  }
                  g = v;
                  break t;
                case 3:
                  v.flags = (v.flags & -65537) | 128;
                case 0:
                  if (
                    ((v = A.payload),
                    (s = typeof v == "function" ? v.call(C, g, s) : v),
                    s == null)
                  )
                    break t;
                  g = P({}, g, s);
                  break t;
                case 2:
                  Qa = !0;
              }
            }
            ((s = c.callback),
              s !== null &&
                ((t.flags |= 64),
                h && (t.flags |= 8192),
                (h = n.callbacks),
                h === null ? (n.callbacks = [s]) : h.push(s)));
          } else
            ((h = {
              lane: s,
              tag: c.tag,
              payload: c.payload,
              callback: c.callback,
              next: null,
            }),
              m === null ? ((b = m = h), (o = g)) : (m = m.next = h),
              (u |= s));
          if (((c = c.next), c === null)) {
            if (((c = n.shared.pending), c === null)) break;
            ((h = c),
              (c = h.next),
              (h.next = null),
              (n.lastBaseUpdate = h),
              (n.shared.pending = null));
          }
        } while (!0);
        (m === null && (o = g),
          (n.baseState = o),
          (n.firstBaseUpdate = b),
          (n.lastBaseUpdate = m),
          i === null && (n.shared.lanes = 0),
          (re |= u),
          (t.lanes = u),
          (t.memoizedState = g));
      }
    }
    function Hs(t, a) {
      if (typeof t != "function") throw Error(x(191, t));
      t.call(a);
    }
    function Us(t, a) {
      var e = t.callbacks;
      if (e !== null)
        for (t.callbacks = null, t = 0; t < e.length; t++) Hs(e[t], a);
    }
    var wl = ba(null),
      ki = ba(0);
    function Gd(t, a) {
      ((t = Ra), K(ki, t), K(wl, a), (Ra = t | a.baseLanes));
    }
    function _c() {
      (K(ki, Ra), K(wl, wl.current));
    }
    function Zo() {
      ((Ra = ki.current), xt(wl), xt(ki));
    }
    var Zt = ba(null),
      ta = null;
    function Za(t) {
      var a = t.alternate;
      (K(it, it.current & 1),
        K(Zt, t),
        ta === null &&
          (a === null || wl.current !== null || a.memoizedState !== null) &&
          (ta = t));
    }
    function $c(t) {
      (K(it, it.current), K(Zt, t), ta === null && (ta = t));
    }
    function Bs(t) {
      t.tag === 22
        ? (K(it, it.current), K(Zt, t), ta === null && (ta = t))
        : Ja(t);
    }
    function Ja() {
      (K(it, it.current), K(Zt, Zt.current));
    }
    function Yt(t) {
      (xt(Zt), ta === t && (ta = null), xt(it));
    }
    var it = ba(0);
    function Qi(t) {
      for (var a = t; a !== null;) {
        if (a.tag === 13) {
          var e = a.memoizedState;
          if (e !== null && ((e = e.dehydrated), e === null || xo(e) || yo(e)))
            return a;
        } else if (
          a.tag === 19 &&
          (a.memoizedProps.revealOrder === "forwards" ||
            a.memoizedProps.revealOrder === "backwards" ||
            a.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            a.memoizedProps.revealOrder === "together")
        ) {
          if ((a.flags & 128) !== 0) return a;
        } else if (a.child !== null) {
          ((a.child.return = a), (a = a.child));
          continue;
        }
        if (a === t) break;
        for (; a.sibling === null;) {
          if (a.return === null || a.return === t) return null;
          a = a.return;
        }
        ((a.sibling.return = a.return), (a = a.sibling));
      }
      return null;
    }
    var Ua = 0,
      O = null,
      Z = null,
      ot = null,
      Li = !1,
      sl = !1,
      Oe = !1,
      Zi = 0,
      Sn = 0,
      bl = null,
      $p = 0;
    function lt() {
      throw Error(x(321));
    }
    function Jo(t, a) {
      if (a === null) return !1;
      for (var e = 0; e < a.length && e < t.length; e++)
        if (!Lt(t[e], a[e])) return !1;
      return !0;
    }
    function Ko(t, a, e, l, n, i) {
      return (
        (Ua = i),
        (O = a),
        (a.memoizedState = null),
        (a.updateQueue = null),
        (a.lanes = 0),
        (N.H = t === null || t.memoizedState === null ? d0 : nf),
        (Oe = !1),
        (i = e(l, n)),
        (Oe = !1),
        sl && (i = Rs(a, e, l, n)),
        Ds(t),
        i
      );
    }
    function Ds(t) {
      N.H = An;
      var a = Z !== null && Z.next !== null;
      if (((Ua = 0), (ot = Z = O = null), (Li = !1), (Sn = 0), (bl = null), a))
        throw Error(x(300));
      t === null ||
        rt ||
        ((t = t.dependencies), t !== null && qi(t) && (rt = !0));
    }
    function Rs(t, a, e, l) {
      O = t;
      var n = 0;
      do {
        if ((sl && (bl = null), (Sn = 0), (sl = !1), 25 <= n))
          throw Error(x(301));
        if (((n += 1), (ot = Z = null), t.updateQueue != null)) {
          var i = t.updateQueue;
          ((i.lastEffect = null),
            (i.events = null),
            (i.stores = null),
            i.memoCache != null && (i.memoCache.index = 0));
        }
        ((N.H = r0), (i = a(e, l)));
      } while (sl);
      return i;
    }
    function tm() {
      var t = N.H,
        a = t.useState()[0];
      return (
        (a = typeof a.then == "function" ? Yn(a) : a),
        (t = t.useState()[0]),
        (Z !== null ? Z.memoizedState : null) !== t && (O.flags |= 1024),
        a
      );
    }
    function Wo() {
      var t = Zi !== 0;
      return ((Zi = 0), t);
    }
    function Fo(t, a, e) {
      ((a.updateQueue = t.updateQueue), (a.flags &= -2053), (t.lanes &= ~e));
    }
    function Io(t) {
      if (Li) {
        for (t = t.memoizedState; t !== null;) {
          var a = t.queue;
          (a !== null && (a.pending = null), (t = t.next));
        }
        Li = !1;
      }
      ((Ua = 0), (ot = Z = O = null), (sl = !1), (Sn = Zi = 0), (bl = null));
    }
    function Tt() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        ot === null ? (O.memoizedState = ot = t) : (ot = ot.next = t),
        ot
      );
    }
    function ut() {
      if (Z === null) {
        var t = O.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = Z.next;
      var a = ot === null ? O.memoizedState : ot.next;
      if (a !== null) ((ot = a), (Z = t));
      else {
        if (t === null)
          throw O.alternate === null ? Error(x(467)) : Error(x(310));
        ((Z = t),
          (t = {
            memoizedState: Z.memoizedState,
            baseState: Z.baseState,
            baseQueue: Z.baseQueue,
            queue: Z.queue,
            next: null,
          }),
          ot === null ? (O.memoizedState = ot = t) : (ot = ot.next = t));
      }
      return ot;
    }
    function pu() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Yn(t) {
      var a = Sn;
      return (
        (Sn += 1),
        bl === null && (bl = []),
        (t = Ts(bl, t, a)),
        (a = O),
        (ot === null ? a.memoizedState : ot.next) === null &&
          ((a = a.alternate),
          (N.H = a === null || a.memoizedState === null ? d0 : nf)),
        t
      );
    }
    function mu(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Yn(t);
        if (t.$$typeof === Na) return St(t);
      }
      throw Error(x(438, String(t)));
    }
    function Po(t) {
      var a = null,
        e = O.updateQueue;
      if ((e !== null && (a = e.memoCache), a == null)) {
        var l = O.alternate;
        l !== null &&
          ((l = l.updateQueue),
          l !== null &&
            ((l = l.memoCache),
            l != null &&
              (a = {
                data: l.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (a == null && (a = { data: [], index: 0 }),
        e === null && ((e = pu()), (O.updateQueue = e)),
        (e.memoCache = a),
        (e = a.data[a.index]),
        e === void 0)
      )
        for (e = a.data[a.index] = Array(t), l = 0; l < t; l++) e[l] = V1;
      return (a.index++, e);
    }
    function Ba(t, a) {
      return typeof a == "function" ? a(t) : a;
    }
    function Si(t) {
      var a = ut();
      return _o(a, Z, t);
    }
    function _o(t, a, e) {
      var l = t.queue;
      if (l === null) throw Error(x(311));
      l.lastRenderedReducer = e;
      var n = t.baseQueue,
        i = l.pending;
      if (i !== null) {
        if (n !== null) {
          var u = n.next;
          ((n.next = i.next), (i.next = u));
        }
        ((a.baseQueue = n = i), (l.pending = null));
      }
      if (((i = t.baseState), n === null)) t.memoizedState = i;
      else {
        a = n.next;
        var c = (u = null),
          o = null,
          b = a,
          m = !1;
        do {
          var g = b.lane & -536870913;
          if (g !== b.lane ? (Y & g) === g : (Ua & g) === g) {
            var s = b.revertLane;
            if (s === 0)
              (o !== null &&
                (o = o.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: b.action,
                    hasEagerState: b.hasEagerState,
                    eagerState: b.eagerState,
                    next: null,
                  }),
                g === gl && (m = !0));
            else if ((Ua & s) === s) {
              ((b = b.next), s === gl && (m = !0));
              continue;
            } else
              ((g = {
                lane: 0,
                revertLane: b.revertLane,
                gesture: null,
                action: b.action,
                hasEagerState: b.hasEagerState,
                eagerState: b.eagerState,
                next: null,
              }),
                o === null ? ((c = o = g), (u = i)) : (o = o.next = g),
                (O.lanes |= s),
                (re |= s));
            ((g = b.action),
              Oe && e(i, g),
              (i = b.hasEagerState ? b.eagerState : e(i, g)));
          } else
            ((s = {
              lane: g,
              revertLane: b.revertLane,
              gesture: b.gesture,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null,
            }),
              o === null ? ((c = o = s), (u = i)) : (o = o.next = s),
              (O.lanes |= g),
              (re |= g));
          b = b.next;
        } while (b !== null && b !== a);
        if (
          (o === null ? (u = i) : (o.next = c),
          !Lt(i, t.memoizedState) && ((rt = !0), m && ((e = dl), e !== null)))
        )
          throw e;
        ((t.memoizedState = i),
          (t.baseState = u),
          (t.baseQueue = o),
          (l.lastRenderedState = i));
      }
      return (n === null && (l.lanes = 0), [t.memoizedState, l.dispatch]);
    }
    function dc(t) {
      var a = ut(),
        e = a.queue;
      if (e === null) throw Error(x(311));
      e.lastRenderedReducer = t;
      var l = e.dispatch,
        n = e.pending,
        i = a.memoizedState;
      if (n !== null) {
        e.pending = null;
        var u = (n = n.next);
        do ((i = t(i, u.action)), (u = u.next));
        while (u !== n);
        (Lt(i, a.memoizedState) || (rt = !0),
          (a.memoizedState = i),
          a.baseQueue === null && (a.baseState = i),
          (e.lastRenderedState = i));
      }
      return [i, l];
    }
    function Xs(t, a, e) {
      var l = O,
        n = ut(),
        i = j;
      if (i) {
        if (e === void 0) throw Error(x(407));
        e = e();
      } else e = a();
      var u = !Lt((Z || n).memoizedState, e);
      if (
        (u && ((n.memoizedState = e), (rt = !0)),
        (n = n.queue),
        $o(Vs.bind(null, l, n, t), [t]),
        n.getSnapshot !== a || u || (ot !== null && ot.memoizedState.tag & 1))
      ) {
        if (
          ((l.flags |= 2048),
          xl(9, { destroy: void 0 }, js.bind(null, l, n, e, a), null),
          J === null)
        )
          throw Error(x(349));
        i || (Ua & 127) !== 0 || Ys(l, a, e);
      }
      return e;
    }
    function Ys(t, a, e) {
      ((t.flags |= 16384),
        (t = { getSnapshot: a, value: e }),
        (a = O.updateQueue),
        a === null
          ? ((a = pu()), (O.updateQueue = a), (a.stores = [t]))
          : ((e = a.stores), e === null ? (a.stores = [t]) : e.push(t)));
    }
    function js(t, a, e, l) {
      ((a.value = e), (a.getSnapshot = l), qs(a) && Gs(t));
    }
    function Vs(t, a, e) {
      return e(function () {
        qs(a) && Gs(t);
      });
    }
    function qs(t) {
      var a = t.getSnapshot;
      t = t.value;
      try {
        var e = a();
        return !Lt(t, e);
      } catch {
        return !0;
      }
    }
    function Gs(t) {
      var a = De(t, 2);
      a !== null && Bt(a, t, 2);
    }
    function to(t) {
      var a = Tt();
      if (typeof t == "function") {
        var e = t;
        if (((t = e()), Oe)) {
          Wa(!0);
          try {
            e();
          } finally {
            Wa(!1);
          }
        }
      }
      return (
        (a.memoizedState = a.baseState = t),
        (a.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ba,
          lastRenderedState: t,
        }),
        a
      );
    }
    function ks(t, a, e, l) {
      return ((t.baseState = e), _o(t, Z, typeof l == "function" ? l : Ba));
    }
    function am(t, a, e, l, n) {
      if (gu(t)) throw Error(x(485));
      if (((t = a.action), t !== null)) {
        var i = {
          payload: n,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (u) {
            i.listeners.push(u);
          },
        };
        (N.T !== null ? e(!0) : (i.isTransition = !1),
          l(i),
          (e = a.pending),
          e === null
            ? ((i.next = a.pending = i), Qs(a, i))
            : ((i.next = e.next), (a.pending = e.next = i)));
      }
    }
    function Qs(t, a) {
      var e = a.action,
        l = a.payload,
        n = t.state;
      if (a.isTransition) {
        var i = N.T,
          u = {};
        N.T = u;
        try {
          var c = e(n, l),
            o = N.S;
          (o !== null && o(u, c), kd(t, a, c));
        } catch (b) {
          ao(t, a, b);
        } finally {
          (i !== null && u.types !== null && (i.types = u.types), (N.T = i));
        }
      } else
        try {
          ((i = e(n, l)), kd(t, a, i));
        } catch (b) {
          ao(t, a, b);
        }
    }
    function kd(t, a, e) {
      e !== null && typeof e == "object" && typeof e.then == "function"
        ? e.then(
            function (l) {
              Qd(t, a, l);
            },
            function (l) {
              return ao(t, a, l);
            },
          )
        : Qd(t, a, e);
    }
    function Qd(t, a, e) {
      ((a.status = "fulfilled"),
        (a.value = e),
        Ls(a),
        (t.state = e),
        (a = t.pending),
        a !== null &&
          ((e = a.next),
          e === a
            ? (t.pending = null)
            : ((e = e.next), (a.next = e), Qs(t, e))));
    }
    function ao(t, a, e) {
      var l = t.pending;
      if (((t.pending = null), l !== null)) {
        l = l.next;
        do ((a.status = "rejected"), (a.reason = e), Ls(a), (a = a.next));
        while (a !== l);
      }
      t.action = null;
    }
    function Ls(t) {
      t = t.listeners;
      for (var a = 0; a < t.length; a++) (0, t[a])();
    }
    function Zs(t, a) {
      return a;
    }
    function Ld(t, a) {
      if (j) {
        var e = J.formState;
        if (e !== null) {
          t: {
            var l = O;
            if (j) {
              if (I) {
                a: {
                  for (var n = I, i = $t; n.nodeType !== 8;) {
                    if (!i) {
                      n = null;
                      break a;
                    }
                    if (((n = aa(n.nextSibling)), n === null)) {
                      n = null;
                      break a;
                    }
                  }
                  ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
                }
                if (n) {
                  ((I = aa(n.nextSibling)), (l = n.data === "F!"));
                  break t;
                }
              }
              fe(l);
            }
            l = !1;
          }
          l && (a = e[0]);
        }
      }
      return (
        (e = Tt()),
        (e.memoizedState = e.baseState = a),
        (l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Zs,
          lastRenderedState: a,
        }),
        (e.queue = l),
        (e = c0.bind(null, O, l)),
        (l.dispatch = e),
        (l = to(!1)),
        (i = lf.bind(null, O, !1, l.queue)),
        (l = Tt()),
        (n = { state: a, dispatch: null, action: t, pending: null }),
        (l.queue = n),
        (e = am.bind(null, O, n, i, e)),
        (n.dispatch = e),
        (l.memoizedState = t),
        [a, e, !1]
      );
    }
    function Zd(t) {
      var a = ut();
      return Js(a, Z, t);
    }
    function Js(t, a, e) {
      if (
        ((a = _o(t, a, Zs)[0]),
        (t = Si(Ba)[0]),
        typeof a == "object" && a !== null && typeof a.then == "function")
      )
        try {
          var l = Yn(a);
        } catch (u) {
          throw u === Tl ? bu : u;
        }
      else l = a;
      a = ut();
      var n = a.queue,
        i = n.dispatch;
      return (
        e !== a.memoizedState &&
          ((O.flags |= 2048),
          xl(9, { destroy: void 0 }, em.bind(null, n, e), null)),
        [l, i, t]
      );
    }
    function em(t, a) {
      t.action = a;
    }
    function Jd(t) {
      var a = ut(),
        e = Z;
      if (e !== null) return Js(a, e, t);
      (ut(), (a = a.memoizedState), (e = ut()));
      var l = e.queue.dispatch;
      return ((e.memoizedState = t), [a, l, !1]);
    }
    function xl(t, a, e, l) {
      return (
        (t = { tag: t, create: e, deps: l, inst: a, next: null }),
        (a = O.updateQueue),
        a === null && ((a = pu()), (O.updateQueue = a)),
        (e = a.lastEffect),
        e === null
          ? (a.lastEffect = t.next = t)
          : ((l = e.next), (e.next = t), (t.next = l), (a.lastEffect = t)),
        t
      );
    }
    function Ks() {
      return ut().memoizedState;
    }
    function Ai(t, a, e, l) {
      var n = Tt();
      ((O.flags |= t),
        (n.memoizedState = xl(
          1 | a,
          { destroy: void 0 },
          e,
          l === void 0 ? null : l,
        )));
    }
    function hu(t, a, e, l) {
      var n = ut();
      l = l === void 0 ? null : l;
      var i = n.memoizedState.inst;
      Z !== null && l !== null && Jo(l, Z.memoizedState.deps)
        ? (n.memoizedState = xl(a, i, e, l))
        : ((O.flags |= t), (n.memoizedState = xl(1 | a, i, e, l)));
    }
    function Kd(t, a) {
      Ai(8390656, 8, t, a);
    }
    function $o(t, a) {
      hu(2048, 8, t, a);
    }
    function lm(t) {
      O.flags |= 4;
      var a = O.updateQueue;
      if (a === null) ((a = pu()), (O.updateQueue = a), (a.events = [t]));
      else {
        var e = a.events;
        e === null ? (a.events = [t]) : e.push(t);
      }
    }
    function Ws(t) {
      var a = ut().memoizedState;
      return (
        lm({ ref: a, nextImpl: t }),
        function () {
          if ((V & 2) !== 0) throw Error(x(440));
          return a.impl.apply(void 0, arguments);
        }
      );
    }
    function Fs(t, a) {
      return hu(4, 2, t, a);
    }
    function Is(t, a) {
      return hu(4, 4, t, a);
    }
    function Ps(t, a) {
      if (typeof a == "function") {
        t = t();
        var e = a(t);
        return function () {
          typeof e == "function" ? e() : a(null);
        };
      }
      if (a != null)
        return (
          (t = t()),
          (a.current = t),
          function () {
            a.current = null;
          }
        );
    }
    function _s(t, a, e) {
      ((e = e != null ? e.concat([t]) : null),
        hu(4, 4, Ps.bind(null, a, t), e));
    }
    function tf() {}
    function $s(t, a) {
      var e = ut();
      a = a === void 0 ? null : a;
      var l = e.memoizedState;
      return a !== null && Jo(a, l[1]) ? l[0] : ((e.memoizedState = [t, a]), t);
    }
    function t0(t, a) {
      var e = ut();
      a = a === void 0 ? null : a;
      var l = e.memoizedState;
      if (a !== null && Jo(a, l[1])) return l[0];
      if (((l = t()), Oe)) {
        Wa(!0);
        try {
          t();
        } finally {
          Wa(!1);
        }
      }
      return ((e.memoizedState = [l, a]), l);
    }
    function af(t, a, e) {
      return e === void 0 || ((Ua & 1073741824) !== 0 && (Y & 261930) === 0)
        ? (t.memoizedState = a)
        : ((t.memoizedState = e), (t = k0()), (O.lanes |= t), (re |= t), e);
    }
    function a0(t, a, e, l) {
      return Lt(e, a)
        ? e
        : wl.current !== null
          ? ((t = af(t, e, l)), Lt(t, a) || (rt = !0), t)
          : (Ua & 42) === 0 || ((Ua & 1073741824) !== 0 && (Y & 261930) === 0)
            ? ((rt = !0), (t.memoizedState = e))
            : ((t = k0()), (O.lanes |= t), (re |= t), a);
    }
    function e0(t, a, e, l, n) {
      var i = q.p;
      q.p = i !== 0 && 8 > i ? i : 8;
      var u = N.T,
        c = {};
      ((N.T = c), lf(t, !1, a, e));
      try {
        var o = n(),
          b = N.S;
        if (
          (b !== null && b(c, o),
          o !== null && typeof o == "object" && typeof o.then == "function")
        ) {
          var m = _p(o, l);
          dn(t, a, m, Qt(t));
        } else dn(t, a, l, Qt(t));
      } catch (g) {
        dn(t, a, { then: function () {}, status: "rejected", reason: g }, Qt());
      } finally {
        ((q.p = i),
          u !== null && c.types !== null && (u.types = c.types),
          (N.T = u));
      }
    }
    function nm() {}
    function eo(t, a, e, l) {
      if (t.tag !== 5) throw Error(x(476));
      var n = l0(t).queue;
      e0(
        t,
        n,
        a,
        ve,
        e === null
          ? nm
          : function () {
              return (n0(t), e(l));
            },
      );
    }
    function l0(t) {
      var a = t.memoizedState;
      if (a !== null) return a;
      a = {
        memoizedState: ve,
        baseState: ve,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ba,
          lastRenderedState: ve,
        },
        next: null,
      };
      var e = {};
      return (
        (a.next = {
          memoizedState: e,
          baseState: e,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ba,
            lastRenderedState: e,
          },
          next: null,
        }),
        (t.memoizedState = a),
        (t = t.alternate),
        t !== null && (t.memoizedState = a),
        a
      );
    }
    function n0(t) {
      var a = l0(t);
      (a.next === null && (a = t.alternate.memoizedState),
        dn(t, a.next.queue, {}, Qt()));
    }
    function ef() {
      return St(En);
    }
    function i0() {
      return ut().memoizedState;
    }
    function u0() {
      return ut().memoizedState;
    }
    function im(t) {
      for (var a = t.return; a !== null;) {
        switch (a.tag) {
          case 24:
          case 3:
            var e = Qt();
            t = ae(e);
            var l = ee(a, t, e);
            (l !== null && (Bt(l, a, e), cn(l, a, e)),
              (a = { cache: Go() }),
              (t.payload = a));
            return;
        }
        a = a.return;
      }
    }
    function um(t, a, e) {
      var l = Qt();
      ((e = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        gu(t)
          ? o0(a, e)
          : ((e = Yo(t, a, e, l)), e !== null && (Bt(e, t, l), f0(e, a, l))));
    }
    function c0(t, a, e) {
      var l = Qt();
      dn(t, a, e, l);
    }
    function dn(t, a, e, l) {
      var n = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (gu(t)) o0(a, n);
      else {
        var i = t.alternate;
        if (
          t.lanes === 0 &&
          (i === null || i.lanes === 0) &&
          ((i = a.lastRenderedReducer), i !== null)
        )
          try {
            var u = a.lastRenderedState,
              c = i(u, e);
            if (((n.hasEagerState = !0), (n.eagerState = c), Lt(c, u)))
              return (su(t, a, n, 0), J === null && ru(), !1);
          } catch {
          } finally {
          }
        if (((e = Yo(t, a, n, l)), e !== null))
          return (Bt(e, t, l), f0(e, a, l), !0);
      }
      return !1;
    }
    function lf(t, a, e, l) {
      if (
        ((l = {
          lane: 2,
          revertLane: bf(),
          gesture: null,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        gu(t))
      ) {
        if (a) throw Error(x(479));
      } else ((a = Yo(t, e, l, 2)), a !== null && Bt(a, t, 2));
    }
    function gu(t) {
      var a = t.alternate;
      return t === O || (a !== null && a === O);
    }
    function o0(t, a) {
      sl = Li = !0;
      var e = t.pending;
      (e === null ? (a.next = a) : ((a.next = e.next), (e.next = a)),
        (t.pending = a));
    }
    function f0(t, a, e) {
      if ((e & 4194048) !== 0) {
        var l = a.lanes;
        ((l &= t.pendingLanes), (e |= l), (a.lanes = e), Wr(t, e));
      }
    }
    var An = {
      readContext: St,
      use: mu,
      useCallback: lt,
      useContext: lt,
      useEffect: lt,
      useImperativeHandle: lt,
      useLayoutEffect: lt,
      useInsertionEffect: lt,
      useMemo: lt,
      useReducer: lt,
      useRef: lt,
      useState: lt,
      useDebugValue: lt,
      useDeferredValue: lt,
      useTransition: lt,
      useSyncExternalStore: lt,
      useId: lt,
      useHostTransitionStatus: lt,
      useFormState: lt,
      useActionState: lt,
      useOptimistic: lt,
      useMemoCache: lt,
      useCacheRefresh: lt,
    };
    An.useEffectEvent = lt;
    var d0 = {
        readContext: St,
        use: mu,
        useCallback: function (t, a) {
          return ((Tt().memoizedState = [t, a === void 0 ? null : a]), t);
        },
        useContext: St,
        useEffect: Kd,
        useImperativeHandle: function (t, a, e) {
          ((e = e != null ? e.concat([t]) : null),
            Ai(4194308, 4, Ps.bind(null, a, t), e));
        },
        useLayoutEffect: function (t, a) {
          return Ai(4194308, 4, t, a);
        },
        useInsertionEffect: function (t, a) {
          Ai(4, 2, t, a);
        },
        useMemo: function (t, a) {
          var e = Tt();
          a = a === void 0 ? null : a;
          var l = t();
          if (Oe) {
            Wa(!0);
            try {
              t();
            } finally {
              Wa(!1);
            }
          }
          return ((e.memoizedState = [l, a]), l);
        },
        useReducer: function (t, a, e) {
          var l = Tt();
          if (e !== void 0) {
            var n = e(a);
            if (Oe) {
              Wa(!0);
              try {
                e(a);
              } finally {
                Wa(!1);
              }
            }
          } else n = a;
          return (
            (l.memoizedState = l.baseState = n),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: n,
            }),
            (l.queue = t),
            (t = t.dispatch = um.bind(null, O, t)),
            [l.memoizedState, t]
          );
        },
        useRef: function (t) {
          var a = Tt();
          return ((t = { current: t }), (a.memoizedState = t));
        },
        useState: function (t) {
          t = to(t);
          var a = t.queue,
            e = c0.bind(null, O, a);
          return ((a.dispatch = e), [t.memoizedState, e]);
        },
        useDebugValue: tf,
        useDeferredValue: function (t, a) {
          var e = Tt();
          return af(e, t, a);
        },
        useTransition: function () {
          var t = to(!1);
          return (
            (t = e0.bind(null, O, t.queue, !0, !1)),
            (Tt().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, a, e) {
          var l = O,
            n = Tt();
          if (j) {
            if (e === void 0) throw Error(x(407));
            e = e();
          } else {
            if (((e = a()), J === null)) throw Error(x(349));
            (Y & 127) !== 0 || Ys(l, a, e);
          }
          n.memoizedState = e;
          var i = { value: e, getSnapshot: a };
          return (
            (n.queue = i),
            Kd(Vs.bind(null, l, i, t), [t]),
            (l.flags |= 2048),
            xl(9, { destroy: void 0 }, js.bind(null, l, i, e, a), null),
            e
          );
        },
        useId: function () {
          var t = Tt(),
            a = J.identifierPrefix;
          if (j) {
            var e = da,
              l = fa;
            ((e = (l & ~(1 << (32 - kt(l) - 1))).toString(32) + e),
              (a = "_" + a + "R_" + e),
              (e = Zi++),
              0 < e && (a += "H" + e.toString(32)),
              (a += "_"));
          } else ((e = $p++), (a = "_" + a + "r_" + e.toString(32) + "_"));
          return (t.memoizedState = a);
        },
        useHostTransitionStatus: ef,
        useFormState: Ld,
        useActionState: Ld,
        useOptimistic: function (t) {
          var a = Tt();
          a.memoizedState = a.baseState = t;
          var e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (a.queue = e),
            (a = lf.bind(null, O, !0, e)),
            (e.dispatch = a),
            [t, a]
          );
        },
        useMemoCache: Po,
        useCacheRefresh: function () {
          return (Tt().memoizedState = im.bind(null, O));
        },
        useEffectEvent: function (t) {
          var a = Tt(),
            e = { impl: t };
          return (
            (a.memoizedState = e),
            function () {
              if ((V & 2) !== 0) throw Error(x(440));
              return e.impl.apply(void 0, arguments);
            }
          );
        },
      },
      nf = {
        readContext: St,
        use: mu,
        useCallback: $s,
        useContext: St,
        useEffect: $o,
        useImperativeHandle: _s,
        useInsertionEffect: Fs,
        useLayoutEffect: Is,
        useMemo: t0,
        useReducer: Si,
        useRef: Ks,
        useState: function () {
          return Si(Ba);
        },
        useDebugValue: tf,
        useDeferredValue: function (t, a) {
          var e = ut();
          return a0(e, Z.memoizedState, t, a);
        },
        useTransition: function () {
          var t = Si(Ba)[0],
            a = ut().memoizedState;
          return [typeof t == "boolean" ? t : Yn(t), a];
        },
        useSyncExternalStore: Xs,
        useId: i0,
        useHostTransitionStatus: ef,
        useFormState: Zd,
        useActionState: Zd,
        useOptimistic: function (t, a) {
          var e = ut();
          return ks(e, Z, t, a);
        },
        useMemoCache: Po,
        useCacheRefresh: u0,
      };
    nf.useEffectEvent = Ws;
    var r0 = {
      readContext: St,
      use: mu,
      useCallback: $s,
      useContext: St,
      useEffect: $o,
      useImperativeHandle: _s,
      useInsertionEffect: Fs,
      useLayoutEffect: Is,
      useMemo: t0,
      useReducer: dc,
      useRef: Ks,
      useState: function () {
        return dc(Ba);
      },
      useDebugValue: tf,
      useDeferredValue: function (t, a) {
        var e = ut();
        return Z === null ? af(e, t, a) : a0(e, Z.memoizedState, t, a);
      },
      useTransition: function () {
        var t = dc(Ba)[0],
          a = ut().memoizedState;
        return [typeof t == "boolean" ? t : Yn(t), a];
      },
      useSyncExternalStore: Xs,
      useId: i0,
      useHostTransitionStatus: ef,
      useFormState: Jd,
      useActionState: Jd,
      useOptimistic: function (t, a) {
        var e = ut();
        return Z !== null
          ? ks(e, Z, t, a)
          : ((e.baseState = t), [t, e.queue.dispatch]);
      },
      useMemoCache: Po,
      useCacheRefresh: u0,
    };
    r0.useEffectEvent = Ws;
    function rc(t, a, e, l) {
      ((a = t.memoizedState),
        (e = e(l, a)),
        (e = e == null ? a : P({}, a, e)),
        (t.memoizedState = e),
        t.lanes === 0 && (t.updateQueue.baseState = e));
    }
    var lo = {
      enqueueSetState: function (t, a, e) {
        t = t._reactInternals;
        var l = Qt(),
          n = ae(l);
        ((n.payload = a),
          e != null && (n.callback = e),
          (a = ee(t, n, l)),
          a !== null && (Bt(a, t, l), cn(a, t, l)));
      },
      enqueueReplaceState: function (t, a, e) {
        t = t._reactInternals;
        var l = Qt(),
          n = ae(l);
        ((n.tag = 1),
          (n.payload = a),
          e != null && (n.callback = e),
          (a = ee(t, n, l)),
          a !== null && (Bt(a, t, l), cn(a, t, l)));
      },
      enqueueForceUpdate: function (t, a) {
        t = t._reactInternals;
        var e = Qt(),
          l = ae(e);
        ((l.tag = 2),
          a != null && (l.callback = a),
          (a = ee(t, l, e)),
          a !== null && (Bt(a, t, e), cn(a, t, e)));
      },
    };
    function Wd(t, a, e, l, n, i, u) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(l, i, u)
          : a.prototype && a.prototype.isPureReactComponent
            ? !xn(e, l) || !xn(n, i)
            : !0
      );
    }
    function Fd(t, a, e, l) {
      ((t = a.state),
        typeof a.componentWillReceiveProps == "function" &&
          a.componentWillReceiveProps(e, l),
        typeof a.UNSAFE_componentWillReceiveProps == "function" &&
          a.UNSAFE_componentWillReceiveProps(e, l),
        a.state !== t && lo.enqueueReplaceState(a, a.state, null));
    }
    function Ce(t, a) {
      var e = a;
      if ("ref" in a) {
        e = {};
        for (var l in a) l !== "ref" && (e[l] = a[l]);
      }
      if ((t = t.defaultProps)) {
        e === a && (e = P({}, e));
        for (var n in t) e[n] === void 0 && (e[n] = t[n]);
      }
      return e;
    }
    function s0(t) {
      Yi(t);
    }
    function b0(t) {
      console.error(t);
    }
    function p0(t) {
      Yi(t);
    }
    function Ji(t, a) {
      try {
        var e = t.onUncaughtError;
        e(a.value, { componentStack: a.stack });
      } catch (l) {
        setTimeout(function () {
          throw l;
        });
      }
    }
    function Id(t, a, e) {
      try {
        var l = t.onCaughtError;
        l(e.value, {
          componentStack: e.stack,
          errorBoundary: a.tag === 1 ? a.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function no(t, a, e) {
      return (
        (e = ae(e)),
        (e.tag = 3),
        (e.payload = { element: null }),
        (e.callback = function () {
          Ji(t, a);
        }),
        e
      );
    }
    function m0(t) {
      return ((t = ae(t)), (t.tag = 3), t);
    }
    function h0(t, a, e, l) {
      var n = e.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var i = l.value;
        ((t.payload = function () {
          return n(i);
        }),
          (t.callback = function () {
            Id(a, e, l);
          }));
      }
      var u = e.stateNode;
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (t.callback = function () {
          (Id(a, e, l),
            typeof n != "function" &&
              (le === null ? (le = new Set([this])) : le.add(this)));
          var c = l.stack;
          this.componentDidCatch(l.value, {
            componentStack: c !== null ? c : "",
          });
        });
    }
    function cm(t, a, e, l, n) {
      if (
        ((e.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
      ) {
        if (
          ((a = e.alternate),
          a !== null && El(a, e, n, !0),
          (e = Zt.current),
          e !== null)
        ) {
          switch (e.tag) {
            case 31:
            case 13:
              return (
                ta === null
                  ? Pi()
                  : e.alternate === null && nt === 0 && (nt = 3),
                (e.flags &= -257),
                (e.flags |= 65536),
                (e.lanes = n),
                l === Gi
                  ? (e.flags |= 16384)
                  : ((a = e.updateQueue),
                    a === null ? (e.updateQueue = new Set([l])) : a.add(l),
                    zc(t, l, n)),
                !1
              );
            case 22:
              return (
                (e.flags |= 65536),
                l === Gi
                  ? (e.flags |= 16384)
                  : ((a = e.updateQueue),
                    a === null
                      ? ((a = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([l]),
                        }),
                        (e.updateQueue = a))
                      : ((e = a.retryQueue),
                        e === null ? (a.retryQueue = new Set([l])) : e.add(l)),
                    zc(t, l, n)),
                !1
              );
          }
          throw Error(x(435, e.tag));
        }
        return (zc(t, l, n), Pi(), !1);
      }
      if (j)
        return (
          (a = Zt.current),
          a !== null
            ? ((a.flags & 65536) === 0 && (a.flags |= 256),
              (a.flags |= 65536),
              (a.lanes = n),
              l !== Zc && ((t = Error(x(422), { cause: l })), vn(_t(t, e))))
            : (l !== Zc && ((a = Error(x(423), { cause: l })), vn(_t(a, e))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (n &= -n),
              (t.lanes |= n),
              (l = _t(l, e)),
              (n = no(t.stateNode, l, n)),
              fc(t, n),
              nt !== 4 && (nt = 2)),
          !1
        );
      var i = Error(x(520), { cause: l });
      if (
        ((i = _t(i, e)),
        bn === null ? (bn = [i]) : bn.push(i),
        nt !== 4 && (nt = 2),
        a === null)
      )
        return !0;
      ((l = _t(l, e)), (e = a));
      do {
        switch (e.tag) {
          case 3:
            return (
              (e.flags |= 65536),
              (t = n & -n),
              (e.lanes |= t),
              (t = no(e.stateNode, l, t)),
              fc(e, t),
              !1
            );
          case 1:
            if (
              ((a = e.type),
              (i = e.stateNode),
              (e.flags & 128) === 0 &&
                (typeof a.getDerivedStateFromError == "function" ||
                  (i !== null &&
                    typeof i.componentDidCatch == "function" &&
                    (le === null || !le.has(i)))))
            )
              return (
                (e.flags |= 65536),
                (n &= -n),
                (e.lanes |= n),
                (n = m0(n)),
                h0(n, t, e, l),
                fc(e, n),
                !1
              );
        }
        e = e.return;
      } while (e !== null);
      return !1;
    }
    var uf = Error(x(461)),
      rt = !1;
    function yt(t, a, e, l) {
      a.child = t === null ? Cs(a, null, e, l) : Te(a, t.child, e, l);
    }
    function Pd(t, a, e, l, n) {
      e = e.render;
      var i = a.ref;
      if ("ref" in l) {
        var u = {};
        for (var c in l) c !== "ref" && (u[c] = l[c]);
      } else u = l;
      return (
        Ee(a),
        (l = Ko(t, a, e, u, i, n)),
        (c = Wo()),
        t !== null && !rt
          ? (Fo(t, a, n), Da(t, a, n))
          : (j && c && Vo(a), (a.flags |= 1), yt(t, a, l, n), a.child)
      );
    }
    function _d(t, a, e, l, n) {
      if (t === null) {
        var i = e.type;
        return typeof i == "function" &&
          !jo(i) &&
          i.defaultProps === void 0 &&
          e.compare === null
          ? ((a.tag = 15), (a.type = i), g0(t, a, i, l, n))
          : ((t = vi(e.type, null, l, a, a.mode, n)),
            (t.ref = a.ref),
            (t.return = a),
            (a.child = t));
      }
      if (((i = t.child), !cf(t, n))) {
        var u = i.memoizedProps;
        if (
          ((e = e.compare),
          (e = e !== null ? e : xn),
          e(u, l) && t.ref === a.ref)
        )
          return Da(t, a, n);
      }
      return (
        (a.flags |= 1),
        (t = Ta(i, l)),
        (t.ref = a.ref),
        (t.return = a),
        (a.child = t)
      );
    }
    function g0(t, a, e, l, n) {
      if (t !== null) {
        var i = t.memoizedProps;
        if (xn(i, l) && t.ref === a.ref)
          if (((rt = !1), (a.pendingProps = l = i), cf(t, n)))
            (t.flags & 131072) !== 0 && (rt = !0);
          else return ((a.lanes = t.lanes), Da(t, a, n));
      }
      return io(t, a, e, l, n);
    }
    function w0(t, a, e, l) {
      var n = l.children,
        i = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          a.stateNode === null &&
          (a.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.mode === "hidden")
      ) {
        if ((a.flags & 128) !== 0) {
          if (((i = i !== null ? i.baseLanes | e : e), t !== null)) {
            for (l = a.child = t.child, n = 0; l !== null;)
              ((n = n | l.lanes | l.childLanes), (l = l.sibling));
            l = n & ~i;
          } else ((l = 0), (a.child = null));
          return $d(t, a, i, e, l);
        }
        if ((e & 536870912) !== 0)
          ((a.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && zi(a, i !== null ? i.cachePool : null),
            i !== null ? Gd(a, i) : _c(),
            Bs(a));
        else
          return (
            (l = a.lanes = 536870912),
            $d(t, a, i !== null ? i.baseLanes | e : e, e, l)
          );
      } else
        i !== null
          ? (zi(a, i.cachePool), Gd(a, i), Ja(a), (a.memoizedState = null))
          : (t !== null && zi(a, null), _c(), Ja(a));
      return (yt(t, a, n, e), a.child);
    }
    function tn(t, a) {
      return (
        (t !== null && t.tag === 22) ||
          a.stateNode !== null ||
          (a.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        a.sibling
      );
    }
    function $d(t, a, e, l, n) {
      var i = ko();
      return (
        (i = i === null ? null : { parent: dt._currentValue, pool: i }),
        (a.memoizedState = { baseLanes: e, cachePool: i }),
        t !== null && zi(a, null),
        _c(),
        Bs(a),
        t !== null && El(t, a, l, !0),
        (a.childLanes = n),
        null
      );
    }
    function Ni(t, a) {
      return (
        (a = Ki({ mode: a.mode, children: a.children }, t.mode)),
        (a.ref = t.ref),
        (t.child = a),
        (a.return = t),
        a
      );
    }
    function tr(t, a, e) {
      return (
        Te(a, t.child, null, e),
        (t = Ni(a, a.pendingProps)),
        (t.flags |= 2),
        Yt(a),
        (a.memoizedState = null),
        t
      );
    }
    function om(t, a, e) {
      var l = a.pendingProps,
        n = (a.flags & 128) !== 0;
      if (((a.flags &= -129), t === null)) {
        if (j) {
          if (l.mode === "hidden")
            return ((t = Ni(a, l)), (a.lanes = 536870912), tn(null, t));
          if (
            ($c(a),
            (t = I)
              ? ((t = db(t, $t)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((a.memoizedState = {
                    dehydrated: t,
                    treeContext: oe !== null ? { id: fa, overflow: da } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = Ss(t)),
                  (e.return = a),
                  (a.child = e),
                  (zt = a),
                  (I = null)))
              : (t = null),
            t === null)
          )
            throw fe(a);
          return ((a.lanes = 536870912), null);
        }
        return Ni(a, l);
      }
      var i = t.memoizedState;
      if (i !== null) {
        var u = i.dehydrated;
        if (($c(a), n))
          if (a.flags & 256) ((a.flags &= -257), (a = tr(t, a, e)));
          else if (a.memoizedState !== null)
            ((a.child = t.child), (a.flags |= 128), (a = null));
          else throw Error(x(558));
        else if (
          (rt || El(t, a, e, !1), (n = (e & t.childLanes) !== 0), rt || n)
        ) {
          if (
            ((l = J),
            l !== null && ((u = Fr(l, e)), u !== 0 && u !== i.retryLane))
          )
            throw ((i.retryLane = u), De(t, u), Bt(l, t, u), uf);
          (Pi(), (a = tr(t, a, e)));
        } else
          ((t = i.treeContext),
            (I = aa(u.nextSibling)),
            (zt = a),
            (j = !0),
            (te = null),
            ($t = !1),
            t !== null && Ns(a, t),
            (a = Ni(a, l)),
            (a.flags |= 4096));
        return a;
      }
      return (
        (t = Ta(t.child, { mode: l.mode, children: l.children })),
        (t.ref = a.ref),
        (a.child = t),
        (t.return = a),
        t
      );
    }
    function Mi(t, a) {
      var e = a.ref;
      if (e === null) t !== null && t.ref !== null && (a.flags |= 4194816);
      else {
        if (typeof e != "function" && typeof e != "object") throw Error(x(284));
        (t === null || t.ref !== e) && (a.flags |= 4194816);
      }
    }
    function io(t, a, e, l, n) {
      return (
        Ee(a),
        (e = Ko(t, a, e, l, void 0, n)),
        (l = Wo()),
        t !== null && !rt
          ? (Fo(t, a, n), Da(t, a, n))
          : (j && l && Vo(a), (a.flags |= 1), yt(t, a, e, n), a.child)
      );
    }
    function ar(t, a, e, l, n, i) {
      return (
        Ee(a),
        (a.updateQueue = null),
        (e = Rs(a, l, e, n)),
        Ds(t),
        (l = Wo()),
        t !== null && !rt
          ? (Fo(t, a, i), Da(t, a, i))
          : (j && l && Vo(a), (a.flags |= 1), yt(t, a, e, i), a.child)
      );
    }
    function er(t, a, e, l, n) {
      if ((Ee(a), a.stateNode === null)) {
        var i = ll,
          u = e.contextType;
        (typeof u == "object" && u !== null && (i = St(u)),
          (i = new e(l, i)),
          (a.memoizedState =
            i.state !== null && i.state !== void 0 ? i.state : null),
          (i.updater = lo),
          (a.stateNode = i),
          (i._reactInternals = a),
          (i = a.stateNode),
          (i.props = l),
          (i.state = a.memoizedState),
          (i.refs = {}),
          Lo(a),
          (u = e.contextType),
          (i.context = typeof u == "object" && u !== null ? St(u) : ll),
          (i.state = a.memoizedState),
          (u = e.getDerivedStateFromProps),
          typeof u == "function" &&
            (rc(a, e, u, l), (i.state = a.memoizedState)),
          typeof e.getDerivedStateFromProps == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function" ||
            (typeof i.UNSAFE_componentWillMount != "function" &&
              typeof i.componentWillMount != "function") ||
            ((u = i.state),
            typeof i.componentWillMount == "function" && i.componentWillMount(),
            typeof i.UNSAFE_componentWillMount == "function" &&
              i.UNSAFE_componentWillMount(),
            u !== i.state && lo.enqueueReplaceState(i, i.state, null),
            fn(a, l, i, n),
            on(),
            (i.state = a.memoizedState)),
          typeof i.componentDidMount == "function" && (a.flags |= 4194308),
          (l = !0));
      } else if (t === null) {
        i = a.stateNode;
        var c = a.memoizedProps,
          o = Ce(e, c);
        i.props = o;
        var b = i.context,
          m = e.contextType;
        ((u = ll), typeof m == "object" && m !== null && (u = St(m)));
        var g = e.getDerivedStateFromProps;
        ((m =
          typeof g == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function"),
          (c = a.pendingProps !== c),
          m ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((c || b !== u) && Fd(a, i, l, u)),
          (Qa = !1));
        var s = a.memoizedState;
        ((i.state = s),
          fn(a, l, i, n),
          on(),
          (b = a.memoizedState),
          c || s !== b || Qa
            ? (typeof g == "function" &&
                (rc(a, e, g, l), (b = a.memoizedState)),
              (o = Qa || Wd(a, e, o, l, s, b, u))
                ? (m ||
                    (typeof i.UNSAFE_componentWillMount != "function" &&
                      typeof i.componentWillMount != "function") ||
                    (typeof i.componentWillMount == "function" &&
                      i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" &&
                      i.UNSAFE_componentWillMount()),
                  typeof i.componentDidMount == "function" &&
                    (a.flags |= 4194308))
                : (typeof i.componentDidMount == "function" &&
                    (a.flags |= 4194308),
                  (a.memoizedProps = l),
                  (a.memoizedState = b)),
              (i.props = l),
              (i.state = b),
              (i.context = u),
              (l = o))
            : (typeof i.componentDidMount == "function" && (a.flags |= 4194308),
              (l = !1)));
      } else {
        ((i = a.stateNode),
          Ic(t, a),
          (u = a.memoizedProps),
          (m = Ce(e, u)),
          (i.props = m),
          (g = a.pendingProps),
          (s = i.context),
          (b = e.contextType),
          (o = ll),
          typeof b == "object" && b !== null && (o = St(b)),
          (c = e.getDerivedStateFromProps),
          (b =
            typeof c == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function") ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((u !== g || s !== o) && Fd(a, i, l, o)),
          (Qa = !1),
          (s = a.memoizedState),
          (i.state = s),
          fn(a, l, i, n),
          on());
        var h = a.memoizedState;
        u !== g ||
        s !== h ||
        Qa ||
        (t !== null && t.dependencies !== null && qi(t.dependencies))
          ? (typeof c == "function" && (rc(a, e, c, l), (h = a.memoizedState)),
            (m =
              Qa ||
              Wd(a, e, m, l, s, h, o) ||
              (t !== null && t.dependencies !== null && qi(t.dependencies)))
              ? (b ||
                  (typeof i.UNSAFE_componentWillUpdate != "function" &&
                    typeof i.componentWillUpdate != "function") ||
                  (typeof i.componentWillUpdate == "function" &&
                    i.componentWillUpdate(l, h, o),
                  typeof i.UNSAFE_componentWillUpdate == "function" &&
                    i.UNSAFE_componentWillUpdate(l, h, o)),
                typeof i.componentDidUpdate == "function" && (a.flags |= 4),
                typeof i.getSnapshotBeforeUpdate == "function" &&
                  (a.flags |= 1024))
              : (typeof i.componentDidUpdate != "function" ||
                  (u === t.memoizedProps && s === t.memoizedState) ||
                  (a.flags |= 4),
                typeof i.getSnapshotBeforeUpdate != "function" ||
                  (u === t.memoizedProps && s === t.memoizedState) ||
                  (a.flags |= 1024),
                (a.memoizedProps = l),
                (a.memoizedState = h)),
            (i.props = l),
            (i.state = h),
            (i.context = o),
            (l = m))
          : (typeof i.componentDidUpdate != "function" ||
              (u === t.memoizedProps && s === t.memoizedState) ||
              (a.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (u === t.memoizedProps && s === t.memoizedState) ||
              (a.flags |= 1024),
            (l = !1));
      }
      return (
        (i = l),
        Mi(t, a),
        (l = (a.flags & 128) !== 0),
        i || l
          ? ((i = a.stateNode),
            (e =
              l && typeof e.getDerivedStateFromError != "function"
                ? null
                : i.render()),
            (a.flags |= 1),
            t !== null && l
              ? ((a.child = Te(a, t.child, null, n)),
                (a.child = Te(a, null, e, n)))
              : yt(t, a, e, n),
            (a.memoizedState = i.state),
            (t = a.child))
          : (t = Da(t, a, n)),
        t
      );
    }
    function lr(t, a, e, l) {
      return (Me(), (a.flags |= 256), yt(t, a, e, l), a.child);
    }
    var sc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function bc(t) {
      return { baseLanes: t, cachePool: Es() };
    }
    function pc(t, a, e) {
      return ((t = t !== null ? t.childLanes & ~e : 0), a && (t |= Vt), t);
    }
    function x0(t, a, e) {
      var l = a.pendingProps,
        n = !1,
        i = (a.flags & 128) !== 0,
        u;
      if (
        ((u = i) ||
          (u =
            t !== null && t.memoizedState === null
              ? !1
              : (it.current & 2) !== 0),
        u && ((n = !0), (a.flags &= -129)),
        (u = (a.flags & 32) !== 0),
        (a.flags &= -33),
        t === null)
      ) {
        if (j) {
          if (
            (n ? Za(a) : Ja(a),
            (t = I)
              ? ((t = db(t, $t)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((a.memoizedState = {
                    dehydrated: t,
                    treeContext: oe !== null ? { id: fa, overflow: da } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = Ss(t)),
                  (e.return = a),
                  (a.child = e),
                  (zt = a),
                  (I = null)))
              : (t = null),
            t === null)
          )
            throw fe(a);
          return (yo(t) ? (a.lanes = 32) : (a.lanes = 536870912), null);
        }
        var c = l.children;
        return (
          (l = l.fallback),
          n
            ? (Ja(a),
              (n = a.mode),
              (c = Ki({ mode: "hidden", children: c }, n)),
              (l = ze(l, n, e, null)),
              (c.return = a),
              (l.return = a),
              (c.sibling = l),
              (a.child = c),
              (l = a.child),
              (l.memoizedState = bc(e)),
              (l.childLanes = pc(t, u, e)),
              (a.memoizedState = sc),
              tn(null, l))
            : (Za(a), uo(a, c))
        );
      }
      var o = t.memoizedState;
      if (o !== null && ((c = o.dehydrated), c !== null)) {
        if (i)
          a.flags & 256
            ? (Za(a), (a.flags &= -257), (a = mc(t, a, e)))
            : a.memoizedState !== null
              ? (Ja(a), (a.child = t.child), (a.flags |= 128), (a = null))
              : (Ja(a),
                (c = l.fallback),
                (n = a.mode),
                (l = Ki({ mode: "visible", children: l.children }, n)),
                (c = ze(c, n, e, null)),
                (c.flags |= 2),
                (l.return = a),
                (c.return = a),
                (l.sibling = c),
                (a.child = l),
                Te(a, t.child, null, e),
                (l = a.child),
                (l.memoizedState = bc(e)),
                (l.childLanes = pc(t, u, e)),
                (a.memoizedState = sc),
                (a = tn(null, l)));
        else if ((Za(a), yo(c))) {
          if (((u = c.nextSibling && c.nextSibling.dataset), u)) var b = u.dgst;
          ((u = b),
            (l = Error(x(419))),
            (l.stack = ""),
            (l.digest = u),
            vn({ value: l, source: null, stack: null }),
            (a = mc(t, a, e)));
        } else if (
          (rt || El(t, a, e, !1), (u = (e & t.childLanes) !== 0), rt || u)
        ) {
          if (
            ((u = J),
            u !== null && ((l = Fr(u, e)), l !== 0 && l !== o.retryLane))
          )
            throw ((o.retryLane = l), De(t, l), Bt(u, t, l), uf);
          (xo(c) || Pi(), (a = mc(t, a, e)));
        } else
          xo(c)
            ? ((a.flags |= 192), (a.child = t.child), (a = null))
            : ((t = o.treeContext),
              (I = aa(c.nextSibling)),
              (zt = a),
              (j = !0),
              (te = null),
              ($t = !1),
              t !== null && Ns(a, t),
              (a = uo(a, l.children)),
              (a.flags |= 4096));
        return a;
      }
      return n
        ? (Ja(a),
          (c = l.fallback),
          (n = a.mode),
          (o = t.child),
          (b = o.sibling),
          (l = Ta(o, { mode: "hidden", children: l.children })),
          (l.subtreeFlags = o.subtreeFlags & 65011712),
          b !== null
            ? (c = Ta(b, c))
            : ((c = ze(c, n, e, null)), (c.flags |= 2)),
          (c.return = a),
          (l.return = a),
          (l.sibling = c),
          (a.child = l),
          tn(null, l),
          (l = a.child),
          (c = t.child.memoizedState),
          c === null
            ? (c = bc(e))
            : ((n = c.cachePool),
              n !== null
                ? ((o = dt._currentValue),
                  (n = n.parent !== o ? { parent: o, pool: o } : n))
                : (n = Es()),
              (c = { baseLanes: c.baseLanes | e, cachePool: n })),
          (l.memoizedState = c),
          (l.childLanes = pc(t, u, e)),
          (a.memoizedState = sc),
          tn(t.child, l))
        : (Za(a),
          (e = t.child),
          (t = e.sibling),
          (e = Ta(e, { mode: "visible", children: l.children })),
          (e.return = a),
          (e.sibling = null),
          t !== null &&
            ((u = a.deletions),
            u === null ? ((a.deletions = [t]), (a.flags |= 16)) : u.push(t)),
          (a.child = e),
          (a.memoizedState = null),
          e);
    }
    function uo(t, a) {
      return (
        (a = Ki({ mode: "visible", children: a }, t.mode)),
        (a.return = t),
        (t.child = a)
      );
    }
    function Ki(t, a) {
      return ((t = jt(22, t, null, a)), (t.lanes = 0), t);
    }
    function mc(t, a, e) {
      return (
        Te(a, t.child, null, e),
        (t = uo(a, a.pendingProps.children)),
        (t.flags |= 2),
        (a.memoizedState = null),
        t
      );
    }
    function nr(t, a, e) {
      t.lanes |= a;
      var l = t.alternate;
      (l !== null && (l.lanes |= a), Kc(t.return, a, e));
    }
    function hc(t, a, e, l, n, i) {
      var u = t.memoizedState;
      u === null
        ? (t.memoizedState = {
            isBackwards: a,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: e,
            tailMode: n,
            treeForkCount: i,
          })
        : ((u.isBackwards = a),
          (u.rendering = null),
          (u.renderingStartTime = 0),
          (u.last = l),
          (u.tail = e),
          (u.tailMode = n),
          (u.treeForkCount = i));
    }
    function y0(t, a, e) {
      var l = a.pendingProps,
        n = l.revealOrder,
        i = l.tail;
      l = l.children;
      var u = it.current,
        c = (u & 2) !== 0;
      if (
        (c ? ((u = (u & 1) | 2), (a.flags |= 128)) : (u &= 1),
        K(it, u),
        yt(t, a, l, e),
        (l = j ? yn : 0),
        !c && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = a.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && nr(t, e, a);
          else if (t.tag === 19) nr(t, e, a);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === a) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === a) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (n) {
        case "forwards":
          for (e = a.child, n = null; e !== null;)
            ((t = e.alternate),
              t !== null && Qi(t) === null && (n = e),
              (e = e.sibling));
          ((e = n),
            e === null
              ? ((n = a.child), (a.child = null))
              : ((n = e.sibling), (e.sibling = null)),
            hc(a, !1, n, e, i, l));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (e = null, n = a.child, a.child = null; n !== null;) {
            if (((t = n.alternate), t !== null && Qi(t) === null)) {
              a.child = n;
              break;
            }
            ((t = n.sibling), (n.sibling = e), (e = n), (n = t));
          }
          hc(a, !0, e, null, i, l);
          break;
        case "together":
          hc(a, !1, null, null, void 0, l);
          break;
        default:
          a.memoizedState = null;
      }
      return a.child;
    }
    function Da(t, a, e) {
      if (
        (t !== null && (a.dependencies = t.dependencies),
        (re |= a.lanes),
        (e & a.childLanes) === 0)
      )
        if (t !== null) {
          if ((El(t, a, e, !1), (e & a.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && a.child !== t.child) throw Error(x(153));
      if (a.child !== null) {
        for (
          t = a.child, e = Ta(t, t.pendingProps), a.child = e, e.return = a;
          t.sibling !== null;
        )
          ((t = t.sibling),
            (e = e.sibling = Ta(t, t.pendingProps)),
            (e.return = a));
        e.sibling = null;
      }
      return a.child;
    }
    function cf(t, a) {
      return (t.lanes & a) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && qi(t)));
    }
    function fm(t, a, e) {
      switch (a.tag) {
        case 3:
          (Bi(a, a.stateNode.containerInfo),
            La(a, dt, t.memoizedState.cache),
            Me());
          break;
        case 27:
        case 5:
          Dc(a);
          break;
        case 4:
          Bi(a, a.stateNode.containerInfo);
          break;
        case 10:
          La(a, a.type, a.memoizedProps.value);
          break;
        case 31:
          if (a.memoizedState !== null) return ((a.flags |= 128), $c(a), null);
          break;
        case 13:
          var l = a.memoizedState;
          if (l !== null)
            return l.dehydrated !== null
              ? (Za(a), (a.flags |= 128), null)
              : (e & a.child.childLanes) !== 0
                ? x0(t, a, e)
                : (Za(a), (t = Da(t, a, e)), t !== null ? t.sibling : null);
          Za(a);
          break;
        case 19:
          var n = (t.flags & 128) !== 0;
          if (
            ((l = (e & a.childLanes) !== 0),
            l || (El(t, a, e, !1), (l = (e & a.childLanes) !== 0)),
            n)
          ) {
            if (l) return y0(t, a, e);
            a.flags |= 128;
          }
          if (
            ((n = a.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            K(it, it.current),
            l)
          )
            break;
          return null;
        case 22:
          return ((a.lanes = 0), w0(t, a, e, a.pendingProps));
        case 24:
          La(a, dt, t.memoizedState.cache);
      }
      return Da(t, a, e);
    }
    function v0(t, a, e) {
      if (t !== null)
        if (t.memoizedProps !== a.pendingProps) rt = !0;
        else {
          if (!cf(t, e) && (a.flags & 128) === 0)
            return ((rt = !1), fm(t, a, e));
          rt = (t.flags & 131072) !== 0;
        }
      else ((rt = !1), j && (a.flags & 1048576) !== 0 && As(a, yn, a.index));
      switch (((a.lanes = 0), a.tag)) {
        case 16:
          t: {
            var l = a.pendingProps;
            if (((t = xe(a.elementType)), (a.type = t), typeof t == "function"))
              jo(t)
                ? ((l = Ce(t, l)), (a.tag = 1), (a = er(null, a, t, l, e)))
                : ((a.tag = 0), (a = io(null, a, t, l, e)));
            else {
              if (t != null) {
                var n = t.$$typeof;
                if (n === Ao) {
                  ((a.tag = 11), (a = Pd(null, a, t, l, e)));
                  break t;
                } else if (n === No) {
                  ((a.tag = 14), (a = _d(null, a, t, l, e)));
                  break t;
                }
              }
              throw ((a = Uc(t) || t), Error(x(306, a, "")));
            }
          }
          return a;
        case 0:
          return io(t, a, a.type, a.pendingProps, e);
        case 1:
          return ((l = a.type), (n = Ce(l, a.pendingProps)), er(t, a, l, n, e));
        case 3:
          t: {
            if ((Bi(a, a.stateNode.containerInfo), t === null))
              throw Error(x(387));
            l = a.pendingProps;
            var i = a.memoizedState;
            ((n = i.element), Ic(t, a), fn(a, l, null, e));
            var u = a.memoizedState;
            if (
              ((l = u.cache),
              La(a, dt, l),
              l !== i.cache && Wc(a, [dt], e, !0),
              on(),
              (l = u.element),
              i.isDehydrated)
            )
              if (
                ((i = { element: l, isDehydrated: !1, cache: u.cache }),
                (a.updateQueue.baseState = i),
                (a.memoizedState = i),
                a.flags & 256)
              ) {
                a = lr(t, a, l, e);
                break t;
              } else if (l !== n) {
                ((n = _t(Error(x(424)), a)), vn(n), (a = lr(t, a, l, e)));
                break t;
              } else {
                switch (((t = a.stateNode.containerInfo), t.nodeType)) {
                  case 9:
                    t = t.body;
                    break;
                  default:
                    t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
                }
                for (
                  I = aa(t.firstChild),
                    zt = a,
                    j = !0,
                    te = null,
                    $t = !0,
                    e = Cs(a, null, l, e),
                    a.child = e;
                  e;
                )
                  ((e.flags = (e.flags & -3) | 4096), (e = e.sibling));
              }
            else {
              if ((Me(), l === n)) {
                a = Da(t, a, e);
                break t;
              }
              yt(t, a, l, e);
            }
            a = a.child;
          }
          return a;
        case 26:
          return (
            Mi(t, a),
            t === null
              ? (e = Mr(a.type, null, a.pendingProps, null))
                ? (a.memoizedState = e)
                : j ||
                  ((e = a.type),
                  (t = a.pendingProps),
                  (l = au($a.current).createElement(e)),
                  (l[vt] = a),
                  (l[Dt] = t),
                  At(l, e, t),
                  wt(l),
                  (a.stateNode = l))
              : (a.memoizedState = Mr(
                  a.type,
                  t.memoizedProps,
                  a.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Dc(a),
            t === null &&
              j &&
              ((l = a.stateNode = rb(a.type, a.pendingProps, $a.current)),
              (zt = a),
              ($t = !0),
              (n = I),
              be(a.type) ? ((vo = n), (I = aa(l.firstChild))) : (I = n)),
            yt(t, a, a.pendingProps.children, e),
            Mi(t, a),
            t === null && (a.flags |= 4194304),
            a.child
          );
        case 5:
          return (
            t === null &&
              j &&
              ((n = l = I) &&
                ((l = Ym(l, a.type, a.pendingProps, $t)),
                l !== null
                  ? ((a.stateNode = l),
                    (zt = a),
                    (I = aa(l.firstChild)),
                    ($t = !1),
                    (n = !0))
                  : (n = !1)),
              n || fe(a)),
            Dc(a),
            (n = a.type),
            (i = a.pendingProps),
            (u = t !== null ? t.memoizedProps : null),
            (l = i.children),
            go(n, i) ? (l = null) : u !== null && go(n, u) && (a.flags |= 32),
            a.memoizedState !== null &&
              ((n = Ko(t, a, tm, null, null, e)), (En._currentValue = n)),
            Mi(t, a),
            yt(t, a, l, e),
            a.child
          );
        case 6:
          return (
            t === null &&
              j &&
              ((t = e = I) &&
                ((e = jm(e, a.pendingProps, $t)),
                e !== null
                  ? ((a.stateNode = e), (zt = a), (I = null), (t = !0))
                  : (t = !1)),
              t || fe(a)),
            null
          );
        case 13:
          return x0(t, a, e);
        case 4:
          return (
            Bi(a, a.stateNode.containerInfo),
            (l = a.pendingProps),
            t === null ? (a.child = Te(a, null, l, e)) : yt(t, a, l, e),
            a.child
          );
        case 11:
          return Pd(t, a, a.type, a.pendingProps, e);
        case 7:
          return (yt(t, a, a.pendingProps, e), a.child);
        case 8:
          return (yt(t, a, a.pendingProps.children, e), a.child);
        case 12:
          return (yt(t, a, a.pendingProps.children, e), a.child);
        case 10:
          return (
            (l = a.pendingProps),
            La(a, a.type, l.value),
            yt(t, a, l.children, e),
            a.child
          );
        case 9:
          return (
            (n = a.type._context),
            (l = a.pendingProps.children),
            Ee(a),
            (n = St(n)),
            (l = l(n)),
            (a.flags |= 1),
            yt(t, a, l, e),
            a.child
          );
        case 14:
          return _d(t, a, a.type, a.pendingProps, e);
        case 15:
          return g0(t, a, a.type, a.pendingProps, e);
        case 19:
          return y0(t, a, e);
        case 31:
          return om(t, a, e);
        case 22:
          return w0(t, a, e, a.pendingProps);
        case 24:
          return (
            Ee(a),
            (l = St(dt)),
            t === null
              ? ((n = ko()),
                n === null &&
                  ((n = J),
                  (i = Go()),
                  (n.pooledCache = i),
                  i.refCount++,
                  i !== null && (n.pooledCacheLanes |= e),
                  (n = i)),
                (a.memoizedState = { parent: l, cache: n }),
                Lo(a),
                La(a, dt, n))
              : ((t.lanes & e) !== 0 && (Ic(t, a), fn(a, null, null, e), on()),
                (n = t.memoizedState),
                (i = a.memoizedState),
                n.parent !== l
                  ? ((n = { parent: l, cache: l }),
                    (a.memoizedState = n),
                    a.lanes === 0 &&
                      (a.memoizedState = a.updateQueue.baseState = n),
                    La(a, dt, l))
                  : ((l = i.cache),
                    La(a, dt, l),
                    l !== n.cache && Wc(a, [dt], e, !0))),
            yt(t, a, a.pendingProps.children, e),
            a.child
          );
        case 29:
          throw a.pendingProps;
      }
      throw Error(x(156, a.tag));
    }
    function xa(t) {
      t.flags |= 4;
    }
    function gc(t, a, e, l, n) {
      if (((a = (t.mode & 32) !== 0) && (a = !1), a)) {
        if (((t.flags |= 16777216), (n & 335544128) === n))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Z0()) t.flags |= 8192;
          else throw ((Ae = Gi), Qo);
      } else t.flags &= -16777217;
    }
    function ir(t, a) {
      if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !pb(a)))
        if (Z0()) t.flags |= 8192;
        else throw ((Ae = Gi), Qo);
    }
    function di(t, a) {
      (a !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((a = t.tag !== 22 ? Jr() : 536870912), (t.lanes |= a), (yl |= a)));
    }
    function Kl(t, a) {
      if (!j)
        switch (t.tailMode) {
          case "hidden":
            a = t.tail;
            for (var e = null; a !== null;)
              (a.alternate !== null && (e = a), (a = a.sibling));
            e === null ? (t.tail = null) : (e.sibling = null);
            break;
          case "collapsed":
            e = t.tail;
            for (var l = null; e !== null;)
              (e.alternate !== null && (l = e), (e = e.sibling));
            l === null
              ? a || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (l.sibling = null);
        }
    }
    function F(t) {
      var a = t.alternate !== null && t.alternate.child === t.child,
        e = 0,
        l = 0;
      if (a)
        for (var n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (l |= n.subtreeFlags & 65011712),
            (l |= n.flags & 65011712),
            (n.return = t),
            (n = n.sibling));
      else
        for (n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (l |= n.subtreeFlags),
            (l |= n.flags),
            (n.return = t),
            (n = n.sibling));
      return ((t.subtreeFlags |= l), (t.childLanes = e), a);
    }
    function dm(t, a, e) {
      var l = a.pendingProps;
      switch ((qo(a), a.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (F(a), null);
        case 1:
          return (F(a), null);
        case 3:
          return (
            (e = a.stateNode),
            (l = null),
            t !== null && (l = t.memoizedState.cache),
            a.memoizedState.cache !== l && (a.flags |= 2048),
            Oa(dt),
            pl(),
            e.pendingContext &&
              ((e.context = e.pendingContext), (e.pendingContext = null)),
            (t === null || t.child === null) &&
              (Ze(a)
                ? xa(a)
                : t === null ||
                  (t.memoizedState.isDehydrated && (a.flags & 256) === 0) ||
                  ((a.flags |= 1024), oc())),
            F(a),
            null
          );
        case 26:
          var n = a.type,
            i = a.memoizedState;
          return (
            t === null
              ? (xa(a),
                i !== null ? (F(a), ir(a, i)) : (F(a), gc(a, n, null, l, e)))
              : i
                ? i !== t.memoizedState
                  ? (xa(a), F(a), ir(a, i))
                  : (F(a), (a.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== l && xa(a),
                  F(a),
                  gc(a, n, t, l, e)),
            null
          );
        case 27:
          if (
            (Di(a),
            (e = $a.current),
            (n = a.type),
            t !== null && a.stateNode != null)
          )
            t.memoizedProps !== l && xa(a);
          else {
            if (!l) {
              if (a.stateNode === null) throw Error(x(166));
              return (F(a), null);
            }
            ((t = sa.current),
              Ze(a) ? Dd(a, t) : ((t = rb(n, l, e)), (a.stateNode = t), xa(a)));
          }
          return (F(a), null);
        case 5:
          if ((Di(a), (n = a.type), t !== null && a.stateNode != null))
            t.memoizedProps !== l && xa(a);
          else {
            if (!l) {
              if (a.stateNode === null) throw Error(x(166));
              return (F(a), null);
            }
            if (((i = sa.current), Ze(a))) Dd(a, i);
            else {
              var u = au($a.current);
              switch (i) {
                case 1:
                  i = u.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  i = u.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                default:
                  switch (n) {
                    case "svg":
                      i = u.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      i = u.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        n,
                      );
                      break;
                    case "script":
                      ((i = u.createElement("div")),
                        (i.innerHTML = "<script><\/script>"),
                        (i = i.removeChild(i.firstChild)));
                      break;
                    case "select":
                      ((i =
                        typeof l.is == "string"
                          ? u.createElement("select", { is: l.is })
                          : u.createElement("select")),
                        l.multiple
                          ? (i.multiple = !0)
                          : l.size && (i.size = l.size));
                      break;
                    default:
                      i =
                        typeof l.is == "string"
                          ? u.createElement(n, { is: l.is })
                          : u.createElement(n);
                  }
              }
              ((i[vt] = a), (i[Dt] = l));
              t: for (u = a.child; u !== null;) {
                if (u.tag === 5 || u.tag === 6) i.appendChild(u.stateNode);
                else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                  ((u.child.return = u), (u = u.child));
                  continue;
                }
                if (u === a) break t;
                for (; u.sibling === null;) {
                  if (u.return === null || u.return === a) break t;
                  u = u.return;
                }
                ((u.sibling.return = u.return), (u = u.sibling));
              }
              a.stateNode = i;
              t: switch ((At(i, n, l), n)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break t;
                case "img":
                  l = !0;
                  break t;
                default:
                  l = !1;
              }
              l && xa(a);
            }
          }
          return (
            F(a),
            gc(
              a,
              a.type,
              t === null ? null : t.memoizedProps,
              a.pendingProps,
              e,
            ),
            null
          );
        case 6:
          if (t && a.stateNode != null) t.memoizedProps !== l && xa(a);
          else {
            if (typeof l != "string" && a.stateNode === null)
              throw Error(x(166));
            if (((t = $a.current), Ze(a))) {
              if (
                ((t = a.stateNode),
                (e = a.memoizedProps),
                (l = null),
                (n = zt),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    l = n.memoizedProps;
                }
              ((t[vt] = a),
                (t = !!(
                  t.nodeValue === e ||
                  (l !== null && l.suppressHydrationWarning === !0) ||
                  cb(t.nodeValue, e)
                )),
                t || fe(a, !0));
            } else
              ((t = au(t).createTextNode(l)), (t[vt] = a), (a.stateNode = t));
          }
          return (F(a), null);
        case 31:
          if (((e = a.memoizedState), t === null || t.memoizedState !== null)) {
            if (((l = Ze(a)), e !== null)) {
              if (t === null) {
                if (!l) throw Error(x(318));
                if (
                  ((t = a.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(x(557));
                t[vt] = a;
              } else
                (Me(),
                  (a.flags & 128) === 0 && (a.memoizedState = null),
                  (a.flags |= 4));
              (F(a), (t = !1));
            } else
              ((e = oc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = e),
                (t = !0));
            if (!t) return a.flags & 256 ? (Yt(a), a) : (Yt(a), null);
            if ((a.flags & 128) !== 0) throw Error(x(558));
          }
          return (F(a), null);
        case 13:
          if (
            ((l = a.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((n = Ze(a)), l !== null && l.dehydrated !== null)) {
              if (t === null) {
                if (!n) throw Error(x(318));
                if (
                  ((n = a.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(x(317));
                n[vt] = a;
              } else
                (Me(),
                  (a.flags & 128) === 0 && (a.memoizedState = null),
                  (a.flags |= 4));
              (F(a), (n = !1));
            } else
              ((n = oc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return a.flags & 256 ? (Yt(a), a) : (Yt(a), null);
          }
          return (
            Yt(a),
            (a.flags & 128) !== 0
              ? ((a.lanes = e), a)
              : ((e = l !== null),
                (t = t !== null && t.memoizedState !== null),
                e &&
                  ((l = a.child),
                  (n = null),
                  l.alternate !== null &&
                    l.alternate.memoizedState !== null &&
                    l.alternate.memoizedState.cachePool !== null &&
                    (n = l.alternate.memoizedState.cachePool.pool),
                  (i = null),
                  l.memoizedState !== null &&
                    l.memoizedState.cachePool !== null &&
                    (i = l.memoizedState.cachePool.pool),
                  i !== n && (l.flags |= 2048)),
                e !== t && e && (a.child.flags |= 8192),
                di(a, a.updateQueue),
                F(a),
                null)
          );
        case 4:
          return (
            pl(),
            t === null && pf(a.stateNode.containerInfo),
            F(a),
            null
          );
        case 10:
          return (Oa(a.type), F(a), null);
        case 19:
          if ((xt(it), (l = a.memoizedState), l === null)) return (F(a), null);
          if (((n = (a.flags & 128) !== 0), (i = l.rendering), i === null))
            if (n) Kl(l, !1);
            else {
              if (nt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = a.child; t !== null;) {
                  if (((i = Qi(t)), i !== null)) {
                    for (
                      a.flags |= 128,
                        Kl(l, !1),
                        t = i.updateQueue,
                        a.updateQueue = t,
                        di(a, t),
                        a.subtreeFlags = 0,
                        t = e,
                        e = a.child;
                      e !== null;
                    )
                      (zs(e, t), (e = e.sibling));
                    return (
                      K(it, (it.current & 1) | 2),
                      j && Sa(a, l.treeForkCount),
                      a.child
                    );
                  }
                  t = t.sibling;
                }
              l.tail !== null &&
                qt() > Fi &&
                ((a.flags |= 128), (n = !0), Kl(l, !1), (a.lanes = 4194304));
            }
          else {
            if (!n)
              if (((t = Qi(i)), t !== null)) {
                if (
                  ((a.flags |= 128),
                  (n = !0),
                  (t = t.updateQueue),
                  (a.updateQueue = t),
                  di(a, t),
                  Kl(l, !0),
                  l.tail === null &&
                    l.tailMode === "hidden" &&
                    !i.alternate &&
                    !j)
                )
                  return (F(a), null);
              } else
                2 * qt() - l.renderingStartTime > Fi &&
                  e !== 536870912 &&
                  ((a.flags |= 128), (n = !0), Kl(l, !1), (a.lanes = 4194304));
            l.isBackwards
              ? ((i.sibling = a.child), (a.child = i))
              : ((t = l.last),
                t !== null ? (t.sibling = i) : (a.child = i),
                (l.last = i));
          }
          return l.tail !== null
            ? ((t = l.tail),
              (l.rendering = t),
              (l.tail = t.sibling),
              (l.renderingStartTime = qt()),
              (t.sibling = null),
              (e = it.current),
              K(it, n ? (e & 1) | 2 : e & 1),
              j && Sa(a, l.treeForkCount),
              t)
            : (F(a), null);
        case 22:
        case 23:
          return (
            Yt(a),
            Zo(),
            (l = a.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== l && (a.flags |= 8192)
              : l && (a.flags |= 8192),
            l
              ? (e & 536870912) !== 0 &&
                (a.flags & 128) === 0 &&
                (F(a), a.subtreeFlags & 6 && (a.flags |= 8192))
              : F(a),
            (e = a.updateQueue),
            e !== null && di(a, e.retryQueue),
            (e = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (e = t.memoizedState.cachePool.pool),
            (l = null),
            a.memoizedState !== null &&
              a.memoizedState.cachePool !== null &&
              (l = a.memoizedState.cachePool.pool),
            l !== e && (a.flags |= 2048),
            t !== null && xt(Se),
            null
          );
        case 24:
          return (
            (e = null),
            t !== null && (e = t.memoizedState.cache),
            a.memoizedState.cache !== e && (a.flags |= 2048),
            Oa(dt),
            F(a),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(x(156, a.tag));
    }
    function rm(t, a) {
      switch ((qo(a), a.tag)) {
        case 1:
          return (
            (t = a.flags),
            t & 65536 ? ((a.flags = (t & -65537) | 128), a) : null
          );
        case 3:
          return (
            Oa(dt),
            pl(),
            (t = a.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((a.flags = (t & -65537) | 128), a)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Di(a), null);
        case 31:
          if (a.memoizedState !== null) {
            if ((Yt(a), a.alternate === null)) throw Error(x(340));
            Me();
          }
          return (
            (t = a.flags),
            t & 65536 ? ((a.flags = (t & -65537) | 128), a) : null
          );
        case 13:
          if (
            (Yt(a), (t = a.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (a.alternate === null) throw Error(x(340));
            Me();
          }
          return (
            (t = a.flags),
            t & 65536 ? ((a.flags = (t & -65537) | 128), a) : null
          );
        case 19:
          return (xt(it), null);
        case 4:
          return (pl(), null);
        case 10:
          return (Oa(a.type), null);
        case 22:
        case 23:
          return (
            Yt(a),
            Zo(),
            t !== null && xt(Se),
            (t = a.flags),
            t & 65536 ? ((a.flags = (t & -65537) | 128), a) : null
          );
        case 24:
          return (Oa(dt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function z0(t, a) {
      switch ((qo(a), a.tag)) {
        case 3:
          (Oa(dt), pl());
          break;
        case 26:
        case 27:
        case 5:
          Di(a);
          break;
        case 4:
          pl();
          break;
        case 31:
          a.memoizedState !== null && Yt(a);
          break;
        case 13:
          Yt(a);
          break;
        case 19:
          xt(it);
          break;
        case 10:
          Oa(a.type);
          break;
        case 22:
        case 23:
          (Yt(a), Zo(), t !== null && xt(Se));
          break;
        case 24:
          Oa(dt);
      }
    }
    function jn(t, a) {
      try {
        var e = a.updateQueue,
          l = e !== null ? e.lastEffect : null;
        if (l !== null) {
          var n = l.next;
          e = n;
          do {
            if ((e.tag & t) === t) {
              l = void 0;
              var i = e.create,
                u = e.inst;
              ((l = i()), (u.destroy = l));
            }
            e = e.next;
          } while (e !== n);
        }
      } catch (c) {
        k(a, a.return, c);
      }
    }
    function de(t, a, e) {
      try {
        var l = a.updateQueue,
          n = l !== null ? l.lastEffect : null;
        if (n !== null) {
          var i = n.next;
          l = i;
          do {
            if ((l.tag & t) === t) {
              var u = l.inst,
                c = u.destroy;
              if (c !== void 0) {
                ((u.destroy = void 0), (n = a));
                var o = e,
                  b = c;
                try {
                  b();
                } catch (m) {
                  k(n, o, m);
                }
              }
            }
            l = l.next;
          } while (l !== i);
        }
      } catch (m) {
        k(a, a.return, m);
      }
    }
    function S0(t) {
      var a = t.updateQueue;
      if (a !== null) {
        var e = t.stateNode;
        try {
          Us(a, e);
        } catch (l) {
          k(t, t.return, l);
        }
      }
    }
    function A0(t, a, e) {
      ((e.props = Ce(t.type, t.memoizedProps)), (e.state = t.memoizedState));
      try {
        e.componentWillUnmount();
      } catch (l) {
        k(t, a, l);
      }
    }
    function rn(t, a) {
      try {
        var e = t.ref;
        if (e !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var l = t.stateNode;
              break;
            case 30:
              l = t.stateNode;
              break;
            default:
              l = t.stateNode;
          }
          typeof e == "function" ? (t.refCleanup = e(l)) : (e.current = l);
        }
      } catch (n) {
        k(t, a, n);
      }
    }
    function ra(t, a) {
      var e = t.ref,
        l = t.refCleanup;
      if (e !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (n) {
            k(t, a, n);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof e == "function")
          try {
            e(null);
          } catch (n) {
            k(t, a, n);
          }
        else e.current = null;
    }
    function N0(t) {
      var a = t.type,
        e = t.memoizedProps,
        l = t.stateNode;
      try {
        t: switch (a) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            e.autoFocus && l.focus();
            break t;
          case "img":
            e.src ? (l.src = e.src) : e.srcSet && (l.srcset = e.srcSet);
        }
      } catch (n) {
        k(t, t.return, n);
      }
    }
    function wc(t, a, e) {
      try {
        var l = t.stateNode;
        (Hm(l, t.type, e, a), (l[Dt] = a));
      } catch (n) {
        k(t, t.return, n);
      }
    }
    function M0(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && be(t.type)) ||
        t.tag === 4
      );
    }
    function xc(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || M0(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
        ) {
          if (
            (t.tag === 27 && be(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function co(t, a, e) {
      var l = t.tag;
      if (l === 5 || l === 6)
        ((t = t.stateNode),
          a
            ? (e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e
              ).insertBefore(t, a)
            : ((a =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e),
              a.appendChild(t),
              (e = e._reactRootContainer),
              e != null || a.onclick !== null || (a.onclick = Ma)));
      else if (
        l !== 4 &&
        (l === 27 && be(t.type) && ((e = t.stateNode), (a = null)),
        (t = t.child),
        t !== null)
      )
        for (co(t, a, e), t = t.sibling; t !== null;)
          (co(t, a, e), (t = t.sibling));
    }
    function Wi(t, a, e) {
      var l = t.tag;
      if (l === 5 || l === 6)
        ((t = t.stateNode), a ? e.insertBefore(t, a) : e.appendChild(t));
      else if (
        l !== 4 &&
        (l === 27 && be(t.type) && (e = t.stateNode), (t = t.child), t !== null)
      )
        for (Wi(t, a, e), t = t.sibling; t !== null;)
          (Wi(t, a, e), (t = t.sibling));
    }
    function E0(t) {
      var a = t.stateNode,
        e = t.memoizedProps;
      try {
        for (var l = t.type, n = a.attributes; n.length;)
          a.removeAttributeNode(n[0]);
        (At(a, l, e), (a[vt] = t), (a[Dt] = e));
      } catch (i) {
        k(t, t.return, i);
      }
    }
    var Aa = !1,
      ft = !1,
      yc = !1,
      ur = typeof WeakSet == "function" ? WeakSet : Set,
      gt = null;
    function sm(t, a) {
      if (((t = t.containerInfo), (mo = iu), (t = ps(t)), Ro(t))) {
        if ("selectionStart" in t)
          var e = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            e = ((e = t.ownerDocument) && e.defaultView) || window;
            var l = e.getSelection && e.getSelection();
            if (l && l.rangeCount !== 0) {
              e = l.anchorNode;
              var n = l.anchorOffset,
                i = l.focusNode;
              l = l.focusOffset;
              try {
                (e.nodeType, i.nodeType);
              } catch {
                e = null;
                break t;
              }
              var u = 0,
                c = -1,
                o = -1,
                b = 0,
                m = 0,
                g = t,
                s = null;
              a: for (;;) {
                for (
                  var h;
                  g !== e || (n !== 0 && g.nodeType !== 3) || (c = u + n),
                    g !== i || (l !== 0 && g.nodeType !== 3) || (o = u + l),
                    g.nodeType === 3 && (u += g.nodeValue.length),
                    (h = g.firstChild) !== null;
                )
                  ((s = g), (g = h));
                for (;;) {
                  if (g === t) break a;
                  if (
                    (s === e && ++b === n && (c = u),
                    s === i && ++m === l && (o = u),
                    (h = g.nextSibling) !== null)
                  )
                    break;
                  ((g = s), (s = g.parentNode));
                }
                g = h;
              }
              e = c === -1 || o === -1 ? null : { start: c, end: o };
            } else e = null;
          }
        e = e || { start: 0, end: 0 };
      } else e = null;
      for (
        ho = { focusedElem: t, selectionRange: e }, iu = !1, gt = a;
        gt !== null;
      )
        if (
          ((a = gt), (t = a.child), (a.subtreeFlags & 1028) !== 0 && t !== null)
        )
          ((t.return = a), (gt = t));
        else
          for (; gt !== null;) {
            switch (((a = gt), (i = a.alternate), (t = a.flags), a.tag)) {
              case 0:
                if (
                  (t & 4) !== 0 &&
                  ((t = a.updateQueue),
                  (t = t !== null ? t.events : null),
                  t !== null)
                )
                  for (e = 0; e < t.length; e++)
                    ((n = t[e]), (n.ref.impl = n.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((t & 1024) !== 0 && i !== null) {
                  ((t = void 0),
                    (e = a),
                    (n = i.memoizedProps),
                    (i = i.memoizedState),
                    (l = e.stateNode));
                  try {
                    var v = Ce(e.type, n);
                    ((t = l.getSnapshotBeforeUpdate(v, i)),
                      (l.__reactInternalSnapshotBeforeUpdate = t));
                  } catch (A) {
                    k(e, e.return, A);
                  }
                }
                break;
              case 3:
                if ((t & 1024) !== 0) {
                  if (
                    ((t = a.stateNode.containerInfo), (e = t.nodeType), e === 9)
                  )
                    wo(t);
                  else if (e === 1)
                    switch (t.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        wo(t);
                        break;
                      default:
                        t.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((t & 1024) !== 0) throw Error(x(163));
            }
            if (((t = a.sibling), t !== null)) {
              ((t.return = a.return), (gt = t));
              break;
            }
            gt = a.return;
          }
    }
    function T0(t, a, e) {
      var l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (va(t, e), l & 4 && jn(5, e));
          break;
        case 1:
          if ((va(t, e), l & 4))
            if (((t = e.stateNode), a === null))
              try {
                t.componentDidMount();
              } catch (u) {
                k(e, e.return, u);
              }
            else {
              var n = Ce(e.type, a.memoizedProps);
              a = a.memoizedState;
              try {
                t.componentDidUpdate(
                  n,
                  a,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (u) {
                k(e, e.return, u);
              }
            }
          (l & 64 && S0(e), l & 512 && rn(e, e.return));
          break;
        case 3:
          if ((va(t, e), l & 64 && ((t = e.updateQueue), t !== null))) {
            if (((a = null), e.child !== null))
              switch (e.child.tag) {
                case 27:
                case 5:
                  a = e.child.stateNode;
                  break;
                case 1:
                  a = e.child.stateNode;
              }
            try {
              Us(t, a);
            } catch (u) {
              k(e, e.return, u);
            }
          }
          break;
        case 27:
          a === null && l & 4 && E0(e);
        case 26:
        case 5:
          (va(t, e), a === null && l & 4 && N0(e), l & 512 && rn(e, e.return));
          break;
        case 12:
          va(t, e);
          break;
        case 31:
          (va(t, e), l & 4 && H0(t, e));
          break;
        case 13:
          (va(t, e),
            l & 4 && U0(t, e),
            l & 64 &&
              ((t = e.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((e = vm.bind(null, e)), Vm(t, e)))));
          break;
        case 22:
          if (((l = e.memoizedState !== null || Aa), !l)) {
            ((a = (a !== null && a.memoizedState !== null) || ft), (n = Aa));
            var i = ft;
            ((Aa = l),
              (ft = a) && !i
                ? za(t, e, (e.subtreeFlags & 8772) !== 0)
                : va(t, e),
              (Aa = n),
              (ft = i));
          }
          break;
        case 30:
          break;
        default:
          va(t, e);
      }
    }
    function O0(t) {
      var a = t.alternate;
      (a !== null && ((t.alternate = null), O0(a)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((a = t.stateNode), a !== null && Oo(a)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var at = null,
      Ht = !1;
    function ya(t, a, e) {
      for (e = e.child; e !== null;) (C0(t, a, e), (e = e.sibling));
    }
    function C0(t, a, e) {
      if (Gt && typeof Gt.onCommitFiberUnmount == "function")
        try {
          Gt.onCommitFiberUnmount(Hn, e);
        } catch {}
      switch (e.tag) {
        case 26:
          (ft || ra(e, a),
            ya(t, a, e),
            e.memoizedState
              ? e.memoizedState.count--
              : e.stateNode &&
                ((e = e.stateNode), e.parentNode.removeChild(e)));
          break;
        case 27:
          ft || ra(e, a);
          var l = at,
            n = Ht;
          (be(e.type) && ((at = e.stateNode), (Ht = !1)),
            ya(t, a, e),
            mn(e.stateNode),
            (at = l),
            (Ht = n));
          break;
        case 5:
          ft || ra(e, a);
        case 6:
          if (
            ((l = at),
            (n = Ht),
            (at = null),
            ya(t, a, e),
            (at = l),
            (Ht = n),
            at !== null)
          )
            if (Ht)
              try {
                (at.nodeType === 9
                  ? at.body
                  : at.nodeName === "HTML"
                    ? at.ownerDocument.body
                    : at
                ).removeChild(e.stateNode);
              } catch (i) {
                k(e, a, i);
              }
            else
              try {
                at.removeChild(e.stateNode);
              } catch (i) {
                k(e, a, i);
              }
          break;
        case 18:
          at !== null &&
            (Ht
              ? ((t = at),
                vr(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  e.stateNode,
                ),
                Al(t))
              : vr(at, e.stateNode));
          break;
        case 4:
          ((l = at),
            (n = Ht),
            (at = e.stateNode.containerInfo),
            (Ht = !0),
            ya(t, a, e),
            (at = l),
            (Ht = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (de(2, e, a), ft || de(4, e, a), ya(t, a, e));
          break;
        case 1:
          (ft ||
            (ra(e, a),
            (l = e.stateNode),
            typeof l.componentWillUnmount == "function" && A0(e, a, l)),
            ya(t, a, e));
          break;
        case 21:
          ya(t, a, e);
          break;
        case 22:
          ((ft = (l = ft) || e.memoizedState !== null), ya(t, a, e), (ft = l));
          break;
        default:
          ya(t, a, e);
      }
    }
    function H0(t, a) {
      if (
        a.memoizedState === null &&
        ((t = a.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          Al(t);
        } catch (e) {
          k(a, a.return, e);
        }
      }
    }
    function U0(t, a) {
      if (
        a.memoizedState === null &&
        ((t = a.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          Al(t);
        } catch (e) {
          k(a, a.return, e);
        }
    }
    function bm(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var a = t.stateNode;
          return (a === null && (a = t.stateNode = new ur()), a);
        case 22:
          return (
            (t = t.stateNode),
            (a = t._retryCache),
            a === null && (a = t._retryCache = new ur()),
            a
          );
        default:
          throw Error(x(435, t.tag));
      }
    }
    function ri(t, a) {
      var e = bm(t);
      a.forEach(function (l) {
        if (!e.has(l)) {
          e.add(l);
          var n = zm.bind(null, t, l);
          l.then(n, n);
        }
      });
    }
    function Ot(t, a) {
      var e = a.deletions;
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l],
            i = t,
            u = a,
            c = u;
          t: for (; c !== null;) {
            switch (c.tag) {
              case 27:
                if (be(c.type)) {
                  ((at = c.stateNode), (Ht = !1));
                  break t;
                }
                break;
              case 5:
                ((at = c.stateNode), (Ht = !1));
                break t;
              case 3:
              case 4:
                ((at = c.stateNode.containerInfo), (Ht = !0));
                break t;
            }
            c = c.return;
          }
          if (at === null) throw Error(x(160));
          (C0(i, u, n),
            (at = null),
            (Ht = !1),
            (i = n.alternate),
            i !== null && (i.return = null),
            (n.return = null));
        }
      if (a.subtreeFlags & 13886)
        for (a = a.child; a !== null;) (B0(a, t), (a = a.sibling));
    }
    var na = null;
    function B0(t, a) {
      var e = t.alternate,
        l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Ot(a, t),
            Ct(t),
            l & 4 && (de(3, t, t.return), jn(3, t), de(5, t, t.return)));
          break;
        case 1:
          (Ot(a, t),
            Ct(t),
            l & 512 && (ft || e === null || ra(e, e.return)),
            l & 64 &&
              Aa &&
              ((t = t.updateQueue),
              t !== null &&
                ((l = t.callbacks),
                l !== null &&
                  ((e = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = e === null ? l : e.concat(l))))));
          break;
        case 26:
          var n = na;
          if (
            (Ot(a, t),
            Ct(t),
            l & 512 && (ft || e === null || ra(e, e.return)),
            l & 4)
          ) {
            var i = e !== null ? e.memoizedState : null;
            if (((l = t.memoizedState), e === null))
              if (l === null)
                if (t.stateNode === null) {
                  t: {
                    ((l = t.type),
                      (e = t.memoizedProps),
                      (n = n.ownerDocument || n));
                    a: switch (l) {
                      case "title":
                        ((i = n.getElementsByTagName("title")[0]),
                          (!i ||
                            i[Dn] ||
                            i[vt] ||
                            i.namespaceURI === "http://www.w3.org/2000/svg" ||
                            i.hasAttribute("itemprop")) &&
                            ((i = n.createElement(l)),
                            n.head.insertBefore(
                              i,
                              n.querySelector("head > title"),
                            )),
                          At(i, l, e),
                          (i[vt] = t),
                          wt(i),
                          (l = i));
                        break t;
                      case "link":
                        var u = Tr("link", "href", n).get(l + (e.href || ""));
                        if (u) {
                          for (var c = 0; c < u.length; c++)
                            if (
                              ((i = u[c]),
                              i.getAttribute("href") ===
                                (e.href == null || e.href === ""
                                  ? null
                                  : e.href) &&
                                i.getAttribute("rel") ===
                                  (e.rel == null ? null : e.rel) &&
                                i.getAttribute("title") ===
                                  (e.title == null ? null : e.title) &&
                                i.getAttribute("crossorigin") ===
                                  (e.crossOrigin == null
                                    ? null
                                    : e.crossOrigin))
                            ) {
                              u.splice(c, 1);
                              break a;
                            }
                        }
                        ((i = n.createElement(l)),
                          At(i, l, e),
                          n.head.appendChild(i));
                        break;
                      case "meta":
                        if (
                          (u = Tr("meta", "content", n).get(
                            l + (e.content || ""),
                          ))
                        ) {
                          for (c = 0; c < u.length; c++)
                            if (
                              ((i = u[c]),
                              i.getAttribute("content") ===
                                (e.content == null ? null : "" + e.content) &&
                                i.getAttribute("name") ===
                                  (e.name == null ? null : e.name) &&
                                i.getAttribute("property") ===
                                  (e.property == null ? null : e.property) &&
                                i.getAttribute("http-equiv") ===
                                  (e.httpEquiv == null ? null : e.httpEquiv) &&
                                i.getAttribute("charset") ===
                                  (e.charSet == null ? null : e.charSet))
                            ) {
                              u.splice(c, 1);
                              break a;
                            }
                        }
                        ((i = n.createElement(l)),
                          At(i, l, e),
                          n.head.appendChild(i));
                        break;
                      default:
                        throw Error(x(468, l));
                    }
                    ((i[vt] = t), wt(i), (l = i));
                  }
                  t.stateNode = l;
                } else Or(n, t.type, t.stateNode);
              else t.stateNode = Er(n, l, t.memoizedProps);
            else
              i !== l
                ? (i === null
                    ? e.stateNode !== null &&
                      ((e = e.stateNode), e.parentNode.removeChild(e))
                    : i.count--,
                  l === null
                    ? Or(n, t.type, t.stateNode)
                    : Er(n, l, t.memoizedProps))
                : l === null &&
                  t.stateNode !== null &&
                  wc(t, t.memoizedProps, e.memoizedProps);
          }
          break;
        case 27:
          (Ot(a, t),
            Ct(t),
            l & 512 && (ft || e === null || ra(e, e.return)),
            e !== null && l & 4 && wc(t, t.memoizedProps, e.memoizedProps));
          break;
        case 5:
          if (
            (Ot(a, t),
            Ct(t),
            l & 512 && (ft || e === null || ra(e, e.return)),
            t.flags & 32)
          ) {
            n = t.stateNode;
            try {
              hl(n, "");
            } catch (v) {
              k(t, t.return, v);
            }
          }
          (l & 4 &&
            t.stateNode != null &&
            ((n = t.memoizedProps), wc(t, n, e !== null ? e.memoizedProps : n)),
            l & 1024 && (yc = !0));
          break;
        case 6:
          if ((Ot(a, t), Ct(t), l & 4)) {
            if (t.stateNode === null) throw Error(x(162));
            ((l = t.memoizedProps), (e = t.stateNode));
            try {
              e.nodeValue = l;
            } catch (v) {
              k(t, t.return, v);
            }
          }
          break;
        case 3:
          if (
            ((Oi = null),
            (n = na),
            (na = eu(a.containerInfo)),
            Ot(a, t),
            (na = n),
            Ct(t),
            l & 4 && e !== null && e.memoizedState.isDehydrated)
          )
            try {
              Al(a.containerInfo);
            } catch (v) {
              k(t, t.return, v);
            }
          yc && ((yc = !1), D0(t));
          break;
        case 4:
          ((l = na),
            (na = eu(t.stateNode.containerInfo)),
            Ot(a, t),
            Ct(t),
            (na = l));
          break;
        case 12:
          (Ot(a, t), Ct(t));
          break;
        case 31:
          (Ot(a, t),
            Ct(t),
            l & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), ri(t, l))));
          break;
        case 13:
          (Ot(a, t),
            Ct(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (e !== null && e.memoizedState !== null) &&
              (wu = qt()),
            l & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), ri(t, l))));
          break;
        case 22:
          n = t.memoizedState !== null;
          var o = e !== null && e.memoizedState !== null,
            b = Aa,
            m = ft;
          if (
            ((Aa = b || n),
            (ft = m || o),
            Ot(a, t),
            (ft = m),
            (Aa = b),
            Ct(t),
            l & 8192)
          )
            t: for (
              a = t.stateNode,
                a._visibility = n ? a._visibility & -2 : a._visibility | 1,
                n && (e === null || o || Aa || ft || ye(t)),
                e = null,
                a = t;
              ;
            ) {
              if (a.tag === 5 || a.tag === 26) {
                if (e === null) {
                  o = e = a;
                  try {
                    if (((i = o.stateNode), n))
                      ((u = i.style),
                        typeof u.setProperty == "function"
                          ? u.setProperty("display", "none", "important")
                          : (u.display = "none"));
                    else {
                      c = o.stateNode;
                      var g = o.memoizedProps.style,
                        s =
                          g != null && g.hasOwnProperty("display")
                            ? g.display
                            : null;
                      c.style.display =
                        s == null || typeof s == "boolean"
                          ? ""
                          : ("" + s).trim();
                    }
                  } catch (v) {
                    k(o, o.return, v);
                  }
                }
              } else if (a.tag === 6) {
                if (e === null) {
                  o = a;
                  try {
                    o.stateNode.nodeValue = n ? "" : o.memoizedProps;
                  } catch (v) {
                    k(o, o.return, v);
                  }
                }
              } else if (a.tag === 18) {
                if (e === null) {
                  o = a;
                  try {
                    var h = o.stateNode;
                    n ? zr(h, !0) : zr(o.stateNode, !1);
                  } catch (v) {
                    k(o, o.return, v);
                  }
                }
              } else if (
                ((a.tag !== 22 && a.tag !== 23) ||
                  a.memoizedState === null ||
                  a === t) &&
                a.child !== null
              ) {
                ((a.child.return = a), (a = a.child));
                continue;
              }
              if (a === t) break t;
              for (; a.sibling === null;) {
                if (a.return === null || a.return === t) break t;
                (e === a && (e = null), (a = a.return));
              }
              (e === a && (e = null),
                (a.sibling.return = a.return),
                (a = a.sibling));
            }
          l & 4 &&
            ((l = t.updateQueue),
            l !== null &&
              ((e = l.retryQueue),
              e !== null && ((l.retryQueue = null), ri(t, e))));
          break;
        case 19:
          (Ot(a, t),
            Ct(t),
            l & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), ri(t, l))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (Ot(a, t), Ct(t));
      }
    }
    function Ct(t) {
      var a = t.flags;
      if (a & 2) {
        try {
          for (var e, l = t.return; l !== null;) {
            if (M0(l)) {
              e = l;
              break;
            }
            l = l.return;
          }
          if (e == null) throw Error(x(160));
          switch (e.tag) {
            case 27:
              var n = e.stateNode,
                i = xc(t);
              Wi(t, i, n);
              break;
            case 5:
              var u = e.stateNode;
              e.flags & 32 && (hl(u, ""), (e.flags &= -33));
              var c = xc(t);
              Wi(t, c, u);
              break;
            case 3:
            case 4:
              var o = e.stateNode.containerInfo,
                b = xc(t);
              co(t, b, o);
              break;
            default:
              throw Error(x(161));
          }
        } catch (m) {
          k(t, t.return, m);
        }
        t.flags &= -3;
      }
      a & 4096 && (t.flags &= -4097);
    }
    function D0(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var a = t;
          (D0(a),
            a.tag === 5 && a.flags & 1024 && a.stateNode.reset(),
            (t = t.sibling));
        }
    }
    function va(t, a) {
      if (a.subtreeFlags & 8772)
        for (a = a.child; a !== null;) (T0(t, a.alternate, a), (a = a.sibling));
    }
    function ye(t) {
      for (t = t.child; t !== null;) {
        var a = t;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (de(4, a, a.return), ye(a));
            break;
          case 1:
            ra(a, a.return);
            var e = a.stateNode;
            (typeof e.componentWillUnmount == "function" && A0(a, a.return, e),
              ye(a));
            break;
          case 27:
            mn(a.stateNode);
          case 26:
          case 5:
            (ra(a, a.return), ye(a));
            break;
          case 22:
            a.memoizedState === null && ye(a);
            break;
          case 30:
            ye(a);
            break;
          default:
            ye(a);
        }
        t = t.sibling;
      }
    }
    function za(t, a, e) {
      for (e = e && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null;) {
        var l = a.alternate,
          n = t,
          i = a,
          u = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (za(n, i, e), jn(4, i));
            break;
          case 1:
            if (
              (za(n, i, e),
              (l = i),
              (n = l.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (b) {
                k(l, l.return, b);
              }
            if (((l = i), (n = l.updateQueue), n !== null)) {
              var c = l.stateNode;
              try {
                var o = n.shared.hiddenCallbacks;
                if (o !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < o.length;
                    n++
                  )
                    Hs(o[n], c);
              } catch (b) {
                k(l, l.return, b);
              }
            }
            (e && u & 64 && S0(i), rn(i, i.return));
            break;
          case 27:
            E0(i);
          case 26:
          case 5:
            (za(n, i, e), e && l === null && u & 4 && N0(i), rn(i, i.return));
            break;
          case 12:
            za(n, i, e);
            break;
          case 31:
            (za(n, i, e), e && u & 4 && H0(n, i));
            break;
          case 13:
            (za(n, i, e), e && u & 4 && U0(n, i));
            break;
          case 22:
            (i.memoizedState === null && za(n, i, e), rn(i, i.return));
            break;
          case 30:
            break;
          default:
            za(n, i, e);
        }
        a = a.sibling;
      }
    }
    function of(t, a) {
      var e = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
        (t = null),
        a.memoizedState !== null &&
          a.memoizedState.cachePool !== null &&
          (t = a.memoizedState.cachePool.pool),
        t !== e && (t != null && t.refCount++, e != null && Xn(e)));
    }
    function ff(t, a) {
      ((t = null),
        a.alternate !== null && (t = a.alternate.memoizedState.cache),
        (a = a.memoizedState.cache),
        a !== t && (a.refCount++, t != null && Xn(t)));
    }
    function la(t, a, e, l) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null;) (R0(t, a, e, l), (a = a.sibling));
    }
    function R0(t, a, e, l) {
      var n = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (la(t, a, e, l), n & 2048 && jn(9, a));
          break;
        case 1:
          la(t, a, e, l);
          break;
        case 3:
          (la(t, a, e, l),
            n & 2048 &&
              ((t = null),
              a.alternate !== null && (t = a.alternate.memoizedState.cache),
              (a = a.memoizedState.cache),
              a !== t && (a.refCount++, t != null && Xn(t))));
          break;
        case 12:
          if (n & 2048) {
            (la(t, a, e, l), (t = a.stateNode));
            try {
              var i = a.memoizedProps,
                u = i.id,
                c = i.onPostCommit;
              typeof c == "function" &&
                c(
                  u,
                  a.alternate === null ? "mount" : "update",
                  t.passiveEffectDuration,
                  -0,
                );
            } catch (o) {
              k(a, a.return, o);
            }
          } else la(t, a, e, l);
          break;
        case 31:
          la(t, a, e, l);
          break;
        case 13:
          la(t, a, e, l);
          break;
        case 23:
          break;
        case 22:
          ((i = a.stateNode),
            (u = a.alternate),
            a.memoizedState !== null
              ? i._visibility & 2
                ? la(t, a, e, l)
                : sn(t, a)
              : i._visibility & 2
                ? la(t, a, e, l)
                : ((i._visibility |= 2),
                  Ke(t, a, e, l, (a.subtreeFlags & 10256) !== 0 || !1)),
            n & 2048 && of(u, a));
          break;
        case 24:
          (la(t, a, e, l), n & 2048 && ff(a.alternate, a));
          break;
        default:
          la(t, a, e, l);
      }
    }
    function Ke(t, a, e, l, n) {
      for (
        n = n && ((a.subtreeFlags & 10256) !== 0 || !1), a = a.child;
        a !== null;
      ) {
        var i = t,
          u = a,
          c = e,
          o = l,
          b = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (Ke(i, u, c, o, n), jn(8, u));
            break;
          case 23:
            break;
          case 22:
            var m = u.stateNode;
            (u.memoizedState !== null
              ? m._visibility & 2
                ? Ke(i, u, c, o, n)
                : sn(i, u)
              : ((m._visibility |= 2), Ke(i, u, c, o, n)),
              n && b & 2048 && of(u.alternate, u));
            break;
          case 24:
            (Ke(i, u, c, o, n), n && b & 2048 && ff(u.alternate, u));
            break;
          default:
            Ke(i, u, c, o, n);
        }
        a = a.sibling;
      }
    }
    function sn(t, a) {
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null;) {
          var e = t,
            l = a,
            n = l.flags;
          switch (l.tag) {
            case 22:
              (sn(e, l), n & 2048 && of(l.alternate, l));
              break;
            case 24:
              (sn(e, l), n & 2048 && ff(l.alternate, l));
              break;
            default:
              sn(e, l);
          }
          a = a.sibling;
        }
    }
    var an = 8192;
    function Je(t, a, e) {
      if (t.subtreeFlags & an)
        for (t = t.child; t !== null;) (X0(t, a, e), (t = t.sibling));
    }
    function X0(t, a, e) {
      switch (t.tag) {
        case 26:
          (Je(t, a, e),
            t.flags & an &&
              t.memoizedState !== null &&
              Pm(e, na, t.memoizedState, t.memoizedProps));
          break;
        case 5:
          Je(t, a, e);
          break;
        case 3:
        case 4:
          var l = na;
          ((na = eu(t.stateNode.containerInfo)), Je(t, a, e), (na = l));
          break;
        case 22:
          t.memoizedState === null &&
            ((l = t.alternate),
            l !== null && l.memoizedState !== null
              ? ((l = an), (an = 16777216), Je(t, a, e), (an = l))
              : Je(t, a, e));
          break;
        default:
          Je(t, a, e);
      }
    }
    function Y0(t) {
      var a = t.alternate;
      if (a !== null && ((t = a.child), t !== null)) {
        a.child = null;
        do ((a = t.sibling), (t.sibling = null), (t = a));
        while (t !== null);
      }
    }
    function Wl(t) {
      var a = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (a !== null)
          for (var e = 0; e < a.length; e++) {
            var l = a[e];
            ((gt = l), V0(l, t));
          }
        Y0(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (j0(t), (t = t.sibling));
    }
    function j0(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Wl(t), t.flags & 2048 && de(9, t, t.return));
          break;
        case 3:
          Wl(t);
          break;
        case 12:
          Wl(t);
          break;
        case 22:
          var a = t.stateNode;
          t.memoizedState !== null &&
          a._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((a._visibility &= -3), Ei(t))
            : Wl(t);
          break;
        default:
          Wl(t);
      }
    }
    function Ei(t) {
      var a = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (a !== null)
          for (var e = 0; e < a.length; e++) {
            var l = a[e];
            ((gt = l), V0(l, t));
          }
        Y0(t);
      }
      for (t = t.child; t !== null;) {
        switch (((a = t), a.tag)) {
          case 0:
          case 11:
          case 15:
            (de(8, a, a.return), Ei(a));
            break;
          case 22:
            ((e = a.stateNode),
              e._visibility & 2 && ((e._visibility &= -3), Ei(a)));
            break;
          default:
            Ei(a);
        }
        t = t.sibling;
      }
    }
    function V0(t, a) {
      for (; gt !== null;) {
        var e = gt;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            de(8, e, a);
            break;
          case 23:
          case 22:
            if (
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null
            ) {
              var l = e.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            Xn(e.memoizedState.cache);
        }
        if (((l = e.child), l !== null)) ((l.return = e), (gt = l));
        else
          t: for (e = t; gt !== null;) {
            l = gt;
            var n = l.sibling,
              i = l.return;
            if ((O0(l), l === e)) {
              gt = null;
              break t;
            }
            if (n !== null) {
              ((n.return = i), (gt = n));
              break t;
            }
            gt = i;
          }
      }
    }
    var pm = {
        getCacheForType: function (t) {
          var a = St(dt),
            e = a.data.get(t);
          return (e === void 0 && ((e = t()), a.data.set(t, e)), e);
        },
        cacheSignal: function () {
          return St(dt).controller.signal;
        },
      },
      mm = typeof WeakMap == "function" ? WeakMap : Map,
      V = 0,
      J = null,
      X = null,
      Y = 0,
      G = 0,
      Xt = null,
      Ia = !1,
      Ol = !1,
      df = !1,
      Ra = 0,
      nt = 0,
      re = 0,
      Ne = 0,
      rf = 0,
      Vt = 0,
      yl = 0,
      bn = null,
      Ut = null,
      oo = !1,
      wu = 0,
      q0 = 0,
      Fi = 1 / 0,
      Ii = null,
      le = null,
      pt = 0,
      ne = null,
      vl = null,
      Ca = 0,
      fo = 0,
      ro = null,
      G0 = null,
      pn = 0,
      so = null;
    function Qt() {
      return (V & 2) !== 0 && Y !== 0 ? Y & -Y : N.T !== null ? bf() : Ir();
    }
    function k0() {
      if (Vt === 0)
        if ((Y & 536870912) === 0 || j) {
          var t = ai;
          ((ai <<= 1), (ai & 3932160) === 0 && (ai = 262144), (Vt = t));
        } else Vt = 536870912;
      return ((t = Zt.current), t !== null && (t.flags |= 32), Vt);
    }
    function Bt(t, a, e) {
      (((t === J && (G === 2 || G === 9)) || t.cancelPendingCommit !== null) &&
        (zl(t, 0), Pa(t, Y, Vt, !1)),
        Bn(t, e),
        ((V & 2) === 0 || t !== J) &&
          (t === J &&
            ((V & 2) === 0 && (Ne |= e), nt === 4 && Pa(t, Y, Vt, !1)),
          pa(t)));
    }
    function Q0(t, a, e) {
      if ((V & 6) !== 0) throw Error(x(327));
      var l = (!e && (a & 127) === 0 && (a & t.expiredLanes) === 0) || Un(t, a),
        n = l ? wm(t, a) : vc(t, a, !0),
        i = l;
      do {
        if (n === 0) {
          Ol && !l && Pa(t, a, 0, !1);
          break;
        } else {
          if (((e = t.current.alternate), i && !hm(e))) {
            ((n = vc(t, a, !1)), (i = !1));
            continue;
          }
          if (n === 2) {
            if (((i = a), t.errorRecoveryDisabledLanes & i)) var u = 0;
            else
              ((u = t.pendingLanes & -536870913),
                (u = u !== 0 ? u : u & 536870912 ? 536870912 : 0));
            if (u !== 0) {
              a = u;
              t: {
                var c = t;
                n = bn;
                var o = c.current.memoizedState.isDehydrated;
                if (
                  (o && (zl(c, u).flags |= 256), (u = vc(c, u, !1)), u !== 2)
                ) {
                  if (df && !o) {
                    ((c.errorRecoveryDisabledLanes |= i), (Ne |= i), (n = 4));
                    break t;
                  }
                  ((i = Ut),
                    (Ut = n),
                    i !== null &&
                      (Ut === null ? (Ut = i) : Ut.push.apply(Ut, i)));
                }
                n = u;
              }
              if (((i = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (zl(t, 0), Pa(t, a, 0, !0));
            break;
          }
          t: {
            switch (((l = t), (i = n), i)) {
              case 0:
              case 1:
                throw Error(x(345));
              case 4:
                if ((a & 4194048) !== a) break;
              case 6:
                Pa(l, a, Vt, !Ia);
                break t;
              case 2:
                Ut = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(x(329));
            }
            if ((a & 62914560) === a && ((n = wu + 300 - qt()), 10 < n)) {
              if ((Pa(l, a, Vt, !Ia), cu(l, 0, !0) !== 0)) break t;
              ((Ca = a),
                (l.timeoutHandle = fb(
                  cr.bind(
                    null,
                    l,
                    e,
                    Ut,
                    Ii,
                    oo,
                    a,
                    Vt,
                    Ne,
                    yl,
                    Ia,
                    i,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break t;
            }
            cr(l, e, Ut, Ii, oo, a, Vt, Ne, yl, Ia, i, null, -0, 0);
          }
        }
        break;
      } while (!0);
      pa(t);
    }
    function cr(t, a, e, l, n, i, u, c, o, b, m, g, s, h) {
      if (
        ((t.timeoutHandle = -1),
        (g = a.subtreeFlags),
        g & 8192 || (g & 16785408) === 16785408)
      ) {
        ((g = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Ma,
        }),
          X0(a, i, g));
        var v =
          (i & 62914560) === i
            ? wu - qt()
            : (i & 4194048) === i
              ? q0 - qt()
              : 0;
        if (((v = _m(g, v)), v !== null)) {
          ((Ca = i),
            (t.cancelPendingCommit = v(
              fr.bind(null, t, a, i, e, l, n, u, c, o, m, g, null, s, h),
            )),
            Pa(t, i, u, !b));
          return;
        }
      }
      fr(t, a, i, e, l, n, u, c, o);
    }
    function hm(t) {
      for (var a = t; ;) {
        var e = a.tag;
        if (
          (e === 0 || e === 11 || e === 15) &&
          a.flags & 16384 &&
          ((e = a.updateQueue), e !== null && ((e = e.stores), e !== null))
        )
          for (var l = 0; l < e.length; l++) {
            var n = e[l],
              i = n.getSnapshot;
            n = n.value;
            try {
              if (!Lt(i(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((e = a.child), a.subtreeFlags & 16384 && e !== null))
          ((e.return = a), (a = e));
        else {
          if (a === t) break;
          for (; a.sibling === null;) {
            if (a.return === null || a.return === t) return !0;
            a = a.return;
          }
          ((a.sibling.return = a.return), (a = a.sibling));
        }
      }
      return !0;
    }
    function Pa(t, a, e, l) {
      ((a &= ~rf),
        (a &= ~Ne),
        (t.suspendedLanes |= a),
        (t.pingedLanes &= ~a),
        l && (t.warmLanes |= a),
        (l = t.expirationTimes));
      for (var n = a; 0 < n;) {
        var i = 31 - kt(n),
          u = 1 << i;
        ((l[i] = -1), (n &= ~u));
      }
      e !== 0 && Kr(t, e, a);
    }
    function xu() {
      return (V & 6) === 0 ? (Vn(0, !1), !1) : !0;
    }
    function sf() {
      if (X !== null) {
        if (G === 0) var t = X.return;
        else ((t = X), (Ea = Re = null), Io(t), (rl = null), (zn = 0), (t = X));
        for (; t !== null;) (z0(t.alternate, t), (t = t.return));
        X = null;
      }
    }
    function zl(t, a) {
      var e = t.timeoutHandle;
      (e !== -1 && ((t.timeoutHandle = -1), Dm(e)),
        (e = t.cancelPendingCommit),
        e !== null && ((t.cancelPendingCommit = null), e()),
        (Ca = 0),
        sf(),
        (J = t),
        (X = e = Ta(t.current, null)),
        (Y = a),
        (G = 0),
        (Xt = null),
        (Ia = !1),
        (Ol = Un(t, a)),
        (df = !1),
        (yl = Vt = rf = Ne = re = nt = 0),
        (Ut = bn = null),
        (oo = !1),
        (a & 8) !== 0 && (a |= a & 32));
      var l = t.entangledLanes;
      if (l !== 0)
        for (t = t.entanglements, l &= a; 0 < l;) {
          var n = 31 - kt(l),
            i = 1 << n;
          ((a |= t[n]), (l &= ~i));
        }
      return ((Ra = a), ru(), e);
    }
    function L0(t, a) {
      ((O = null),
        (N.H = An),
        a === Tl || a === bu
          ? ((a = Vd()), (G = 3))
          : a === Qo
            ? ((a = Vd()), (G = 4))
            : (G =
                a === uf
                  ? 8
                  : a !== null &&
                      typeof a == "object" &&
                      typeof a.then == "function"
                    ? 6
                    : 1),
        (Xt = a),
        X === null && ((nt = 1), Ji(t, _t(a, t.current))));
    }
    function Z0() {
      var t = Zt.current;
      return t === null
        ? !0
        : (Y & 4194048) === Y
          ? ta === null
          : (Y & 62914560) === Y || (Y & 536870912) !== 0
            ? t === ta
            : !1;
    }
    function J0() {
      var t = N.H;
      return ((N.H = An), t === null ? An : t);
    }
    function K0() {
      var t = N.A;
      return ((N.A = pm), t);
    }
    function Pi() {
      ((nt = 4),
        Ia || ((Y & 4194048) !== Y && Zt.current !== null) || (Ol = !0),
        ((re & 134217727) === 0 && (Ne & 134217727) === 0) ||
          J === null ||
          Pa(J, Y, Vt, !1));
    }
    function vc(t, a, e) {
      var l = V;
      V |= 2;
      var n = J0(),
        i = K0();
      ((J !== t || Y !== a) && ((Ii = null), zl(t, a)), (a = !1));
      var u = nt;
      t: do
        try {
          if (G !== 0 && X !== null) {
            var c = X,
              o = Xt;
            switch (G) {
              case 8:
                (sf(), (u = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Zt.current === null && (a = !0);
                var b = G;
                if (((G = 0), (Xt = null), ul(t, c, o, b), e && Ol)) {
                  u = 0;
                  break t;
                }
                break;
              default:
                ((b = G), (G = 0), (Xt = null), ul(t, c, o, b));
            }
          }
          (gm(), (u = nt));
          break;
        } catch (m) {
          L0(t, m);
        }
      while (!0);
      return (
        a && t.shellSuspendCounter++,
        (Ea = Re = null),
        (V = l),
        (N.H = n),
        (N.A = i),
        X === null && ((J = null), (Y = 0), ru()),
        u
      );
    }
    function gm() {
      for (; X !== null;) W0(X);
    }
    function wm(t, a) {
      var e = V;
      V |= 2;
      var l = J0(),
        n = K0();
      J !== t || Y !== a
        ? ((Ii = null), (Fi = qt() + 500), zl(t, a))
        : (Ol = Un(t, a));
      t: do
        try {
          if (G !== 0 && X !== null) {
            a = X;
            var i = Xt;
            a: switch (G) {
              case 1:
                ((G = 0), (Xt = null), ul(t, a, i, 1));
                break;
              case 2:
              case 9:
                if (jd(i)) {
                  ((G = 0), (Xt = null), or(a));
                  break;
                }
                ((a = function () {
                  ((G !== 2 && G !== 9) || J !== t || (G = 7), pa(t));
                }),
                  i.then(a, a));
                break t;
              case 3:
                G = 7;
                break t;
              case 4:
                G = 5;
                break t;
              case 7:
                jd(i)
                  ? ((G = 0), (Xt = null), or(a))
                  : ((G = 0), (Xt = null), ul(t, a, i, 7));
                break;
              case 5:
                var u = null;
                switch (X.tag) {
                  case 26:
                    u = X.memoizedState;
                  case 5:
                  case 27:
                    var c = X;
                    if (u ? pb(u) : c.stateNode.complete) {
                      ((G = 0), (Xt = null));
                      var o = c.sibling;
                      if (o !== null) X = o;
                      else {
                        var b = c.return;
                        b !== null ? ((X = b), yu(b)) : (X = null);
                      }
                      break a;
                    }
                }
                ((G = 0), (Xt = null), ul(t, a, i, 5));
                break;
              case 6:
                ((G = 0), (Xt = null), ul(t, a, i, 6));
                break;
              case 8:
                (sf(), (nt = 6));
                break t;
              default:
                throw Error(x(462));
            }
          }
          xm();
          break;
        } catch (m) {
          L0(t, m);
        }
      while (!0);
      return (
        (Ea = Re = null),
        (N.H = l),
        (N.A = n),
        (V = e),
        X !== null ? 0 : ((J = null), (Y = 0), ru(), nt)
      );
    }
    function xm() {
      for (; X !== null && !k1();) W0(X);
    }
    function W0(t) {
      var a = v0(t.alternate, t, Ra);
      ((t.memoizedProps = t.pendingProps), a === null ? yu(t) : (X = a));
    }
    function or(t) {
      var a = t,
        e = a.alternate;
      switch (a.tag) {
        case 15:
        case 0:
          a = ar(e, a, a.pendingProps, a.type, void 0, Y);
          break;
        case 11:
          a = ar(e, a, a.pendingProps, a.type.render, a.ref, Y);
          break;
        case 5:
          Io(a);
        default:
          (z0(e, a), (a = X = zs(a, Ra)), (a = v0(e, a, Ra)));
      }
      ((t.memoizedProps = t.pendingProps), a === null ? yu(t) : (X = a));
    }
    function ul(t, a, e, l) {
      ((Ea = Re = null), Io(a), (rl = null), (zn = 0));
      var n = a.return;
      try {
        if (cm(t, n, a, e, Y)) {
          ((nt = 1), Ji(t, _t(e, t.current)), (X = null));
          return;
        }
      } catch (i) {
        if (n !== null) throw ((X = n), i);
        ((nt = 1), Ji(t, _t(e, t.current)), (X = null));
        return;
      }
      a.flags & 32768
        ? (j || l === 1
            ? (t = !0)
            : Ol || (Y & 536870912) !== 0
              ? (t = !1)
              : ((Ia = t = !0),
                (l === 2 || l === 9 || l === 3 || l === 6) &&
                  ((l = Zt.current),
                  l !== null && l.tag === 13 && (l.flags |= 16384))),
          F0(a, t))
        : yu(a);
    }
    function yu(t) {
      var a = t;
      do {
        if ((a.flags & 32768) !== 0) {
          F0(a, Ia);
          return;
        }
        t = a.return;
        var e = dm(a.alternate, a, Ra);
        if (e !== null) {
          X = e;
          return;
        }
        if (((a = a.sibling), a !== null)) {
          X = a;
          return;
        }
        X = a = t;
      } while (a !== null);
      nt === 0 && (nt = 5);
    }
    function F0(t, a) {
      do {
        var e = rm(t.alternate, t);
        if (e !== null) {
          ((e.flags &= 32767), (X = e));
          return;
        }
        if (
          ((e = t.return),
          e !== null &&
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
          !a && ((t = t.sibling), t !== null))
        ) {
          X = t;
          return;
        }
        X = t = e;
      } while (t !== null);
      ((nt = 6), (X = null));
    }
    function fr(t, a, e, l, n, i, u, c, o) {
      t.cancelPendingCommit = null;
      do vu();
      while (pt !== 0);
      if ((V & 6) !== 0) throw Error(x(327));
      if (a !== null) {
        if (a === t.current) throw Error(x(177));
        if (
          ((i = a.lanes | a.childLanes),
          (i |= Xo),
          _1(t, e, i, u, c, o),
          t === J && ((X = J = null), (Y = 0)),
          (vl = a),
          (ne = t),
          (Ca = e),
          (fo = i),
          (ro = n),
          (G0 = l),
          (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0
            ? ((t.callbackNode = null),
              (t.callbackPriority = 0),
              Sm(Ri, function () {
                return (tb(), null);
              }))
            : ((t.callbackNode = null), (t.callbackPriority = 0)),
          (l = (a.flags & 13878) !== 0),
          (a.subtreeFlags & 13878) !== 0 || l)
        ) {
          ((l = N.T), (N.T = null), (n = q.p), (q.p = 2), (u = V), (V |= 4));
          try {
            sm(t, a, e);
          } finally {
            ((V = u), (q.p = n), (N.T = l));
          }
        }
        ((pt = 1), I0(), P0(), _0());
      }
    }
    function I0() {
      if (pt === 1) {
        pt = 0;
        var t = ne,
          a = vl,
          e = (a.flags & 13878) !== 0;
        if ((a.subtreeFlags & 13878) !== 0 || e) {
          ((e = N.T), (N.T = null));
          var l = q.p;
          q.p = 2;
          var n = V;
          V |= 4;
          try {
            B0(a, t);
            var i = ho,
              u = ps(t.containerInfo),
              c = i.focusedElem,
              o = i.selectionRange;
            if (
              u !== c &&
              c &&
              c.ownerDocument &&
              bs(c.ownerDocument.documentElement, c)
            ) {
              if (o !== null && Ro(c)) {
                var b = o.start,
                  m = o.end;
                if ((m === void 0 && (m = b), "selectionStart" in c))
                  ((c.selectionStart = b),
                    (c.selectionEnd = Math.min(m, c.value.length)));
                else {
                  var g = c.ownerDocument || document,
                    s = (g && g.defaultView) || window;
                  if (s.getSelection) {
                    var h = s.getSelection(),
                      v = c.textContent.length,
                      A = Math.min(o.start, v),
                      C = o.end === void 0 ? A : Math.min(o.end, v);
                    !h.extend && A > C && ((u = C), (C = A), (A = u));
                    var r = Hd(c, A),
                      d = Hd(c, C);
                    if (
                      r &&
                      d &&
                      (h.rangeCount !== 1 ||
                        h.anchorNode !== r.node ||
                        h.anchorOffset !== r.offset ||
                        h.focusNode !== d.node ||
                        h.focusOffset !== d.offset)
                    ) {
                      var p = g.createRange();
                      (p.setStart(r.node, r.offset),
                        h.removeAllRanges(),
                        A > C
                          ? (h.addRange(p), h.extend(d.node, d.offset))
                          : (p.setEnd(d.node, d.offset), h.addRange(p)));
                    }
                  }
                }
              }
              for (g = [], h = c; (h = h.parentNode);)
                h.nodeType === 1 &&
                  g.push({ element: h, left: h.scrollLeft, top: h.scrollTop });
              for (
                typeof c.focus == "function" && c.focus(), c = 0;
                c < g.length;
                c++
              ) {
                var w = g[c];
                ((w.element.scrollLeft = w.left),
                  (w.element.scrollTop = w.top));
              }
            }
            ((iu = !!mo), (ho = mo = null));
          } finally {
            ((V = n), (q.p = l), (N.T = e));
          }
        }
        ((t.current = a), (pt = 2));
      }
    }
    function P0() {
      if (pt === 2) {
        pt = 0;
        var t = ne,
          a = vl,
          e = (a.flags & 8772) !== 0;
        if ((a.subtreeFlags & 8772) !== 0 || e) {
          ((e = N.T), (N.T = null));
          var l = q.p;
          q.p = 2;
          var n = V;
          V |= 4;
          try {
            T0(t, a.alternate, a);
          } finally {
            ((V = n), (q.p = l), (N.T = e));
          }
        }
        pt = 3;
      }
    }
    function _0() {
      if (pt === 4 || pt === 3) {
        ((pt = 0), Q1());
        var t = ne,
          a = vl,
          e = Ca,
          l = G0;
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0
          ? (pt = 5)
          : ((pt = 0), (vl = ne = null), $0(t, t.pendingLanes));
        var n = t.pendingLanes;
        if (
          (n === 0 && (le = null),
          To(e),
          (a = a.stateNode),
          Gt && typeof Gt.onCommitFiberRoot == "function")
        )
          try {
            Gt.onCommitFiberRoot(
              Hn,
              a,
              void 0,
              (a.current.flags & 128) === 128,
            );
          } catch {}
        if (l !== null) {
          ((a = N.T), (n = q.p), (q.p = 2), (N.T = null));
          try {
            for (var i = t.onRecoverableError, u = 0; u < l.length; u++) {
              var c = l[u];
              i(c.value, { componentStack: c.stack });
            }
          } finally {
            ((N.T = a), (q.p = n));
          }
        }
        ((Ca & 3) !== 0 && vu(),
          pa(t),
          (n = t.pendingLanes),
          (e & 261930) !== 0 && (n & 42) !== 0
            ? t === so
              ? pn++
              : ((pn = 0), (so = t))
            : (pn = 0),
          Vn(0, !1));
      }
    }
    function $0(t, a) {
      (t.pooledCacheLanes &= a) === 0 &&
        ((a = t.pooledCache), a != null && ((t.pooledCache = null), Xn(a)));
    }
    function vu() {
      return (I0(), P0(), _0(), tb());
    }
    function tb() {
      if (pt !== 5) return !1;
      var t = ne,
        a = fo;
      fo = 0;
      var e = To(Ca),
        l = N.T,
        n = q.p;
      try {
        ((q.p = 32 > e ? 32 : e), (N.T = null), (e = ro), (ro = null));
        var i = ne,
          u = Ca;
        if (((pt = 0), (vl = ne = null), (Ca = 0), (V & 6) !== 0))
          throw Error(x(331));
        var c = V;
        if (
          ((V |= 4),
          j0(i.current),
          R0(i, i.current, u, e),
          (V = c),
          Vn(0, !1),
          Gt && typeof Gt.onPostCommitFiberRoot == "function")
        )
          try {
            Gt.onPostCommitFiberRoot(Hn, i);
          } catch {}
        return !0;
      } finally {
        ((q.p = n), (N.T = l), $0(t, a));
      }
    }
    function dr(t, a, e) {
      ((a = _t(e, a)),
        (a = no(t.stateNode, a, 2)),
        (t = ee(t, a, 2)),
        t !== null && (Bn(t, 2), pa(t)));
    }
    function k(t, a, e) {
      if (t.tag === 3) dr(t, t, e);
      else
        for (; a !== null;) {
          if (a.tag === 3) {
            dr(a, t, e);
            break;
          } else if (a.tag === 1) {
            var l = a.stateNode;
            if (
              typeof a.type.getDerivedStateFromError == "function" ||
              (typeof l.componentDidCatch == "function" &&
                (le === null || !le.has(l)))
            ) {
              ((t = _t(e, t)),
                (e = m0(2)),
                (l = ee(a, e, 2)),
                l !== null && (h0(e, l, a, t), Bn(l, 2), pa(l)));
              break;
            }
          }
          a = a.return;
        }
    }
    function zc(t, a, e) {
      var l = t.pingCache;
      if (l === null) {
        l = t.pingCache = new mm();
        var n = new Set();
        l.set(a, n);
      } else ((n = l.get(a)), n === void 0 && ((n = new Set()), l.set(a, n)));
      n.has(e) ||
        ((df = !0), n.add(e), (t = ym.bind(null, t, a, e)), a.then(t, t));
    }
    function ym(t, a, e) {
      var l = t.pingCache;
      (l !== null && l.delete(a),
        (t.pingedLanes |= t.suspendedLanes & e),
        (t.warmLanes &= ~e),
        J === t &&
          (Y & e) === e &&
          (nt === 4 || (nt === 3 && (Y & 62914560) === Y && 300 > qt() - wu)
            ? (V & 2) === 0 && zl(t, 0)
            : (rf |= e),
          yl === Y && (yl = 0)),
        pa(t));
    }
    function ab(t, a) {
      (a === 0 && (a = Jr()), (t = De(t, a)), t !== null && (Bn(t, a), pa(t)));
    }
    function vm(t) {
      var a = t.memoizedState,
        e = 0;
      (a !== null && (e = a.retryLane), ab(t, e));
    }
    function zm(t, a) {
      var e = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var l = t.stateNode,
            n = t.memoizedState;
          n !== null && (e = n.retryLane);
          break;
        case 19:
          l = t.stateNode;
          break;
        case 22:
          l = t.stateNode._retryCache;
          break;
        default:
          throw Error(x(314));
      }
      (l !== null && l.delete(a), ab(t, e));
    }
    function Sm(t, a) {
      return Mo(t, a);
    }
    var _i = null,
      We = null,
      bo = !1,
      $i = !1,
      Sc = !1,
      _a = 0;
    function pa(t) {
      (t !== We &&
        t.next === null &&
        (We === null ? (_i = We = t) : (We = We.next = t)),
        ($i = !0),
        bo || ((bo = !0), Nm()));
    }
    function Vn(t, a) {
      if (!Sc && $i) {
        Sc = !0;
        do
          for (var e = !1, l = _i; l !== null;) {
            if (!a)
              if (t !== 0) {
                var n = l.pendingLanes;
                if (n === 0) var i = 0;
                else {
                  var u = l.suspendedLanes,
                    c = l.pingedLanes;
                  ((i = (1 << (31 - kt(42 | t) + 1)) - 1),
                    (i &= n & ~(u & ~c)),
                    (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
                }
                i !== 0 && ((e = !0), rr(l, i));
              } else
                ((i = Y),
                  (i = cu(
                    l,
                    l === J ? i : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                  )),
                  (i & 3) === 0 || Un(l, i) || ((e = !0), rr(l, i)));
            l = l.next;
          }
        while (e);
        Sc = !1;
      }
    }
    function Am() {
      eb();
    }
    function eb() {
      $i = bo = !1;
      var t = 0;
      _a !== 0 && Bm() && (t = _a);
      for (var a = qt(), e = null, l = _i; l !== null;) {
        var n = l.next,
          i = lb(l, a);
        (i === 0
          ? ((l.next = null),
            e === null ? (_i = n) : (e.next = n),
            n === null && (We = e))
          : ((e = l), (t !== 0 || (i & 3) !== 0) && ($i = !0)),
          (l = n));
      }
      ((pt !== 0 && pt !== 5) || Vn(t, !1), _a !== 0 && (_a = 0));
    }
    function lb(t, a) {
      for (
        var e = t.suspendedLanes,
          l = t.pingedLanes,
          n = t.expirationTimes,
          i = t.pendingLanes & -62914561;
        0 < i;
      ) {
        var u = 31 - kt(i),
          c = 1 << u,
          o = n[u];
        (o === -1
          ? ((c & e) === 0 || (c & l) !== 0) && (n[u] = P1(c, a))
          : o <= a && (t.expiredLanes |= c),
          (i &= ~c));
      }
      if (
        ((a = J),
        (e = Y),
        (e = cu(
          t,
          t === a ? e : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (l = t.callbackNode),
        e === 0 ||
          (t === a && (G === 2 || G === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          l !== null && l !== null && _u(l),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((e & 3) === 0 || Un(t, e)) {
        if (((a = e & -e), a === t.callbackPriority)) return a;
        switch ((l !== null && _u(l), To(e))) {
          case 2:
          case 8:
            e = Lr;
            break;
          case 32:
            e = Ri;
            break;
          case 268435456:
            e = Zr;
            break;
          default:
            e = Ri;
        }
        return (
          (l = nb.bind(null, t)),
          (e = Mo(e, l)),
          (t.callbackPriority = a),
          (t.callbackNode = e),
          a
        );
      }
      return (
        l !== null && l !== null && _u(l),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function nb(t, a) {
      if (pt !== 0 && pt !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var e = t.callbackNode;
      if (vu() && t.callbackNode !== e) return null;
      var l = Y;
      return (
        (l = cu(
          t,
          t === J ? l : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        l === 0
          ? null
          : (Q0(t, l, a),
            lb(t, qt()),
            t.callbackNode != null && t.callbackNode === e
              ? nb.bind(null, t)
              : null)
      );
    }
    function rr(t, a) {
      if (vu()) return null;
      Q0(t, a, !0);
    }
    function Nm() {
      Rm(function () {
        (V & 6) !== 0 ? Mo(Qr, Am) : eb();
      });
    }
    function bf() {
      if (_a === 0) {
        var t = gl;
        (t === 0 && ((t = ti), (ti <<= 1), (ti & 261888) === 0 && (ti = 256)),
          (_a = t));
      }
      return _a;
    }
    function sr(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : wi("" + t);
    }
    function br(t, a) {
      var e = a.ownerDocument.createElement("input");
      return (
        (e.name = a.name),
        (e.value = a.value),
        t.id && e.setAttribute("form", t.id),
        a.parentNode.insertBefore(e, a),
        (t = new FormData(t)),
        e.parentNode.removeChild(e),
        t
      );
    }
    function Mm(t, a, e, l, n) {
      if (a === "submit" && e && e.stateNode === n) {
        var i = sr((n[Dt] || null).action),
          u = l.submitter;
        u &&
          ((a = (a = u[Dt] || null)
            ? sr(a.formAction)
            : u.getAttribute("formAction")),
          a !== null && ((i = a), (u = null)));
        var c = new ou("action", "action", null, l, n);
        t.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (l.defaultPrevented) {
                  if (_a !== 0) {
                    var o = u ? br(n, u) : new FormData(n);
                    eo(
                      e,
                      { pending: !0, data: o, method: n.method, action: i },
                      null,
                      o,
                    );
                  }
                } else
                  typeof i == "function" &&
                    (c.preventDefault(),
                    (o = u ? br(n, u) : new FormData(n)),
                    eo(
                      e,
                      { pending: !0, data: o, method: n.method, action: i },
                      i,
                      o,
                    ));
              },
              currentTarget: n,
            },
          ],
        });
      }
    }
    for (si = 0; si < Lc.length; si++)
      ((bi = Lc[si]),
        (pr = bi.toLowerCase()),
        (mr = bi[0].toUpperCase() + bi.slice(1)),
        ia(pr, "on" + mr));
    var bi, pr, mr, si;
    ia(hs, "onAnimationEnd");
    ia(gs, "onAnimationIteration");
    ia(ws, "onAnimationStart");
    ia("dblclick", "onDoubleClick");
    ia("focusin", "onFocus");
    ia("focusout", "onBlur");
    ia(Lp, "onTransitionRun");
    ia(Zp, "onTransitionStart");
    ia(Jp, "onTransitionCancel");
    ia(xs, "onTransitionEnd");
    ml("onMouseEnter", ["mouseout", "mouseover"]);
    ml("onMouseLeave", ["mouseout", "mouseover"]);
    ml("onPointerEnter", ["pointerout", "pointerover"]);
    ml("onPointerLeave", ["pointerout", "pointerover"]);
    He(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    He(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    He("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    He(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    He(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    He(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Nn =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Em = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Nn),
      );
    function ib(t, a) {
      a = (a & 4) !== 0;
      for (var e = 0; e < t.length; e++) {
        var l = t[e],
          n = l.event;
        l = l.listeners;
        t: {
          var i = void 0;
          if (a)
            for (var u = l.length - 1; 0 <= u; u--) {
              var c = l[u],
                o = c.instance,
                b = c.currentTarget;
              if (((c = c.listener), o !== i && n.isPropagationStopped()))
                break t;
              ((i = c), (n.currentTarget = b));
              try {
                i(n);
              } catch (m) {
                Yi(m);
              }
              ((n.currentTarget = null), (i = o));
            }
          else
            for (u = 0; u < l.length; u++) {
              if (
                ((c = l[u]),
                (o = c.instance),
                (b = c.currentTarget),
                (c = c.listener),
                o !== i && n.isPropagationStopped())
              )
                break t;
              ((i = c), (n.currentTarget = b));
              try {
                i(n);
              } catch (m) {
                Yi(m);
              }
              ((n.currentTarget = null), (i = o));
            }
        }
      }
    }
    function R(t, a) {
      var e = a[Xc];
      e === void 0 && (e = a[Xc] = new Set());
      var l = t + "__bubble";
      e.has(l) || (ub(a, t, 2, !1), e.add(l));
    }
    function Ac(t, a, e) {
      var l = 0;
      (a && (l |= 4), ub(e, t, l, a));
    }
    var pi = "_reactListening" + Math.random().toString(36).slice(2);
    function pf(t) {
      if (!t[pi]) {
        ((t[pi] = !0),
          Pr.forEach(function (e) {
            e !== "selectionchange" &&
              (Em.has(e) || Ac(e, !1, t), Ac(e, !0, t));
          }));
        var a = t.nodeType === 9 ? t : t.ownerDocument;
        a === null || a[pi] || ((a[pi] = !0), Ac("selectionchange", !1, a));
      }
    }
    function ub(t, a, e, l) {
      switch (xb(a)) {
        case 2:
          var n = ah;
          break;
        case 8:
          n = eh;
          break;
        default:
          n = wf;
      }
      ((e = n.bind(null, a, e, t)),
        (n = void 0),
        !Gc ||
          (a !== "touchstart" && a !== "touchmove" && a !== "wheel") ||
          (n = !0),
        l
          ? n !== void 0
            ? t.addEventListener(a, e, { capture: !0, passive: n })
            : t.addEventListener(a, e, !0)
          : n !== void 0
            ? t.addEventListener(a, e, { passive: n })
            : t.addEventListener(a, e, !1));
    }
    function Nc(t, a, e, l, n) {
      var i = l;
      if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
        t: for (;;) {
          if (l === null) return;
          var u = l.tag;
          if (u === 3 || u === 4) {
            var c = l.stateNode.containerInfo;
            if (c === n) break;
            if (u === 4)
              for (u = l.return; u !== null;) {
                var o = u.tag;
                if ((o === 3 || o === 4) && u.stateNode.containerInfo === n)
                  return;
                u = u.return;
              }
            for (; c !== null;) {
              if (((u = Pe(c)), u === null)) return;
              if (((o = u.tag), o === 5 || o === 6 || o === 26 || o === 27)) {
                l = i = u;
                continue t;
              }
              c = c.parentNode;
            }
          }
          l = l.return;
        }
      is(function () {
        var b = i,
          m = Ho(e),
          g = [];
        t: {
          var s = ys.get(t);
          if (s !== void 0) {
            var h = ou,
              v = t;
            switch (t) {
              case "keypress":
                if (yi(e) === 0) break t;
              case "keydown":
              case "keyup":
                h = zp;
                break;
              case "focusin":
                ((v = "focus"), (h = lc));
                break;
              case "focusout":
                ((v = "blur"), (h = lc));
                break;
              case "beforeblur":
              case "afterblur":
                h = lc;
                break;
              case "click":
                if (e.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                h = zd;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                h = dp;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                h = Np;
                break;
              case hs:
              case gs:
              case ws:
                h = bp;
                break;
              case xs:
                h = Ep;
                break;
              case "scroll":
              case "scrollend":
                h = op;
                break;
              case "wheel":
                h = Op;
                break;
              case "copy":
              case "cut":
              case "paste":
                h = mp;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                h = Ad;
                break;
              case "toggle":
              case "beforetoggle":
                h = Hp;
            }
            var A = (a & 4) !== 0,
              C = !A && (t === "scroll" || t === "scrollend"),
              r = A ? (s !== null ? s + "Capture" : null) : s;
            A = [];
            for (var d = b, p; d !== null;) {
              var w = d;
              if (
                ((p = w.stateNode),
                (w = w.tag),
                (w !== 5 && w !== 26 && w !== 27) ||
                  p === null ||
                  r === null ||
                  ((w = gn(d, r)), w != null && A.push(Mn(d, w, p))),
                C)
              )
                break;
              d = d.return;
            }
            0 < A.length &&
              ((s = new h(s, v, null, e, m)),
              g.push({ event: s, listeners: A }));
          }
        }
        if ((a & 7) === 0) {
          t: {
            if (
              ((s = t === "mouseover" || t === "pointerover"),
              (h = t === "mouseout" || t === "pointerout"),
              s &&
                e !== qc &&
                (v = e.relatedTarget || e.fromElement) &&
                (Pe(v) || v[Nl]))
            )
              break t;
            if (
              (h || s) &&
              ((s =
                m.window === m
                  ? m
                  : (s = m.ownerDocument)
                    ? s.defaultView || s.parentWindow
                    : window),
              h
                ? ((v = e.relatedTarget || e.toElement),
                  (h = b),
                  (v = v ? Pe(v) : null),
                  v !== null &&
                    ((C = Cn(v)),
                    (A = v.tag),
                    v !== C || (A !== 5 && A !== 27 && A !== 6)) &&
                    (v = null))
                : ((h = null), (v = b)),
              h !== v)
            ) {
              if (
                ((A = zd),
                (w = "onMouseLeave"),
                (r = "onMouseEnter"),
                (d = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((A = Ad),
                  (w = "onPointerLeave"),
                  (r = "onPointerEnter"),
                  (d = "pointer")),
                (C = h == null ? s : $l(h)),
                (p = v == null ? s : $l(v)),
                (s = new A(w, d + "leave", h, e, m)),
                (s.target = C),
                (s.relatedTarget = p),
                (w = null),
                Pe(m) === b &&
                  ((A = new A(r, d + "enter", v, e, m)),
                  (A.target = p),
                  (A.relatedTarget = C),
                  (w = A)),
                (C = w),
                h && v)
              )
                a: {
                  for (A = Tm, r = h, d = v, p = 0, w = r; w; w = A(w)) p++;
                  w = 0;
                  for (var S = d; S; S = A(S)) w++;
                  for (; 0 < p - w;) ((r = A(r)), p--);
                  for (; 0 < w - p;) ((d = A(d)), w--);
                  for (; p--;) {
                    if (r === d || (d !== null && r === d.alternate)) {
                      A = r;
                      break a;
                    }
                    ((r = A(r)), (d = A(d)));
                  }
                  A = null;
                }
              else A = null;
              (h !== null && hr(g, s, h, A, !1),
                v !== null && C !== null && hr(g, C, v, A, !0));
            }
          }
          t: {
            if (
              ((s = b ? $l(b) : window),
              (h = s.nodeName && s.nodeName.toLowerCase()),
              h === "select" || (h === "input" && s.type === "file"))
            )
              var D = Td;
            else if (Ed(s))
              if (rs) D = Gp;
              else {
                D = Vp;
                var z = jp;
              }
            else
              ((h = s.nodeName),
                !h ||
                h.toLowerCase() !== "input" ||
                (s.type !== "checkbox" && s.type !== "radio")
                  ? b && Co(b.elementType) && (D = Td)
                  : (D = qp));
            if (D && (D = D(t, b))) {
              ds(g, D, e, m);
              break t;
            }
            (z && z(t, s, b),
              t === "focusout" &&
                b &&
                s.type === "number" &&
                b.memoizedProps.value != null &&
                Vc(s, "number", s.value));
          }
          switch (((z = b ? $l(b) : window), t)) {
            case "focusin":
              (Ed(z) || z.contentEditable === "true") &&
                ((tl = z), (kc = b), (nn = null));
              break;
            case "focusout":
              nn = kc = tl = null;
              break;
            case "mousedown":
              Qc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Qc = !1), Ud(g, e, m));
              break;
            case "selectionchange":
              if (Qp) break;
            case "keydown":
            case "keyup":
              Ud(g, e, m);
          }
          var M;
          if (Do)
            t: {
              switch (t) {
                case "compositionstart":
                  var H = "onCompositionStart";
                  break t;
                case "compositionend":
                  H = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  H = "onCompositionUpdate";
                  break t;
              }
              H = void 0;
            }
          else
            $e
              ? os(t, e) && (H = "onCompositionEnd")
              : t === "keydown" &&
                e.keyCode === 229 &&
                (H = "onCompositionStart");
          (H &&
            (cs &&
              e.locale !== "ko" &&
              ($e || H !== "onCompositionStart"
                ? H === "onCompositionEnd" && $e && (M = us())
                : ((Fa = m),
                  (Uo = "value" in Fa ? Fa.value : Fa.textContent),
                  ($e = !0))),
            (z = tu(b, H)),
            0 < z.length &&
              ((H = new Sd(H, t, null, e, m)),
              g.push({ event: H, listeners: z }),
              M ? (H.data = M) : ((M = fs(e)), M !== null && (H.data = M)))),
            (M = Bp ? Dp(t, e) : Rp(t, e)) &&
              ((H = tu(b, "onBeforeInput")),
              0 < H.length &&
                ((z = new Sd("onBeforeInput", "beforeinput", null, e, m)),
                g.push({ event: z, listeners: H }),
                (z.data = M))),
            Mm(g, t, b, e, m));
        }
        ib(g, a);
      });
    }
    function Mn(t, a, e) {
      return { instance: t, listener: a, currentTarget: e };
    }
    function tu(t, a) {
      for (var e = a + "Capture", l = []; t !== null;) {
        var n = t,
          i = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            i === null ||
            ((n = gn(t, e)),
            n != null && l.unshift(Mn(t, n, i)),
            (n = gn(t, a)),
            n != null && l.push(Mn(t, n, i))),
          t.tag === 3)
        )
          return l;
        t = t.return;
      }
      return [];
    }
    function Tm(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function hr(t, a, e, l, n) {
      for (var i = a._reactName, u = []; e !== null && e !== l;) {
        var c = e,
          o = c.alternate,
          b = c.stateNode;
        if (((c = c.tag), o !== null && o === l)) break;
        ((c !== 5 && c !== 26 && c !== 27) ||
          b === null ||
          ((o = b),
          n
            ? ((b = gn(e, i)), b != null && u.unshift(Mn(e, b, o)))
            : n || ((b = gn(e, i)), b != null && u.push(Mn(e, b, o)))),
          (e = e.return));
      }
      u.length !== 0 && t.push({ event: a, listeners: u });
    }
    var Om = /\r\n?/g,
      Cm = /\u0000|\uFFFD/g;
    function gr(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          Om,
          `
`,
        )
        .replace(Cm, "");
    }
    function cb(t, a) {
      return ((a = gr(a)), gr(t) === a);
    }
    function L(t, a, e, l, n, i) {
      switch (e) {
        case "children":
          typeof l == "string"
            ? a === "body" || (a === "textarea" && l === "") || hl(t, l)
            : (typeof l == "number" || typeof l == "bigint") &&
              a !== "body" &&
              hl(t, "" + l);
          break;
        case "className":
          li(t, "class", l);
          break;
        case "tabIndex":
          li(t, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          li(t, e, l);
          break;
        case "style":
          ns(t, l, i);
          break;
        case "data":
          if (a !== "object") {
            li(t, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (a !== "a" || e !== "href")) {
            t.removeAttribute(e);
            break;
          }
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "symbol" ||
            typeof l == "boolean"
          ) {
            t.removeAttribute(e);
            break;
          }
          ((l = wi("" + l)), t.setAttribute(e, l));
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            t.setAttribute(
              e,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof i == "function" &&
              (e === "formAction"
                ? (a !== "input" && L(t, a, "name", n.name, n, null),
                  L(t, a, "formEncType", n.formEncType, n, null),
                  L(t, a, "formMethod", n.formMethod, n, null),
                  L(t, a, "formTarget", n.formTarget, n, null))
                : (L(t, a, "encType", n.encType, n, null),
                  L(t, a, "method", n.method, n, null),
                  L(t, a, "target", n.target, n, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            t.removeAttribute(e);
            break;
          }
          ((l = wi("" + l)), t.setAttribute(e, l));
          break;
        case "onClick":
          l != null && (t.onclick = Ma);
          break;
        case "onScroll":
          l != null && R("scroll", t);
          break;
        case "onScrollEnd":
          l != null && R("scrollend", t);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(x(61));
            if (((e = l.__html), e != null)) {
              if (n.children != null) throw Error(x(60));
              t.innerHTML = e;
            }
          }
          break;
        case "multiple":
          t.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          t.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "boolean" ||
            typeof l == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((e = wi("" + l)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(e, "" + l)
            : t.removeAttribute(e);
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
          l && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(e, "")
            : t.removeAttribute(e);
          break;
        case "capture":
        case "download":
          l === !0
            ? t.setAttribute(e, "")
            : l !== !1 &&
                l != null &&
                typeof l != "function" &&
                typeof l != "symbol"
              ? t.setAttribute(e, l)
              : t.removeAttribute(e);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
            ? t.setAttribute(e, l)
            : t.removeAttribute(e);
          break;
        case "rowSpan":
        case "start":
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          isNaN(l)
            ? t.removeAttribute(e)
            : t.setAttribute(e, l);
          break;
        case "popover":
          (R("beforetoggle", t), R("toggle", t), gi(t, "popover", l));
          break;
        case "xlinkActuate":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          wa(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          wa(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          wa(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          wa(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          gi(t, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < e.length) ||
            (e[0] !== "o" && e[0] !== "O") ||
            (e[1] !== "n" && e[1] !== "N")) &&
            ((e = up.get(e) || e), gi(t, e, l));
      }
    }
    function po(t, a, e, l, n, i) {
      switch (e) {
        case "style":
          ns(t, l, i);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(x(61));
            if (((e = l.__html), e != null)) {
              if (n.children != null) throw Error(x(60));
              t.innerHTML = e;
            }
          }
          break;
        case "children":
          typeof l == "string"
            ? hl(t, l)
            : (typeof l == "number" || typeof l == "bigint") && hl(t, "" + l);
          break;
        case "onScroll":
          l != null && R("scroll", t);
          break;
        case "onScrollEnd":
          l != null && R("scrollend", t);
          break;
        case "onClick":
          l != null && (t.onclick = Ma);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!_r.hasOwnProperty(e))
            t: {
              if (
                e[0] === "o" &&
                e[1] === "n" &&
                ((n = e.endsWith("Capture")),
                (a = e.slice(2, n ? e.length - 7 : void 0)),
                (i = t[Dt] || null),
                (i = i != null ? i[e] : null),
                typeof i == "function" && t.removeEventListener(a, i, n),
                typeof l == "function")
              ) {
                (typeof i != "function" &&
                  i !== null &&
                  (e in t
                    ? (t[e] = null)
                    : t.hasAttribute(e) && t.removeAttribute(e)),
                  t.addEventListener(a, l, n));
                break t;
              }
              e in t
                ? (t[e] = l)
                : l === !0
                  ? t.setAttribute(e, "")
                  : gi(t, e, l);
            }
      }
    }
    function At(t, a, e) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (R("error", t), R("load", t));
          var l = !1,
            n = !1,
            i;
          for (i in e)
            if (e.hasOwnProperty(i)) {
              var u = e[i];
              if (u != null)
                switch (i) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    n = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(x(137, a));
                  default:
                    L(t, a, i, u, e, null);
                }
            }
          (n && L(t, a, "srcSet", e.srcSet, e, null),
            l && L(t, a, "src", e.src, e, null));
          return;
        case "input":
          R("invalid", t);
          var c = (i = u = n = null),
            o = null,
            b = null;
          for (l in e)
            if (e.hasOwnProperty(l)) {
              var m = e[l];
              if (m != null)
                switch (l) {
                  case "name":
                    n = m;
                    break;
                  case "type":
                    u = m;
                    break;
                  case "checked":
                    o = m;
                    break;
                  case "defaultChecked":
                    b = m;
                    break;
                  case "value":
                    i = m;
                    break;
                  case "defaultValue":
                    c = m;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (m != null) throw Error(x(137, a));
                    break;
                  default:
                    L(t, a, l, m, e, null);
                }
            }
          as(t, i, c, o, b, u, n, !1);
          return;
        case "select":
          (R("invalid", t), (l = u = i = null));
          for (n in e)
            if (e.hasOwnProperty(n) && ((c = e[n]), c != null))
              switch (n) {
                case "value":
                  i = c;
                  break;
                case "defaultValue":
                  u = c;
                  break;
                case "multiple":
                  l = c;
                default:
                  L(t, a, n, c, e, null);
              }
          ((a = i),
            (e = u),
            (t.multiple = !!l),
            a != null ? ol(t, !!l, a, !1) : e != null && ol(t, !!l, e, !0));
          return;
        case "textarea":
          (R("invalid", t), (i = n = l = null));
          for (u in e)
            if (e.hasOwnProperty(u) && ((c = e[u]), c != null))
              switch (u) {
                case "value":
                  l = c;
                  break;
                case "defaultValue":
                  n = c;
                  break;
                case "children":
                  i = c;
                  break;
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(x(91));
                  break;
                default:
                  L(t, a, u, c, e, null);
              }
          ls(t, l, n, i);
          return;
        case "option":
          for (o in e)
            if (e.hasOwnProperty(o) && ((l = e[o]), l != null))
              switch (o) {
                case "selected":
                  t.selected =
                    l && typeof l != "function" && typeof l != "symbol";
                  break;
                default:
                  L(t, a, o, l, e, null);
              }
          return;
        case "dialog":
          (R("beforetoggle", t), R("toggle", t), R("cancel", t), R("close", t));
          break;
        case "iframe":
        case "object":
          R("load", t);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Nn.length; l++) R(Nn[l], t);
          break;
        case "image":
          (R("error", t), R("load", t));
          break;
        case "details":
          R("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (R("error", t), R("load", t));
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
          for (b in e)
            if (e.hasOwnProperty(b) && ((l = e[b]), l != null))
              switch (b) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(x(137, a));
                default:
                  L(t, a, b, l, e, null);
              }
          return;
        default:
          if (Co(a)) {
            for (m in e)
              e.hasOwnProperty(m) &&
                ((l = e[m]), l !== void 0 && po(t, a, m, l, e, void 0));
            return;
          }
      }
      for (c in e)
        e.hasOwnProperty(c) &&
          ((l = e[c]), l != null && L(t, a, c, l, e, null));
    }
    function Hm(t, a, e, l) {
      switch (a) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var n = null,
            i = null,
            u = null,
            c = null,
            o = null,
            b = null,
            m = null;
          for (h in e) {
            var g = e[h];
            if (e.hasOwnProperty(h) && g != null)
              switch (h) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  o = g;
                default:
                  l.hasOwnProperty(h) || L(t, a, h, null, l, g);
              }
          }
          for (var s in l) {
            var h = l[s];
            if (((g = e[s]), l.hasOwnProperty(s) && (h != null || g != null)))
              switch (s) {
                case "type":
                  i = h;
                  break;
                case "name":
                  n = h;
                  break;
                case "checked":
                  b = h;
                  break;
                case "defaultChecked":
                  m = h;
                  break;
                case "value":
                  u = h;
                  break;
                case "defaultValue":
                  c = h;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(x(137, a));
                  break;
                default:
                  h !== g && L(t, a, s, h, l, g);
              }
          }
          jc(t, u, c, o, b, m, i, n);
          return;
        case "select":
          h = u = c = s = null;
          for (i in e)
            if (((o = e[i]), e.hasOwnProperty(i) && o != null))
              switch (i) {
                case "value":
                  break;
                case "multiple":
                  h = o;
                default:
                  l.hasOwnProperty(i) || L(t, a, i, null, l, o);
              }
          for (n in l)
            if (
              ((i = l[n]),
              (o = e[n]),
              l.hasOwnProperty(n) && (i != null || o != null))
            )
              switch (n) {
                case "value":
                  s = i;
                  break;
                case "defaultValue":
                  c = i;
                  break;
                case "multiple":
                  u = i;
                default:
                  i !== o && L(t, a, n, i, l, o);
              }
          ((a = c),
            (e = u),
            (l = h),
            s != null
              ? ol(t, !!e, s, !1)
              : !!l != !!e &&
                (a != null ? ol(t, !!e, a, !0) : ol(t, !!e, e ? [] : "", !1)));
          return;
        case "textarea":
          h = s = null;
          for (c in e)
            if (
              ((n = e[c]),
              e.hasOwnProperty(c) && n != null && !l.hasOwnProperty(c))
            )
              switch (c) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  L(t, a, c, null, l, n);
              }
          for (u in l)
            if (
              ((n = l[u]),
              (i = e[u]),
              l.hasOwnProperty(u) && (n != null || i != null))
            )
              switch (u) {
                case "value":
                  s = n;
                  break;
                case "defaultValue":
                  h = n;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(x(91));
                  break;
                default:
                  n !== i && L(t, a, u, n, l, i);
              }
          es(t, s, h);
          return;
        case "option":
          for (var v in e)
            if (
              ((s = e[v]),
              e.hasOwnProperty(v) && s != null && !l.hasOwnProperty(v))
            )
              switch (v) {
                case "selected":
                  t.selected = !1;
                  break;
                default:
                  L(t, a, v, null, l, s);
              }
          for (o in l)
            if (
              ((s = l[o]),
              (h = e[o]),
              l.hasOwnProperty(o) && s !== h && (s != null || h != null))
            )
              switch (o) {
                case "selected":
                  t.selected =
                    s && typeof s != "function" && typeof s != "symbol";
                  break;
                default:
                  L(t, a, o, s, l, h);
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
          for (var A in e)
            ((s = e[A]),
              e.hasOwnProperty(A) &&
                s != null &&
                !l.hasOwnProperty(A) &&
                L(t, a, A, null, l, s));
          for (b in l)
            if (
              ((s = l[b]),
              (h = e[b]),
              l.hasOwnProperty(b) && s !== h && (s != null || h != null))
            )
              switch (b) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (s != null) throw Error(x(137, a));
                  break;
                default:
                  L(t, a, b, s, l, h);
              }
          return;
        default:
          if (Co(a)) {
            for (var C in e)
              ((s = e[C]),
                e.hasOwnProperty(C) &&
                  s !== void 0 &&
                  !l.hasOwnProperty(C) &&
                  po(t, a, C, void 0, l, s));
            for (m in l)
              ((s = l[m]),
                (h = e[m]),
                !l.hasOwnProperty(m) ||
                  s === h ||
                  (s === void 0 && h === void 0) ||
                  po(t, a, m, s, l, h));
            return;
          }
      }
      for (var r in e)
        ((s = e[r]),
          e.hasOwnProperty(r) &&
            s != null &&
            !l.hasOwnProperty(r) &&
            L(t, a, r, null, l, s));
      for (g in l)
        ((s = l[g]),
          (h = e[g]),
          !l.hasOwnProperty(g) ||
            s === h ||
            (s == null && h == null) ||
            L(t, a, g, s, l, h));
    }
    function wr(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function Um() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, a = 0, e = performance.getEntriesByType("resource"), l = 0;
          l < e.length;
          l++
        ) {
          var n = e[l],
            i = n.transferSize,
            u = n.initiatorType,
            c = n.duration;
          if (i && c && wr(u)) {
            for (u = 0, c = n.responseEnd, l += 1; l < e.length; l++) {
              var o = e[l],
                b = o.startTime;
              if (b > c) break;
              var m = o.transferSize,
                g = o.initiatorType;
              m &&
                wr(g) &&
                ((o = o.responseEnd),
                (u += m * (o < c ? 1 : (c - b) / (o - b))));
            }
            if ((--l, (a += (8 * (i + u)) / (n.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return a / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var mo = null,
      ho = null;
    function au(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function xr(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function ob(t, a) {
      if (t === 0)
        switch (a) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && a === "foreignObject" ? 0 : t;
    }
    function go(t, a) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof a.children == "string" ||
        typeof a.children == "number" ||
        typeof a.children == "bigint" ||
        (typeof a.dangerouslySetInnerHTML == "object" &&
          a.dangerouslySetInnerHTML !== null &&
          a.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Mc = null;
    function Bm() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === Mc
          ? !1
          : ((Mc = t), !0)
        : ((Mc = null), !1);
    }
    var fb = typeof setTimeout == "function" ? setTimeout : void 0,
      Dm = typeof clearTimeout == "function" ? clearTimeout : void 0,
      yr = typeof Promise == "function" ? Promise : void 0,
      Rm =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof yr < "u"
            ? function (t) {
                return yr.resolve(null).then(t).catch(Xm);
              }
            : fb;
    function Xm(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function be(t) {
      return t === "head";
    }
    function vr(t, a) {
      var e = a,
        l = 0;
      do {
        var n = e.nextSibling;
        if ((t.removeChild(e), n && n.nodeType === 8))
          if (((e = n.data), e === "/$" || e === "/&")) {
            if (l === 0) {
              (t.removeChild(n), Al(a));
              return;
            }
            l--;
          } else if (
            e === "$" ||
            e === "$?" ||
            e === "$~" ||
            e === "$!" ||
            e === "&"
          )
            l++;
          else if (e === "html") mn(t.ownerDocument.documentElement);
          else if (e === "head") {
            ((e = t.ownerDocument.head), mn(e));
            for (var i = e.firstChild; i;) {
              var u = i.nextSibling,
                c = i.nodeName;
              (i[Dn] ||
                c === "SCRIPT" ||
                c === "STYLE" ||
                (c === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
                e.removeChild(i),
                (i = u));
            }
          } else e === "body" && mn(t.ownerDocument.body);
        e = n;
      } while (e);
      Al(a);
    }
    function zr(t, a) {
      var e = t;
      t = 0;
      do {
        var l = e.nextSibling;
        if (
          (e.nodeType === 1
            ? a
              ? ((e._stashedDisplay = e.style.display),
                (e.style.display = "none"))
              : ((e.style.display = e._stashedDisplay || ""),
                e.getAttribute("style") === "" && e.removeAttribute("style"))
            : e.nodeType === 3 &&
              (a
                ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
                : (e.nodeValue = e._stashedText || "")),
          l && l.nodeType === 8)
        )
          if (((e = l.data), e === "/$")) {
            if (t === 0) break;
            t--;
          } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || t++;
        e = l;
      } while (e);
    }
    function wo(t) {
      var a = t.firstChild;
      for (a && a.nodeType === 10 && (a = a.nextSibling); a;) {
        var e = a;
        switch (((a = a.nextSibling), e.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (wo(e), Oo(e));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (e.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(e);
      }
    }
    function Ym(t, a, e, l) {
      for (; t.nodeType === 1;) {
        var n = e;
        if (t.nodeName.toLowerCase() !== a.toLowerCase()) {
          if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (l) {
          if (!t[Dn])
            switch (a) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((i = t.getAttribute("rel")),
                  i === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  i !== n.rel ||
                  t.getAttribute("href") !==
                    (n.href == null || n.href === "" ? null : n.href) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin) ||
                  t.getAttribute("title") !== (n.title == null ? null : n.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((i = t.getAttribute("src")),
                  (i !== (n.src == null ? null : n.src) ||
                    t.getAttribute("type") !==
                      (n.type == null ? null : n.type) ||
                    t.getAttribute("crossorigin") !==
                      (n.crossOrigin == null ? null : n.crossOrigin)) &&
                    i &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (a === "input" && t.type === "hidden") {
          var i = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && t.getAttribute("name") === i) return t;
        } else return t;
        if (((t = aa(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function jm(t, a, e) {
      if (a === "") return null;
      for (; t.nodeType !== 3;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = aa(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function db(t, a) {
      for (; t.nodeType !== 8;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !a) ||
          ((t = aa(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function xo(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function yo(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function Vm(t, a) {
      var e = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = a;
      else if (t.data !== "$?" || e.readyState !== "loading") a();
      else {
        var l = function () {
          (a(), e.removeEventListener("DOMContentLoaded", l));
        };
        (e.addEventListener("DOMContentLoaded", l), (t._reactRetry = l));
      }
    }
    function aa(t) {
      for (; t != null; t = t.nextSibling) {
        var a = t.nodeType;
        if (a === 1 || a === 3) break;
        if (a === 8) {
          if (
            ((a = t.data),
            a === "$" ||
              a === "$!" ||
              a === "$?" ||
              a === "$~" ||
              a === "&" ||
              a === "F!" ||
              a === "F")
          )
            break;
          if (a === "/$" || a === "/&") return null;
        }
      }
      return t;
    }
    var vo = null;
    function Sr(t) {
      t = t.nextSibling;
      for (var a = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (e === "/$" || e === "/&") {
            if (a === 0) return aa(t.nextSibling);
            a--;
          } else
            (e !== "$" &&
              e !== "$!" &&
              e !== "$?" &&
              e !== "$~" &&
              e !== "&") ||
              a++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function Ar(t) {
      t = t.previousSibling;
      for (var a = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (
            e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&"
          ) {
            if (a === 0) return t;
            a--;
          } else (e !== "/$" && e !== "/&") || a++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function rb(t, a, e) {
      switch (((a = au(e)), t)) {
        case "html":
          if (((t = a.documentElement), !t)) throw Error(x(452));
          return t;
        case "head":
          if (((t = a.head), !t)) throw Error(x(453));
          return t;
        case "body":
          if (((t = a.body), !t)) throw Error(x(454));
          return t;
        default:
          throw Error(x(451));
      }
    }
    function mn(t) {
      for (var a = t.attributes; a.length;) t.removeAttributeNode(a[0]);
      Oo(t);
    }
    var ea = new Map(),
      Nr = new Set();
    function eu(t) {
      return typeof t.getRootNode == "function"
        ? t.getRootNode()
        : t.nodeType === 9
          ? t
          : t.ownerDocument;
    }
    var Xa = q.d;
    q.d = { f: qm, r: Gm, D: km, C: Qm, L: Lm, m: Zm, X: Km, S: Jm, M: Wm };
    function qm() {
      var t = Xa.f(),
        a = xu();
      return t || a;
    }
    function Gm(t) {
      var a = Ml(t);
      a !== null && a.tag === 5 && a.type === "form" ? n0(a) : Xa.r(t);
    }
    var Cl = typeof document > "u" ? null : document;
    function sb(t, a, e) {
      var l = Cl;
      if (l && typeof a == "string" && a) {
        var n = Pt(a);
        ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
          typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
          Nr.has(n) ||
            (Nr.add(n),
            (t = { rel: t, crossOrigin: e, href: a }),
            l.querySelector(n) === null &&
              ((a = l.createElement("link")),
              At(a, "link", t),
              wt(a),
              l.head.appendChild(a))));
      }
    }
    function km(t) {
      (Xa.D(t), sb("dns-prefetch", t, null));
    }
    function Qm(t, a) {
      (Xa.C(t, a), sb("preconnect", t, a));
    }
    function Lm(t, a, e) {
      Xa.L(t, a, e);
      var l = Cl;
      if (l && t && a) {
        var n = 'link[rel="preload"][as="' + Pt(a) + '"]';
        a === "image" && e && e.imageSrcSet
          ? ((n += '[imagesrcset="' + Pt(e.imageSrcSet) + '"]'),
            typeof e.imageSizes == "string" &&
              (n += '[imagesizes="' + Pt(e.imageSizes) + '"]'))
          : (n += '[href="' + Pt(t) + '"]');
        var i = n;
        switch (a) {
          case "style":
            i = Sl(t);
            break;
          case "script":
            i = Hl(t);
        }
        ea.has(i) ||
          ((t = P(
            {
              rel: "preload",
              href: a === "image" && e && e.imageSrcSet ? void 0 : t,
              as: a,
            },
            e,
          )),
          ea.set(i, t),
          l.querySelector(n) !== null ||
            (a === "style" && l.querySelector(qn(i))) ||
            (a === "script" && l.querySelector(Gn(i))) ||
            ((a = l.createElement("link")),
            At(a, "link", t),
            wt(a),
            l.head.appendChild(a)));
      }
    }
    function Zm(t, a) {
      Xa.m(t, a);
      var e = Cl;
      if (e && t) {
        var l = a && typeof a.as == "string" ? a.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            Pt(l) +
            '"][href="' +
            Pt(t) +
            '"]',
          i = n;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = Hl(t);
        }
        if (
          !ea.has(i) &&
          ((t = P({ rel: "modulepreload", href: t }, a)),
          ea.set(i, t),
          e.querySelector(n) === null)
        ) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (e.querySelector(Gn(i))) return;
          }
          ((l = e.createElement("link")),
            At(l, "link", t),
            wt(l),
            e.head.appendChild(l));
        }
      }
    }
    function Jm(t, a, e) {
      Xa.S(t, a, e);
      var l = Cl;
      if (l && t) {
        var n = cl(l).hoistableStyles,
          i = Sl(t);
        a = a || "default";
        var u = n.get(i);
        if (!u) {
          var c = { loading: 0, preload: null };
          if ((u = l.querySelector(qn(i)))) c.loading = 5;
          else {
            ((t = P({ rel: "stylesheet", href: t, "data-precedence": a }, e)),
              (e = ea.get(i)) && mf(t, e));
            var o = (u = l.createElement("link"));
            (wt(o),
              At(o, "link", t),
              (o._p = new Promise(function (b, m) {
                ((o.onload = b), (o.onerror = m));
              })),
              o.addEventListener("load", function () {
                c.loading |= 1;
              }),
              o.addEventListener("error", function () {
                c.loading |= 2;
              }),
              (c.loading |= 4),
              Ti(u, a, l));
          }
          ((u = { type: "stylesheet", instance: u, count: 1, state: c }),
            n.set(i, u));
        }
      }
    }
    function Km(t, a) {
      Xa.X(t, a);
      var e = Cl;
      if (e && t) {
        var l = cl(e).hoistableScripts,
          n = Hl(t),
          i = l.get(n);
        i ||
          ((i = e.querySelector(Gn(n))),
          i ||
            ((t = P({ src: t, async: !0 }, a)),
            (a = ea.get(n)) && hf(t, a),
            (i = e.createElement("script")),
            wt(i),
            At(i, "link", t),
            e.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(n, i));
      }
    }
    function Wm(t, a) {
      Xa.M(t, a);
      var e = Cl;
      if (e && t) {
        var l = cl(e).hoistableScripts,
          n = Hl(t),
          i = l.get(n);
        i ||
          ((i = e.querySelector(Gn(n))),
          i ||
            ((t = P({ src: t, async: !0, type: "module" }, a)),
            (a = ea.get(n)) && hf(t, a),
            (i = e.createElement("script")),
            wt(i),
            At(i, "link", t),
            e.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(n, i));
      }
    }
    function Mr(t, a, e, l) {
      var n = (n = $a.current) ? eu(n) : null;
      if (!n) throw Error(x(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof e.precedence == "string" && typeof e.href == "string"
            ? ((a = Sl(e.href)),
              (e = cl(n).hoistableStyles),
              (l = e.get(a)),
              l ||
                ((l = { type: "style", instance: null, count: 0, state: null }),
                e.set(a, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            e.rel === "stylesheet" &&
            typeof e.href == "string" &&
            typeof e.precedence == "string"
          ) {
            t = Sl(e.href);
            var i = cl(n).hoistableStyles,
              u = i.get(t);
            if (
              (u ||
                ((n = n.ownerDocument || n),
                (u = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                i.set(t, u),
                (i = n.querySelector(qn(t))) &&
                  !i._p &&
                  ((u.instance = i), (u.state.loading = 5)),
                ea.has(t) ||
                  ((e = {
                    rel: "preload",
                    as: "style",
                    href: e.href,
                    crossOrigin: e.crossOrigin,
                    integrity: e.integrity,
                    media: e.media,
                    hrefLang: e.hrefLang,
                    referrerPolicy: e.referrerPolicy,
                  }),
                  ea.set(t, e),
                  i || Fm(n, t, e, u.state))),
              a && l === null)
            )
              throw Error(x(528, ""));
            return u;
          }
          if (a && l !== null) throw Error(x(529, ""));
          return null;
        case "script":
          return (
            (a = e.async),
            (e = e.src),
            typeof e == "string" &&
            a &&
            typeof a != "function" &&
            typeof a != "symbol"
              ? ((a = Hl(e)),
                (e = cl(n).hoistableScripts),
                (l = e.get(a)),
                l ||
                  ((l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  e.set(a, l)),
                l)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(x(444, t));
      }
    }
    function Sl(t) {
      return 'href="' + Pt(t) + '"';
    }
    function qn(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function bb(t) {
      return P({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function Fm(t, a, e, l) {
      t.querySelector('link[rel="preload"][as="style"][' + a + "]")
        ? (l.loading = 1)
        : ((a = t.createElement("link")),
          (l.preload = a),
          a.addEventListener("load", function () {
            return (l.loading |= 1);
          }),
          a.addEventListener("error", function () {
            return (l.loading |= 2);
          }),
          At(a, "link", e),
          wt(a),
          t.head.appendChild(a));
    }
    function Hl(t) {
      return '[src="' + Pt(t) + '"]';
    }
    function Gn(t) {
      return "script[async]" + t;
    }
    function Er(t, a, e) {
      if ((a.count++, a.instance === null))
        switch (a.type) {
          case "style":
            var l = t.querySelector('style[data-href~="' + Pt(e.href) + '"]');
            if (l) return ((a.instance = l), wt(l), l);
            var n = P({}, e, {
              "data-href": e.href,
              "data-precedence": e.precedence,
              href: null,
              precedence: null,
            });
            return (
              (l = (t.ownerDocument || t).createElement("style")),
              wt(l),
              At(l, "style", n),
              Ti(l, e.precedence, t),
              (a.instance = l)
            );
          case "stylesheet":
            n = Sl(e.href);
            var i = t.querySelector(qn(n));
            if (i) return ((a.state.loading |= 4), (a.instance = i), wt(i), i);
            ((l = bb(e)),
              (n = ea.get(n)) && mf(l, n),
              (i = (t.ownerDocument || t).createElement("link")),
              wt(i));
            var u = i;
            return (
              (u._p = new Promise(function (c, o) {
                ((u.onload = c), (u.onerror = o));
              })),
              At(i, "link", l),
              (a.state.loading |= 4),
              Ti(i, e.precedence, t),
              (a.instance = i)
            );
          case "script":
            return (
              (i = Hl(e.src)),
              (n = t.querySelector(Gn(i)))
                ? ((a.instance = n), wt(n), n)
                : ((l = e),
                  (n = ea.get(i)) && ((l = P({}, e)), hf(l, n)),
                  (t = t.ownerDocument || t),
                  (n = t.createElement("script")),
                  wt(n),
                  At(n, "link", l),
                  t.head.appendChild(n),
                  (a.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(x(443, a.type));
        }
      else
        a.type === "stylesheet" &&
          (a.state.loading & 4) === 0 &&
          ((l = a.instance), (a.state.loading |= 4), Ti(l, e.precedence, t));
      return a.instance;
    }
    function Ti(t, a, e) {
      for (
        var l = e.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = l.length ? l[l.length - 1] : null,
          i = n,
          u = 0;
        u < l.length;
        u++
      ) {
        var c = l[u];
        if (c.dataset.precedence === a) i = c;
        else if (i !== n) break;
      }
      i
        ? i.parentNode.insertBefore(t, i.nextSibling)
        : ((a = e.nodeType === 9 ? e.head : e),
          a.insertBefore(t, a.firstChild));
    }
    function mf(t, a) {
      (t.crossOrigin == null && (t.crossOrigin = a.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = a.referrerPolicy),
        t.title == null && (t.title = a.title));
    }
    function hf(t, a) {
      (t.crossOrigin == null && (t.crossOrigin = a.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = a.referrerPolicy),
        t.integrity == null && (t.integrity = a.integrity));
    }
    var Oi = null;
    function Tr(t, a, e) {
      if (Oi === null) {
        var l = new Map(),
          n = (Oi = new Map());
        n.set(e, l);
      } else ((n = Oi), (l = n.get(e)), l || ((l = new Map()), n.set(e, l)));
      if (l.has(t)) return l;
      for (
        l.set(t, null), e = e.getElementsByTagName(t), n = 0;
        n < e.length;
        n++
      ) {
        var i = e[n];
        if (
          !(
            i[Dn] ||
            i[vt] ||
            (t === "link" && i.getAttribute("rel") === "stylesheet")
          ) &&
          i.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var u = i.getAttribute(a) || "";
          u = t + u;
          var c = l.get(u);
          c ? c.push(i) : l.set(u, [i]);
        }
      }
      return l;
    }
    function Or(t, a, e) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          e,
          a === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function Im(t, a, e) {
      if (e === 1 || a.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof a.precedence != "string" ||
            typeof a.href != "string" ||
            a.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof a.rel != "string" ||
            typeof a.href != "string" ||
            a.href === "" ||
            a.onLoad ||
            a.onError
          )
            break;
          switch (a.rel) {
            case "stylesheet":
              return (
                (t = a.disabled),
                typeof a.precedence == "string" && t == null
              );
            default:
              return !0;
          }
        case "script":
          if (
            a.async &&
            typeof a.async != "function" &&
            typeof a.async != "symbol" &&
            !a.onLoad &&
            !a.onError &&
            a.src &&
            typeof a.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function pb(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function Pm(t, a, e, l) {
      if (
        e.type === "stylesheet" &&
        (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
        (e.state.loading & 4) === 0
      ) {
        if (e.instance === null) {
          var n = Sl(l.href),
            i = a.querySelector(qn(n));
          if (i) {
            ((a = i._p),
              a !== null &&
                typeof a == "object" &&
                typeof a.then == "function" &&
                (t.count++, (t = lu.bind(t)), a.then(t, t)),
              (e.state.loading |= 4),
              (e.instance = i),
              wt(i));
            return;
          }
          ((i = a.ownerDocument || a),
            (l = bb(l)),
            (n = ea.get(n)) && mf(l, n),
            (i = i.createElement("link")),
            wt(i));
          var u = i;
          ((u._p = new Promise(function (c, o) {
            ((u.onload = c), (u.onerror = o));
          })),
            At(i, "link", l),
            (e.instance = i));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(e, a),
          (a = e.state.preload) &&
            (e.state.loading & 3) === 0 &&
            (t.count++,
            (e = lu.bind(t)),
            a.addEventListener("load", e),
            a.addEventListener("error", e)));
      }
    }
    var Ec = 0;
    function _m(t, a) {
      return (
        t.stylesheets && t.count === 0 && Ci(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (e) {
              var l = setTimeout(function () {
                if ((t.stylesheets && Ci(t, t.stylesheets), t.unsuspend)) {
                  var i = t.unsuspend;
                  ((t.unsuspend = null), i());
                }
              }, 6e4 + a);
              0 < t.imgBytes && Ec === 0 && (Ec = 62500 * Um());
              var n = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && Ci(t, t.stylesheets), t.unsuspend))
                  ) {
                    var i = t.unsuspend;
                    ((t.unsuspend = null), i());
                  }
                },
                (t.imgBytes > Ec ? 50 : 800) + a,
              );
              return (
                (t.unsuspend = e),
                function () {
                  ((t.unsuspend = null), clearTimeout(l), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function lu() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Ci(this, this.stylesheets);
        else if (this.unsuspend) {
          var t = this.unsuspend;
          ((this.unsuspend = null), t());
        }
      }
    }
    var nu = null;
    function Ci(t, a) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (nu = new Map()),
          a.forEach($m, t),
          (nu = null),
          lu.call(t)));
    }
    function $m(t, a) {
      if (!(a.state.loading & 4)) {
        var e = nu.get(t);
        if (e) var l = e.get(null);
        else {
          ((e = new Map()), nu.set(t, e));
          for (
            var n = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              i = 0;
            i < n.length;
            i++
          ) {
            var u = n[i];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") &&
              (e.set(u.dataset.precedence, u), (l = u));
          }
          l && e.set(null, l);
        }
        ((n = a.instance),
          (u = n.getAttribute("data-precedence")),
          (i = e.get(u) || l),
          i === l && e.set(null, n),
          e.set(u, n),
          this.count++,
          (l = lu.bind(this)),
          n.addEventListener("load", l),
          n.addEventListener("error", l),
          i
            ? i.parentNode.insertBefore(n, i.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(n, t.firstChild)),
          (a.state.loading |= 4));
      }
    }
    var En = {
      $$typeof: Na,
      Provider: null,
      Consumer: null,
      _currentValue: ve,
      _currentValue2: ve,
      _threadCount: 0,
    };
    function th(t, a, e, l, n, i, u, c, o) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = $u(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = $u(0)),
        (this.hiddenUpdates = $u(null)),
        (this.identifierPrefix = l),
        (this.onUncaughtError = n),
        (this.onCaughtError = i),
        (this.onRecoverableError = u),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = o),
        (this.incompleteTransitions = new Map()));
    }
    function mb(t, a, e, l, n, i, u, c, o, b, m, g) {
      return (
        (t = new th(t, a, e, u, o, b, m, g, c)),
        (a = 1),
        i === !0 && (a |= 24),
        (i = jt(3, null, null, a)),
        (t.current = i),
        (i.stateNode = t),
        (a = Go()),
        a.refCount++,
        (t.pooledCache = a),
        a.refCount++,
        (i.memoizedState = { element: l, isDehydrated: e, cache: a }),
        Lo(i),
        t
      );
    }
    function hb(t) {
      return t ? ((t = ll), t) : ll;
    }
    function gb(t, a, e, l, n, i) {
      ((n = hb(n)),
        l.context === null ? (l.context = n) : (l.pendingContext = n),
        (l = ae(a)),
        (l.payload = { element: e }),
        (i = i === void 0 ? null : i),
        i !== null && (l.callback = i),
        (e = ee(t, l, a)),
        e !== null && (Bt(e, t, a), cn(e, t, a)));
    }
    function Cr(t, a) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var e = t.retryLane;
        t.retryLane = e !== 0 && e < a ? e : a;
      }
    }
    function gf(t, a) {
      (Cr(t, a), (t = t.alternate) && Cr(t, a));
    }
    function wb(t) {
      if (t.tag === 13 || t.tag === 31) {
        var a = De(t, 67108864);
        (a !== null && Bt(a, t, 67108864), gf(t, 67108864));
      }
    }
    function Hr(t) {
      if (t.tag === 13 || t.tag === 31) {
        var a = Qt();
        a = Eo(a);
        var e = De(t, a);
        (e !== null && Bt(e, t, a), gf(t, a));
      }
    }
    var iu = !0;
    function ah(t, a, e, l) {
      var n = N.T;
      N.T = null;
      var i = q.p;
      try {
        ((q.p = 2), wf(t, a, e, l));
      } finally {
        ((q.p = i), (N.T = n));
      }
    }
    function eh(t, a, e, l) {
      var n = N.T;
      N.T = null;
      var i = q.p;
      try {
        ((q.p = 8), wf(t, a, e, l));
      } finally {
        ((q.p = i), (N.T = n));
      }
    }
    function wf(t, a, e, l) {
      if (iu) {
        var n = zo(l);
        if (n === null) (Nc(t, a, l, uu, e), Ur(t, l));
        else if (nh(n, t, a, e, l)) l.stopPropagation();
        else if ((Ur(t, l), a & 4 && -1 < lh.indexOf(t))) {
          for (; n !== null;) {
            var i = Ml(n);
            if (i !== null)
              switch (i.tag) {
                case 3:
                  if (
                    ((i = i.stateNode), i.current.memoizedState.isDehydrated)
                  ) {
                    var u = we(i.pendingLanes);
                    if (u !== 0) {
                      var c = i;
                      for (c.pendingLanes |= 2, c.entangledLanes |= 2; u;) {
                        var o = 1 << (31 - kt(u));
                        ((c.entanglements[1] |= o), (u &= ~o));
                      }
                      (pa(i), (V & 6) === 0 && ((Fi = qt() + 500), Vn(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((c = De(i, 2)), c !== null && Bt(c, i, 2), xu(), gf(i, 2));
              }
            if (((i = zo(l)), i === null && Nc(t, a, l, uu, e), i === n)) break;
            n = i;
          }
          n !== null && l.stopPropagation();
        } else Nc(t, a, l, null, e);
      }
    }
    function zo(t) {
      return ((t = Ho(t)), xf(t));
    }
    var uu = null;
    function xf(t) {
      if (((uu = null), (t = Pe(t)), t !== null)) {
        var a = Cn(t);
        if (a === null) t = null;
        else {
          var e = a.tag;
          if (e === 13) {
            if (((t = jr(a)), t !== null)) return t;
            t = null;
          } else if (e === 31) {
            if (((t = Vr(a)), t !== null)) return t;
            t = null;
          } else if (e === 3) {
            if (a.stateNode.current.memoizedState.isDehydrated)
              return a.tag === 3 ? a.stateNode.containerInfo : null;
            t = null;
          } else a !== t && (t = null);
        }
      }
      return ((uu = t), null);
    }
    function xb(t) {
      switch (t) {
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
        case "selectstart":
          return 2;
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
        case "pointerleave":
          return 8;
        case "message":
          switch (L1()) {
            case Qr:
              return 2;
            case Lr:
              return 8;
            case Ri:
            case Z1:
              return 32;
            case Zr:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var So = !1,
      ie = null,
      ue = null,
      ce = null,
      Tn = new Map(),
      On = new Map(),
      Ka = [],
      lh =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Ur(t, a) {
      switch (t) {
        case "focusin":
        case "focusout":
          ie = null;
          break;
        case "dragenter":
        case "dragleave":
          ue = null;
          break;
        case "mouseover":
        case "mouseout":
          ce = null;
          break;
        case "pointerover":
        case "pointerout":
          Tn.delete(a.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          On.delete(a.pointerId);
      }
    }
    function Fl(t, a, e, l, n, i) {
      return t === null || t.nativeEvent !== i
        ? ((t = {
            blockedOn: a,
            domEventName: e,
            eventSystemFlags: l,
            nativeEvent: i,
            targetContainers: [n],
          }),
          a !== null && ((a = Ml(a)), a !== null && wb(a)),
          t)
        : ((t.eventSystemFlags |= l),
          (a = t.targetContainers),
          n !== null && a.indexOf(n) === -1 && a.push(n),
          t);
    }
    function nh(t, a, e, l, n) {
      switch (a) {
        case "focusin":
          return ((ie = Fl(ie, t, a, e, l, n)), !0);
        case "dragenter":
          return ((ue = Fl(ue, t, a, e, l, n)), !0);
        case "mouseover":
          return ((ce = Fl(ce, t, a, e, l, n)), !0);
        case "pointerover":
          var i = n.pointerId;
          return (Tn.set(i, Fl(Tn.get(i) || null, t, a, e, l, n)), !0);
        case "gotpointercapture":
          return (
            (i = n.pointerId),
            On.set(i, Fl(On.get(i) || null, t, a, e, l, n)),
            !0
          );
      }
      return !1;
    }
    function yb(t) {
      var a = Pe(t.target);
      if (a !== null) {
        var e = Cn(a);
        if (e !== null) {
          if (((a = e.tag), a === 13)) {
            if (((a = jr(e)), a !== null)) {
              ((t.blockedOn = a),
                md(t.priority, function () {
                  Hr(e);
                }));
              return;
            }
          } else if (a === 31) {
            if (((a = Vr(e)), a !== null)) {
              ((t.blockedOn = a),
                md(t.priority, function () {
                  Hr(e);
                }));
              return;
            }
          } else if (
            a === 3 &&
            e.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Hi(t) {
      if (t.blockedOn !== null) return !1;
      for (var a = t.targetContainers; 0 < a.length;) {
        var e = zo(t.nativeEvent);
        if (e === null) {
          e = t.nativeEvent;
          var l = new e.constructor(e.type, e);
          ((qc = l), e.target.dispatchEvent(l), (qc = null));
        } else return ((a = Ml(e)), a !== null && wb(a), (t.blockedOn = e), !1);
        a.shift();
      }
      return !0;
    }
    function Br(t, a, e) {
      Hi(t) && e.delete(a);
    }
    function ih() {
      ((So = !1),
        ie !== null && Hi(ie) && (ie = null),
        ue !== null && Hi(ue) && (ue = null),
        ce !== null && Hi(ce) && (ce = null),
        Tn.forEach(Br),
        On.forEach(Br));
    }
    function mi(t, a) {
      t.blockedOn === a &&
        ((t.blockedOn = null),
        So ||
          ((So = !0),
          mt.unstable_scheduleCallback(mt.unstable_NormalPriority, ih)));
    }
    var hi = null;
    function Dr(t) {
      hi !== t &&
        ((hi = t),
        mt.unstable_scheduleCallback(mt.unstable_NormalPriority, function () {
          hi === t && (hi = null);
          for (var a = 0; a < t.length; a += 3) {
            var e = t[a],
              l = t[a + 1],
              n = t[a + 2];
            if (typeof l != "function") {
              if (xf(l || e) === null) continue;
              break;
            }
            var i = Ml(e);
            i !== null &&
              (t.splice(a, 3),
              (a -= 3),
              eo(
                i,
                { pending: !0, data: n, method: e.method, action: l },
                l,
                n,
              ));
          }
        }));
    }
    function Al(t) {
      function a(o) {
        return mi(o, t);
      }
      (ie !== null && mi(ie, t),
        ue !== null && mi(ue, t),
        ce !== null && mi(ce, t),
        Tn.forEach(a),
        On.forEach(a));
      for (var e = 0; e < Ka.length; e++) {
        var l = Ka[e];
        l.blockedOn === t && (l.blockedOn = null);
      }
      for (; 0 < Ka.length && ((e = Ka[0]), e.blockedOn === null);)
        (yb(e), e.blockedOn === null && Ka.shift());
      if (((e = (t.ownerDocument || t).$$reactFormReplay), e != null))
        for (l = 0; l < e.length; l += 3) {
          var n = e[l],
            i = e[l + 1],
            u = n[Dt] || null;
          if (typeof i == "function") u || Dr(e);
          else if (u) {
            var c = null;
            if (i && i.hasAttribute("formAction")) {
              if (((n = i), (u = i[Dt] || null))) c = u.formAction;
              else if (xf(n) !== null) continue;
            } else c = u.action;
            (typeof c == "function"
              ? (e[l + 1] = c)
              : (e.splice(l, 3), (l -= 3)),
              Dr(e));
          }
        }
    }
    function vb() {
      function t(i) {
        i.canIntercept &&
          i.info === "react-transition" &&
          i.intercept({
            handler: function () {
              return new Promise(function (u) {
                return (n = u);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function a() {
        (n !== null && (n(), (n = null)), l || setTimeout(e, 20));
      }
      function e() {
        if (!l && !navigation.transition) {
          var i = navigation.currentEntry;
          i &&
            i.url != null &&
            navigation.navigate(i.url, {
              state: i.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var l = !1,
          n = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", a),
          navigation.addEventListener("navigateerror", a),
          setTimeout(e, 100),
          function () {
            ((l = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", a),
              navigation.removeEventListener("navigateerror", a),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function yf(t) {
      this._internalRoot = t;
    }
    zu.prototype.render = yf.prototype.render = function (t) {
      var a = this._internalRoot;
      if (a === null) throw Error(x(409));
      var e = a.current,
        l = Qt();
      gb(e, l, t, a, null, null);
    };
    zu.prototype.unmount = yf.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var a = t.containerInfo;
        (gb(t.current, 2, null, t, null, null), xu(), (a[Nl] = null));
      }
    };
    function zu(t) {
      this._internalRoot = t;
    }
    zu.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var a = Ir();
        t = { blockedOn: null, target: t, priority: a };
        for (var e = 0; e < Ka.length && a !== 0 && a < Ka[e].priority; e++);
        (Ka.splice(e, 0, t), e === 0 && yb(t));
      }
    };
    var Rr = Xr.version;
    if (Rr !== "19.2.0") throw Error(x(527, Rr, "19.2.0"));
    q.findDOMNode = function (t) {
      var a = t._reactInternals;
      if (a === void 0)
        throw typeof t.render == "function"
          ? Error(x(188))
          : ((t = Object.keys(t).join(",")), Error(x(268, t)));
      return (
        (t = Y1(a)),
        (t = t !== null ? qr(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var uh = {
      bundleType: 0,
      version: "19.2.0",
      rendererPackageName: "react-dom",
      currentDispatcherRef: N,
      reconcilerVersion: "19.2.0",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Il = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Il.isDisabled && Il.supportsFiber)
    )
      try {
        ((Hn = Il.inject(uh)), (Gt = Il));
      } catch {}
    var Il;
    Su.createRoot = function (t, a) {
      if (!Yr(t)) throw Error(x(299));
      var e = !1,
        l = "",
        n = s0,
        i = b0,
        u = p0;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (e = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (n = a.onUncaughtError),
          a.onCaughtError !== void 0 && (i = a.onCaughtError),
          a.onRecoverableError !== void 0 && (u = a.onRecoverableError)),
        (a = mb(t, 1, !1, null, null, e, l, null, n, i, u, vb)),
        (t[Nl] = a.current),
        pf(t),
        new yf(a)
      );
    };
    Su.hydrateRoot = function (t, a, e) {
      if (!Yr(t)) throw Error(x(299));
      var l = !1,
        n = "",
        i = s0,
        u = b0,
        c = p0,
        o = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (i = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
          e.formState !== void 0 && (o = e.formState)),
        (a = mb(t, 1, !0, a, e ?? null, l, n, o, i, u, c, vb)),
        (a.context = hb(null)),
        (e = a.current),
        (l = Qt()),
        (l = Eo(l)),
        (n = ae(l)),
        (n.callback = null),
        ee(e, n, l),
        (e = l),
        (a.current.lanes = e),
        Bn(a, e),
        pa(a),
        (t[Nl] = a.current),
        pf(t),
        new zu(a)
      );
    };
    Su.version = "19.2.0";
  });
  var Nb = Va((Ah, Ab) => {
    "use strict";
    function Sb() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sb);
        } catch (t) {
          console.error(t);
        }
    }
    (Sb(), (Ab.exports = zb()));
  });
  var E = Kn(Ge()),
    Jb = Kn(Nb());
  var ch = Kn(Ge()),
    ht = window.WBEngine;
  if (!ht) throw new Error("WBEngine 尚未加载");
  var Mb = ht,
    Au = ht.WB_DEFAULT_CONFIG,
    vf = ht.WB_REST_MODES,
    Xe = ht.wbComputeMetrics,
    Eb = ht.wbLoadConfig,
    Tb = ht.wbNormalizeConfig,
    Ob = ht.wbValidateConfig,
    Cb = ht.wbDraftFromConfig,
    Hb = ht.wbConfigFromDraft,
    Ub = ht.wbSaveConfig,
    Ye = ht.wbFormatMoney,
    Bb = ht.wbMoneyParts,
    Db = ht.wbFormatDateCN,
    Oh = ht.wbClockText,
    Rb = ht.wbGetCoverage,
    Xb = ht.wbHolidaySyncTargetYear,
    Yb = ht.wbSyncNextYearHolidays,
    Ch = ht.wbGetDayInfo,
    jb = 100,
    je = 180,
    zf = 36,
    Sf = 1e8,
    Af = 50;
  function Ul(t) {
    return String(Math.max(0, Math.floor(Number(t) || 0))).padStart(2, "0");
  }
  function Bl(t, a, e) {
    return Math.min(e, Math.max(a, t));
  }
  function Qn(t, a) {
    let e = String(t ?? "")
        .replace(/\s+/g, " ")
        .trim(),
      l = Array.from(e);
    return (
      Number.isFinite(a) && l.length > a && (e = l.slice(0, a).join("")),
      e
    );
  }
  function kn(t) {
    let a = t instanceof Date ? t : new Date(t);
    return `${a.getFullYear()}-${Ul(a.getMonth() + 1)}-${Ul(a.getDate())}`;
  }
  function Ln(t) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(t || ""))) return !1;
    let [a, e, l] = t.split("-").map(Number),
      n = new Date(a, e - 1, l);
    return n.getFullYear() === a && n.getMonth() === e - 1 && n.getDate() === l;
  }
  function pe(t) {
    let a = /^(\d{1,2}):(\d{2})$/.exec(String(t || ""));
    if (!a) return null;
    let e = Number(a[1]),
      l = Number(a[2]);
    return e < 0 || e > 23 || l < 0 || l > 59 ? null : e * 60 + l;
  }
  function Nf(t) {
    let a = Math.max(0, Math.floor(Number(t) || 0));
    return {
      hours: Math.floor(a / 3600),
      minutes: Math.floor((a % 3600) / 60),
      seconds: a % 60,
    };
  }
  function Vb(t) {
    let a = Nf(t);
    return `${a.hours > 0 ? `${a.hours} 小时 ` : ""}${a.minutes} 分 ${Ul(a.seconds)} 秒`;
  }
  function Zn(t) {
    return (Math.max(0, Number(t) || 0) / 60).toFixed(2).replace(/\.?0+$/, "");
  }
  function Nu(t) {
    if (!Ln(t)) return t;
    let [, a, e] = t.split("-").map(Number);
    return `${a}月${e}日`;
  }
  function qb(t) {
    if (!t) return "";
    for (let a of Object.keys(t)) if (t[a]) return t[a];
    return "";
  }
  function Gb(t) {
    let a = Ln(t) ? t : kn(new Date()),
      [e, l, n] = a.split("-").map(Number),
      i = new Date(e, l - 1, n, 12, 0, 0),
      u = i.getDay() || 7;
    return (i.setDate(i.getDate() - (u - 1)), kn(i));
  }
  var wdb21FloatAll = ["salary", "offwork", "holiday"];
  function wdb21NormalizeFloatItems(t) {
    let a = Array.isArray(t) ? Array.from(new Set(t)) : [],
      e = wdb21FloatAll.filter((l) => a.includes(l));
    return e.length ? e : [...wdb21FloatAll];
  }
  function wdb21NormalizePreferences(t) {
    let a = t && typeof t === "object" ? t : {},
      e = Number(a.gameVolume);
    return {
      closeToTray: a.closeToTray !== !1,
      disableRemindersWhenHidden: a.disableRemindersWhenHidden === !0,
      floatItems: wdb21NormalizeFloatItems(a.floatItems),
      gameVolume: Number.isFinite(e)
        ? Math.max(0, Math.min(100, Math.round(e)))
        : 65,
      gameMuted: a.gameMuted === !0,
    };
  }
  function wdb21Pad2(t) {
    return String(Math.max(0, Math.floor(Number(t) || 0))).padStart(2, "0");
  }
  function wdb21Clock(t) {
    let a = Math.max(0, Math.floor(Number(t) || 0));
    return `${wdb21Pad2(Math.floor(a / 3600))}:${wdb21Pad2(Math.floor((a % 3600) / 60))}:${wdb21Pad2(a % 60)}`;
  }
  function wdb21MoyeText(t) {
    return wdb21Clock(Math.floor(Math.max(0, Number(t) || 0) / 1000));
  }
  var st = Kn(Ge());
  var f = st.default.createElement,
    kb = {
      gear: [
        ["circle", { cx: 12, cy: 12, r: 3 }],
        [
          "path",
          {
            d: "M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1.03-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1.03Z",
          },
        ],
      ],
      chevron: [["path", { d: "m6 9 6 6 6-6" }]],
      "chevron-right": [["path", { d: "m9 6 6 6-6 6" }]],
      "arrow-left": [["path", { d: "m12 19-7-7 7-7M19 12H5" }]],
      x: [["path", { d: "M18 6 6 18M6 6l12 12" }]],
      plus: [["path", { d: "M12 5v14M5 12h14" }]],
      minus: [["path", { d: "M5 12h14" }]],
      zap: [
        [
          "path",
          {
            d: "M13.1 2.2 4.7 13.1h5.7L8.2 21.8 19.3 9.7h-5.8l-.4-7.5Z",
            fill: "currentColor",
            stroke: "none",
          },
        ],
      ],
      sparkles: [
        [
          "path",
          {
            d: "m11.5 3 1.8 4.9 4.9 1.8-4.9 1.8-1.8 4.9-1.8-4.9-4.9-1.8 4.9-1.8L11.5 3Z",
            fill: "currentColor",
            stroke: "none",
          },
        ],
        [
          "path",
          {
            d: "m19 15 .7 1.9 1.9.7-1.9.7L19 20.2l-.7-1.9-1.9-.7 1.9-.7L19 15Z",
            fill: "currentColor",
            stroke: "none",
          },
        ],
      ],
      calendar: [
        ["rect", { x: 3, y: 5, width: 18, height: 16, rx: 3.2 }],
        ["path", { d: "M16 3v4M8 3v4M3 10.5h18" }],
        [
          "path",
          { d: "M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 17.8h.01M12 17.8h.01" },
        ],
      ],
      bowl: [
        ["path", { d: "M4 12.2h16a8 8 0 0 1-16 0ZM8.5 20h7" }],
        [
          "path",
          {
            d: "M8 5c0 1 1.2 1.3 1.2 2.6M12 4c0 1 1.2 1.3 1.2 2.6M16 5c0 1 1.2 1.3 1.2 2.6",
          },
        ],
      ],
      door: [
        ["path", { d: "M10 17l5-5-5-5M15 12H3" }],
        ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }],
      ],
      wallet: [
        [
          "path",
          { d: "M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v3" },
        ],
        ["path", { d: "M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3" }],
        ["path", { d: "M21 12h-5a2.5 2.5 0 0 0 0 5h5v-5Z" }],
      ],
      bell: [
        [
          "path",
          { d: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" },
        ],
      ],
      clock: [
        ["circle", { cx: 12, cy: 12, r: 9 }],
        ["path", { d: "M12 7v5l3.2 2" }],
      ],
      check: [["path", { d: "m5 12 4.2 4.2L19 6.5" }]],
      trash: [
        [
          "path",
          { d: "M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13M10 11v5M14 11v5" },
        ],
      ],
      info: [
        ["circle", { cx: 12, cy: 12, r: 9 }],
        ["path", { d: "M12 11v5M12 8h.01" }],
      ],
      coin: [
        ["circle", { cx: 12, cy: 12, r: 9 }],
        ["path", { d: "M12 7v10M9 9.5 12 13l3-3.5M9 14h6" }],
      ],
      shield: [
        ["path", { d: "M12 3 5 6v5c0 4.6 3 8 7 10 4-2 7-5.4 7-10V6l-7-3Z" }],
        ["path", { d: "m9 12 2 2 4-4" }],
      ],
      refresh: [
        ["path", { d: "M20 11a8 8 0 0 0-14.7-4.4L3 9" }],
        ["path", { d: "M3 4v5h5" }],
        ["path", { d: "M4 13a8 8 0 0 0 14.7 4.4L21 15" }],
        ["path", { d: "M21 20v-5h-5" }],
      ],
    };
  function et({ name: t, size: a = 18, strokeWidth: e = 1.8 }) {
    let l = kb[t] || kb.info;
    return f(
      "svg",
      {
        className: "wdb-icon",
        viewBox: "0 0 24 24",
        width: a,
        height: a,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: e,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
      },
      l.map(([n, i], u) => f(n, { key: u, ...i })),
    );
  }
  function Mf({ large: t = !1 }) {
    return f(
      "span",
      {
        className: `wdb-app-badge${t ? " wdb-app-badge--large" : ""}`,
        "aria-hidden": "true",
      },
      f(et, { name: "zap", size: t ? 23 : 17 }),
    );
  }
  function oh(t) {
    return t === "working" || t === "afternoon"
      ? "working"
      : t === "lunch"
        ? "lunch"
        : t === "done"
          ? "done"
          : t === "holiday"
            ? "holiday"
            : t === "rest"
              ? "rest"
              : "before";
  }
  function fh(t) {
    let a = Math.max(0, Number(t) || 0);
    return Number.isInteger(a)
      ? `¥${String(a).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`
      : `¥${a
          .toFixed(2)
          .replace(/\.?0+$/, "")
          .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  }
  function Qb({ tone: t, icon: a, title: e, sec: l, main: n, hint: i }) {
    let u = l == null ? null : Nf(l),
      c = u ? `${e}，还有 ${Vb(l)}，${i}` : `${e}，${n}，${i}`;
    return f(
      "div",
      {
        className: `wdb-count-card wdb-count-card--${t}`,
        role: "group",
        "aria-label": c,
      },
      f(
        "div",
        { className: "wdb-count-head" },
        f(
          "span",
          { className: "wdb-count-icon" },
          f(et, { name: a, size: 17, strokeWidth: 1.9 }),
        ),
        f("span", { className: "wdb-count-title" }, e),
      ),
      u
        ? f(
            "div",
            { className: "wdb-duration", "aria-hidden": "true" },
            f("b", null, u.hours),
            f("small", null, "小时"),
            f("b", null, Ul(u.minutes)),
            f("small", null, "分"),
            f("b", null, Ul(u.seconds)),
            f("small", null, "秒"),
          )
        : f("div", { className: "wdb-count-rest", "aria-hidden": "true" }, n),
      f("div", { className: "wdb-count-hint", "aria-hidden": "true" }, i),
    );
  }
  function dh({ holiday: t }) {
    if (!t)
      return f(
        "div",
        { className: "wdb-holiday-strip" },
        f(
          "span",
          { className: "wdb-holiday-icon" },
          f(et, { name: "calendar", size: 21 }),
        ),
        f(
          "div",
          { className: "wdb-holiday-copy" },
          f("span", { className: "wdb-holiday-kicker" }, "下一个法定节假日"),
          f("strong", null, "暂无安排，可在设置里添加"),
        ),
        f(
          "div",
          { className: "wdb-holiday-days" },
          f("b", null, "—"),
          f("span", null, "天"),
        ),
      );
    let a = `距离下一个法定节假日「${t.name}」还有 ${t.days} 天`;
    return f(
      "div",
      {
        className: `wdb-holiday-strip${t.source === "fallback" ? " is-fallback" : ""}`,
        role: "group",
        "aria-label": a,
        title:
          t.source === "fallback"
            ? "内置日历覆盖 2025–2027 年；之后按元旦、劳动节、国庆节的固定日期提供参考，可在设置中补充。"
            : void 0,
      },
      f(
        "span",
        { className: "wdb-holiday-icon" },
        f(et, { name: "calendar", size: 21 }),
      ),
      f(
        "div",
        { className: "wdb-holiday-copy" },
        f(
          "span",
          { className: "wdb-holiday-kicker" },
          t.source === "custom" ? "下一个自定义假日" : "下一个法定节假日",
          t.days === 0 ? " · 今天" : "",
          t.source === "fallback" ? " · 固定日期参考" : "",
        ),
        f("strong", null, `${t.name} · ${Db(t.date)}`),
      ),
      f(
        "div",
        { className: "wdb-holiday-days", "aria-hidden": "true" },
        f("b", null, String(t.days)),
        f("span", null, "天"),
      ),
    );
  }
  function Lb({
    config: t,
    metrics: a,
    onSettings: e,
    onMinimize: l,
    onResetWindow: n,
    todayGameMs: wdb21TodayMs,
    gameRunning: wdb21GameRunning,
    onOpenGame: wdb21OpenGame,
  }) {
    let i = oh(a.status),
      u = a.status === "working" || a.status === "afternoon",
      c = Bb(a.earned),
      o = c.whole.replace(/,/g, "").length,
      b = o >= 6,
      m = o >= 8,
      g = a.status === "rest" || a.status === "holiday" ? "休息" : a.statusText,
      s = Zn(a.totalWorkMinutes),
      h = Zn(a.lunchMinutes),
      v = (a.progress * 100).toFixed(1);
    return f(
      st.default.Fragment,
      null,
      f(
        "header",
        { className: "wdb-head wdb-head--main" },
        f(
          "div",
          { className: "wdb-head-id" },
          f(Mf, { large: !0 }),
          f(
            "div",
            { className: "wdb-head-copy" },
            f(
              "div",
              { className: "wdb-title-row" },
              f("h2", { className: "wdb-title" }, "上班打气器"),
              f(
                "span",
                { className: "wdb-status-pill", "data-status": a.status },
                f("i", { className: "wdb-status-dot" }),
                a.statusText,
              ),
            ),
            f(
              "p",
              { className: "wdb-date" },
              `${a.dateText} · ${a.weekdayText}`,
            ),
          ),
        ),
        f(
          "div",
          { className: "wdb-head-actions" },
          f(
            "button",
            {
              type: "button",
              className: "wdb-icon-btn",
              onClick: e,
              "aria-label": "打开设置（收入 · 提醒）",
              title: "收入、作息与提醒设置",
            },
            f(et, { name: "gear", size: 18 }),
          ),
          f(
            "button",
            {
              type: "button",
              className: "wdb-icon-btn",
              onClick: n,
              "aria-label": "缩放复位到右上角",
              title: "缩放复位：恢复默认 360×600 并放回屏幕右上角",
            },
            f(et, { name: "refresh", size: 17 }),
          ),
          f(
            "button",
            {
              type: "button",
              className: "wdb-icon-btn wdb-icon-btn--minimize",
              onClick: l,
              "aria-label": "最小化上班打气器",
              title: "收成屏幕边缘浮窗（保留实时收入）",
            },
            f(et, { name: "minus", size: 18, strokeWidth: 2.2 }),
          ),
        ),
      ),
      f(
        "div",
        { className: "wdb-main-scroll" },
        f(
          "div",
          {
            className: `wdb-amount-card wdb-amount-card--${i}`,
            role: "group",
            "aria-label": `今日已赚 ${c.whole}.${c.decimal} 元`,
          },
          f(
            "div",
            { className: "wdb-amount-top" },
            f(
              "span",
              { className: "wdb-glass-chip" },
              f(et, { name: "wallet", size: 13 }),
              "今日已赚",
            ),
            f(
              "span",
              { className: "wdb-glass-chip wdb-glass-chip--right" },
              f("i", { className: `wdb-live-dot${u ? " is-live" : ""}` }),
              g,
            ),
          ),
          f(
            "div",
            {
              className: `wdb-money wdb-money--hero${u ? " wdb-tick" : ""}${b ? " wdb-money--long" : ""}${m ? " wdb-money--xlong" : ""}`,
              "aria-hidden": "true",
            },
            f("span", { className: "wdb-yen" }, "¥"),
            f(
              "span",
              { className: "wdb-money-num" },
              f("span", { className: "wdb-money-int" }, c.whole),
              f("span", { className: "wdb-money-dot" }, "."),
              f("span", { className: "wdb-money-dec" }, c.decimal),
            ),
          ),
          f(
            "div",
            { className: "wdb-progress-row" },
            f("span", null, "今日进度 ", f("b", null, `${v}%`)),
            f("span", null, "今日满额 ", f("b", null, Ye(a.dailyPay))),
          ),
          f(
            "div",
            {
              className: "wdb-progress",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(a.progress * 100),
              "aria-label": "今日收入进度",
            },
            f("i", { style: { width: `${(a.progress * 100).toFixed(2)}%` } }),
          ),
          f(
            "div",
            { className: "wdb-amount-foot" },
            f("span", null, `工作 ${s} 小时 · 午休 ${h} 小时`),
            f(
              "span",
              { className: "wdb-rate" },
              f("span", null, "每 0.1 秒约"),
              f("b", null, `+¥${a.perTick.toFixed(4)}`),
            ),
          ),
        ),
        f(
          "div",
          { className: "wdb-count-grid" },
          f(Qb, {
            tone: "lunch",
            icon: "bowl",
            title: a.lunchTitle,
            sec: a.lunchSec,
            main: a.lunchMain,
            hint: a.lunchHint,
          }),
          f(Qb, {
            tone: "off",
            icon: "door",
            title: a.offTitle,
            sec: a.offSec,
            main: a.offMain,
            hint: a.offHint,
          }),
        ),
        f(
          "div",
          { className: "wdb-game-bar" },
          f(
            "button",
            {
              type: "button",
              id: "wdb-open-game",
              className: "wdb-game-open",
              onClick: wdb21OpenGame,
              title: "打开摸鱼小游戏：暴打老板（带薪摸鱼，工资照常进账）",
            },
            f(
              "span",
              { className: "wdb-game-open-icon", "aria-hidden": "true" },
              f(et, { name: "zap", size: 17 }),
            ),
            f(
              "span",
              { className: "wdb-game-open-copy" },
              f("strong", null, "暴打老板"),
              f("small", null, "带薪摸鱼 · 工资照进账"),
            ),
            f("span", { className: "wdb-game-open-go" }, "开打"),
          ),
          f(
            "div",
            {
              className: `wdb-game-time${wdb21GameRunning ? " is-running" : ""}`,
              role: "status",
              "aria-live": "polite",
              "aria-label": `今日摸鱼时长 ${wdb21MoyeText(wdb21TodayMs)}`,
            },
            f("span", null, wdb21GameRunning ? "摸鱼进行中" : "今日摸鱼时长"),
            f("b", { id: "wdb-game-today" }, wdb21MoyeText(wdb21TodayMs)),
          ),
        ),
        f(dh, { holiday: a.nextHoliday }),
        f(
          "div",
          { className: "wdb-formula" },
          f(
            "div",
            { className: "wdb-formula-head" },
            f(
              "div",
              null,
              f("span", { className: "wdb-kicker" }, "日薪公式"),
              f("span", { className: "wdb-formula-sub" }, "本月计薪工作日"),
            ),
            f(
              "button",
              {
                type: "button",
                className: "wdb-text-btn",
                onClick: e,
                title: "收入和提醒都在这调",
              },
              "设置",
              f(et, { name: "chevron-right", size: 12, strokeWidth: 2.2 }),
            ),
          ),
          f(
            "div",
            { className: "wdb-formula-main" },
            f("span", null, "日薪 = "),
            f("span", null, fh(t.salary)),
            f("span", null, " ÷ "),
            f("b", null, `${a.workdays} 天`),
            f("span", null, " = "),
            f("strong", null, Ye(a.dailyPay)),
          ),
        ),
        f(
          "p",
          { className: "wdb-footnote" },
          f(et, { name: "sparkles", size: 12 }),
          f("span", null, "每一秒都在进账，今天也在慢慢变富。"),
        ),
      ),
    );
  }
  function Dl({ id: t, children: a }) {
    return a
      ? f("p", { id: t, className: "wdb-field-error", role: "alert" }, a)
      : null;
  }
  function Wdb21PrivacySettings({
    floatItems: t,
    gameVolume: a,
    gameMuted: e,
    onChange: l,
  }) {
    let n = [
        ["salary", "实时进账工资", "已赚金额"],
        ["offwork", "距离下班时间", "下班倒计时"],
        ["holiday", "下一个法定节假日", "距离下一个假期"],
      ],
      i = wdb21NormalizeFloatItems(t);
    return f(
      st.default.Fragment,
      null,
      f(
        "section",
        { className: "wdb-form-block wdb-21-prefs wdb-21-float" },
        f(
          "div",
          { className: "wdb-block-head" },
          f("h3", { className: "wdb-block-title" }, "浮窗显示内容"),
          f("span", { className: "wdb-block-note" }, "至少保留一项 · 立即生效"),
        ),
        f(
          "p",
          { className: "wdb-help wdb-help--top" },
          "点击主界面的“—”收成浮窗后，只显示下面勾选的内容；未勾选的项目不会出现在浮窗里。",
        ),
        f(
          "div",
          {
            className: "wdb-float-options",
            role: "group",
            "aria-label": "浮窗显示内容",
          },
          n.map(([u, c, o]) => {
            let s = i.includes(u),
              h = s && i.length === 1;
            return f(
              "button",
              {
                key: u,
                type: "button",
                className: `wdb-float-option${s ? " is-active" : ""}`,
                role: "checkbox",
                "aria-checked": s,
                "aria-disabled": h ? "true" : void 0,
                disabled: h,
                title: h ? "至少保留一项浮窗内容" : void 0,
                onClick: () => {
                  if (h) return;
                  l({
                    floatItems: wdb21NormalizeFloatItems(
                      s ? i.filter((v) => v !== u) : [...i, u],
                    ),
                  });
                },
              },
              f(
                "span",
                { className: "wdb-float-check", "aria-hidden": "true" },
                s
                  ? f(et, {
                      name: "check",
                      size: 12,
                      strokeWidth: 2.6,
                    })
                  : null,
              ),
              f(
                "span",
                { className: "wdb-float-option-copy" },
                f("strong", null, c),
                f("small", null, o),
              ),
            );
          }),
        ),
        f(
          "p",
          { className: "wdb-help wdb-21-last-tip" },
          "最后一项不能取消；取消勾选后，浮窗会立即隐藏对应信息。",
        ),
      ),
      f(
        "section",
        { className: "wdb-form-block wdb-21-prefs wdb-21-audio" },
        f(
          "div",
          { className: "wdb-block-head" },
          f("h3", { className: "wdb-block-title" }, "游戏音量"),
          f(
            "span",
            { className: "wdb-block-note" },
            e ? "已静音" : `${a}%`,
          ),
        ),
        f(
          "p",
          { className: "wdb-help wdb-help--top" },
          "只调整“暴打老板”小游戏的音乐和音效，不影响午休、下班提醒。",
        ),
        f(
          "div",
          { className: "wdb-audio-row" },
          f("input", {
            id: "wdb-game-volume",
            className: "wdb-audio-slider",
            type: "range",
            min: "0",
            max: "100",
            step: "1",
            value: a,
            disabled: e,
            onChange: (s) =>
              l({ gameVolume: Math.max(0, Math.min(100, Number(s.target.value) || 0)) }),
            "aria-label": "游戏音量",
            "aria-valuetext": e ? "已静音" : `${a}%`,
          }),
          f(
            "button",
            {
              type: "button",
              className: `wdb-mute-btn${e ? " is-on" : ""}`,
              "aria-pressed": e,
              "aria-label": e ? "取消游戏静音" : "游戏静音",
              onClick: () => l({ gameMuted: !e }),
            },
            e ? "已静音" : "静音",
          ),
        ),
      ),
    );
  }
  function Zb({
    config: t,
    onSave: a,
    onBack: e,
    onPreview: l,
    onHolidaysUpdated: n,
    closeToTray: i,
    disableRemindersWhenHidden: u,
    onPreferencesChange: c,
    floatItems: wdb21FloatItems,
    gameVolume: wdb21GameVolume,
    gameMuted: wdb21GameMuted,
  }) {
    let [o, b] = st.default.useState(() => {
        let y = Cb(t, kn(new Date()));
        return (t.configured || (y.salary = ""), y);
      }),
      [m, g] = st.default.useState({}),
      [s, h] = st.default.useState(""),
      [v, A] = st.default.useState(!1),
      [C, r] = st.default.useState({ name: "", start: "", end: "" }),
      [d, p] = st.default.useState(""),
      [w, S] = st.default.useState({ phase: "idle" }),
      D = st.default.useRef(null),
      z = st.default.useRef(null),
      M = st.default.useRef(null),
      H = st.default.useRef(null),
      B = st.default.useRef(null),
      U = st.default.useRef(null),
      _ = st.default.useRef(null),
      bt = st.default.useRef(null),
      ma = st.default.useRef(null),
      Ya = new Date(),
      ha = kn(Ya),
      me = Number(o.salary),
      Rl = Number(o.lunchLeadMin),
      Wb = Number.isFinite(Rl) ? Bl(Math.round(Rl), 1, je) : Au.lunchLeadMin,
      Fb = { workStart: z, lunchStart: M, lunchEnd: H, workEnd: B },
      Eu = pe(o.workStart),
      Xl = pe(o.lunchStart),
      Yl = pe(o.lunchEnd),
      Tu = pe(o.workEnd),
      Ib =
        Eu != null &&
        Xl != null &&
        Yl != null &&
        Tu != null &&
        Eu < Xl &&
        Xl < Yl &&
        Yl < Tu,
      Of = {
        configured: !0,
        salary: Number.isFinite(me) ? me : 0,
        restMode: o.restMode,
        altCurrentWeek: o.altCurrentWeek,
        altAnchorIso: Gb(o._asOfIso || ha),
        workStart: o.workStart,
        lunchStart: o.lunchStart,
        lunchEnd: o.lunchEnd,
        workEnd: o.workEnd,
        lunchPromptEnabled: o.lunchPromptEnabled,
        lunchLeadMin: Number.isFinite(Rl) ? Rl : 40,
        lunchText: Qn(o.lunchText, 200) || " ",
        customHolidays: o.customHolidays,
      },
      Pb = Tb(Of),
      jl = Xe(Pb, Ya),
      Ou = m.workStart || m.lunchStart || m.lunchEnd || m.workEnd,
      Cf = Number.isFinite(me) && me > 0 && me <= Sf,
      _b = Ib
        ? `每日 ${Zn(Xl - Eu + (Tu - Yl))} 小时 · 午休 ${Zn(Yl - Xl)} 小时`
        : "请完整填写时间",
      ca = Rb(),
      $b = ca.years.indexOf(jl.year) !== -1,
      Cu = Xb(Ya),
      t1 = ca.onlineYears.length
        ? `覆盖 ${ca.startYear}–${ca.endYear} 年 · 联网核对：${ca.onlineYears.join("、")} 年`
        : `已内置 ${ca.startYear}–${ca.builtinEndYear} 年国务院安排`,
      Hf = ca.lastFetchedAt
        ? new Date(ca.lastFetchedAt).toLocaleString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hour12: !1,
          })
        : "";
    function Hu(y) {
      (g((Q) => {
        let $ = !1,
          ct = { ...Q };
        for (let Jn of y) ct[Jn] && (delete ct[Jn], ($ = !0));
        return $ ? ct : Q;
      }),
        h(""));
    }
    function ja(y, Q, $) {
      (b((ct) => ({ ...ct, [y]: Q })), Hu($ || [y]));
    }
    function Uf(y) {
      Object.prototype.hasOwnProperty.call(vf, y) &&
        ja("restMode", y, ["restMode"]);
    }
    function a1(y) {
      if (y.key !== "ArrowLeft" && y.key !== "ArrowRight") return;
      let Q = ["single", "alternate", "double"],
        $ = Q.indexOf(o.restMode),
        ct = Q[($ + (y.key === "ArrowRight" ? 1 : Q.length - 1)) % Q.length];
      (y.preventDefault(), Uf(ct));
    }
    function Uu(y, Q) {
      (p(""),
        r(($) => {
          let ct = { ...$, [y]: Q };
          return (y === "start" && (!$.end || $.end < Q) && (ct.end = Q), ct);
        }));
    }
    function e1() {
      (p(""),
        r((y) => ({
          name: y.name,
          start: y.start || ha,
          end: y.end || y.start || ha,
        })),
        A(!0));
    }
    function l1() {
      let y = Qn(C.name, 20),
        Q = C.start,
        $ = C.end || Q;
      if (!y) {
        p("给这个假日起个名字吧。");
        return;
      }
      if (!Ln(Q) || !Ln($)) {
        p("请选择开始和结束日期。");
        return;
      }
      if ($ < Q) {
        p("结束日期不能早于开始日期。");
        return;
      }
      if (o.customHolidays.length >= Af) {
        p(`最多添加 ${Af} 条。`);
        return;
      }
      if (
        o.customHolidays.some(
          (ct) => ct.name === y && ct.start === Q && ct.end === $,
        )
      ) {
        p("这条假日已经添加过了。");
        return;
      }
      (b((ct) => ({
        ...ct,
        customHolidays: [
          ...ct.customHolidays,
          {
            id: `custom-${Date.now()}-${ct.customHolidays.length}`,
            name: y,
            start: Q,
            end: $,
          },
        ],
      })),
        Hu(["customHolidays"]),
        r({ name: "", start: ha, end: ha }),
        p(""),
        A(!1));
    }
    function n1(y) {
      (b((Q) => ({
        ...Q,
        customHolidays: Q.customHolidays.filter(($) => $.id !== y),
      })),
        Hu(["customHolidays"]));
    }
    function i1(y) {
      y.preventDefault();
      let Q = {
          ...Of,
          salary: Number(o.salary),
          lunchLeadMin: Number(o.lunchLeadMin),
          lunchText: Qn(o.lunchText, 200),
        },
        $ = Ob(Q);
      if (!$.ok) {
        g($.errors);
        let Jn = qb($.errors);
        h(Jn || "请检查标红的设置项。");
        let Bu = Object.keys($.errors)[0],
          Df = {
            salary: D,
            workStart: z,
            lunchStart: M,
            lunchEnd: H,
            workEnd: B,
            lunchLeadMin: U,
            lunchText: _,
          },
          Vl = Df[Bu]
            ? Df[Bu].current
            : Bu === "customHolidays"
              ? v
                ? bt.current
                : ma.current
              : null;
        window.setTimeout(() => {
          if (Vl) {
            try {
              Vl.focus({ preventScroll: !0 });
            } catch {
              try {
                Vl.focus();
              } catch {}
            }
            if (typeof Vl.scrollIntoView == "function")
              try {
                Vl.scrollIntoView({ block: "center", behavior: "smooth" });
              } catch {}
          }
        }, 0);
        return;
      }
      (g({}), h(""));
      let ct = Hb(o, t, new Date());
      a(ct);
    }
    function u1() {
      let y = Qn(o.lunchText, zf) || Au.lunchText,
        Q = Bl(Math.round(Number(o.lunchLeadMin) || Au.lunchLeadMin), 1, je);
      l({
        kind: "lunch",
        preview: !0,
        text: y,
        lead: Q,
        lunchStart: o.lunchStart,
      });
    }
    async function c1() {
      if (w.phase !== "loading") {
        S({
          phase: "loading",
          message: `正在联网查询 ${Cu} 年放假与调休安排…`,
        });
        try {
          let y = await Yb(new Date());
          if (y.kind === "updated") {
            (n && n(),
              S({
                phase: "success",
                message: `已联网更新 ${y.year} 年：放假 ${y.stats.offDays} 天，调休补班 ${y.stats.workdays} 天。`,
                detail: `${y.saved ? "已保存到本机" : "已载入本次运行，但本机存储不可用"} · 来源 holiday-cn · 工作日和日薪已立即按新日历重算。`,
              }));
            return;
          }
          if (y.kind === "not-announced") {
            y.entry
              ? (n && n(),
                S({
                  phase: "info",
                  message: `暂未从 holiday-cn 获取到 ${y.requestedYear} 年安排（可能尚未公布，或数据源尚未更新）；已刷新最新的 ${y.refreshedYear} 年数据：放假 ${y.stats.offDays} 天，调休补班 ${y.stats.workdays} 天。`,
                  detail: `如通知已发布，可能数据源仍在更新，稍后再点一次“联网获取”即可。${y.saved ? "最新年份数据已保存。" : ""}`,
                }))
              : y.cachedEntry && y.stats
                ? S({
                    phase: "info",
                    message: `暂未从 holiday-cn 获取到 ${y.requestedYear} 年安排，也未能联网刷新；已保留本地 ${y.cachedEntry.year} 年数据。`,
                    detail: `本地数据：放假 ${y.stats.offDays} 天，调休补班 ${y.stats.workdays} 天。可能是尚未公布，或数据源暂时不可用，可以稍后重试。`,
                  })
                : S({
                    phase: "info",
                    message: `暂未从 holiday-cn 获取到 ${y.requestedYear} 年安排（可能尚未公布，或数据源尚未更新）。`,
                    detail: `等数据源有该年份后再点一次“联网获取”；当前内置日历覆盖至 ${ca.builtinEndYear} 年。`,
                  });
            return;
          }
          S({
            phase: "error",
            message: "未取得可用的节假日数据，原有日历未改动，可以稍后重试。",
            detail: `可能是网络、镜像服务或数据格式问题（请求 ${y.requestedYear} 年）。`,
          });
        } catch (y) {
          S({
            phase: "error",
            message: "未取得可用的节假日数据，原有日历未改动，可以稍后重试。",
            detail: String((y && y.message) || y),
          });
        }
      }
    }
    let o1 = !o.lunchPromptEnabled,
      Bf = t.configured ? "返回主面板" : "收起并稍后设置";
    return f(
      st.default.Fragment,
      null,
      f(
        "header",
        { className: "wdb-head wdb-head--settings" },
        f(
          "button",
          {
            type: "button",
            className: "wdb-icon-btn wdb-icon-btn--soft",
            onClick: e,
            "aria-label": Bf,
            title: Bf,
          },
          f(et, { name: "arrow-left", size: 18 }),
        ),
        f(
          "div",
          { className: "wdb-head-copy wdb-head-copy--settings" },
          f("h2", { className: "wdb-title" }, "打气设置"),
          f("p", { className: "wdb-date" }, "收入、作息与提醒，按你的节奏来"),
        ),
        f("span", { className: "wdb-live-badge" }, f("i", null), "实时预览"),
      ),
      f(
        "form",
        { className: "wdb-settings-form", onSubmit: i1, noValidate: !0 },
        f(
          "div",
          { className: "wdb-settings-scroll" },
          f(
            "section",
            { className: "wdb-form-block" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "月薪"),
              f("span", { className: "wdb-block-note" }, "建议填写税后月薪"),
            ),
            f(
              "div",
              { className: `wdb-salary-input${m.salary ? " is-invalid" : ""}` },
              f("span", { className: "wdb-salary-yen" }, "¥"),
              f("input", {
                ref: D,
                id: "wdb-salary",
                className: "wdb-salary-field",
                type: "number",
                inputMode: "decimal",
                min: "1",
                max: String(Sf),
                step: "0.01",
                placeholder: "例如 15000",
                value: o.salary,
                onChange: (y) => ja("salary", y.target.value, ["salary"]),
                "aria-label": "月薪",
                "aria-invalid": !!m.salary,
                "aria-describedby": m.salary ? "wdb-salary-error" : void 0,
                autoComplete: "off",
              }),
              f("span", { className: "wdb-salary-unit" }, "元 / 月"),
            ),
            m.salary ? f(Dl, { id: "wdb-salary-error" }, m.salary) : null,
          ),
          f(
            "section",
            { className: "wdb-form-block" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "每周休息日"),
              f("span", { className: "wdb-block-note" }, "决定每月工作日天数"),
            ),
            f(
              "div",
              {
                className: "wdb-segmented",
                role: "radiogroup",
                "aria-label": "每周休息方式",
                onKeyDown: a1,
              },
              ["single", "alternate", "double"].map((y) =>
                f(
                  "button",
                  {
                    key: y,
                    type: "button",
                    role: "radio",
                    "aria-checked": o.restMode === y,
                    tabIndex: o.restMode === y ? 0 : -1,
                    className: `wdb-segment${o.restMode === y ? " is-active" : ""}`,
                    onClick: () => Uf(y),
                  },
                  vf[y].label,
                ),
              ),
            ),
            o.restMode === "alternate"
              ? f(
                  "div",
                  { className: "wdb-alt-row" },
                  f("span", { className: "wdb-alt-label" }, "本周是"),
                  f(
                    "div",
                    {
                      className: "wdb-alt-toggle",
                      role: "group",
                      "aria-label": "本周休息方式",
                    },
                    f(
                      "button",
                      {
                        type: "button",
                        className: `wdb-alt-btn${o.altCurrentWeek === "single" ? " is-active" : ""}`,
                        "aria-pressed": o.altCurrentWeek === "single",
                        onClick: () => ja("altCurrentWeek", "single", []),
                      },
                      "单休",
                    ),
                    f(
                      "button",
                      {
                        type: "button",
                        className: `wdb-alt-btn${o.altCurrentWeek === "double" ? " is-active" : ""}`,
                        "aria-pressed": o.altCurrentWeek === "double",
                        onClick: () => ja("altCurrentWeek", "double", []),
                      },
                      "双休",
                    ),
                  ),
                  f("span", { className: "wdb-alt-tail" }, "之后自动交替"),
                )
              : null,
            f(
              "p",
              { className: "wdb-help" },
              o.restMode === "single"
                ? "单休：每周日休息，周六上班。"
                : o.restMode === "double"
                  ? "双休：每周六、周日休息。"
                  : `单双休：本周${o.altCurrentWeek === "single" ? "单休（周日休息）" : "双休（周六、周日休息）"}，下周自动切换；法定调休补班日照常计入工作日。`,
            ),
          ),
          f(
            "section",
            { className: "wdb-form-block" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "每天的作息"),
              f(
                "span",
                { className: "wdb-block-note wdb-block-note--accent" },
                _b,
              ),
            ),
            f(
              "div",
              { className: "wdb-time-grid" },
              [
                ["workStart", "上午上班"],
                ["lunchStart", "午休开始"],
                ["lunchEnd", "午休结束"],
                ["workEnd", "下班时间"],
              ].map(([y, Q]) =>
                f(
                  "label",
                  {
                    key: y,
                    className: `wdb-time-field${m[y] ? " is-invalid" : ""}`,
                    htmlFor: `wdb-time-${y}`,
                  },
                  f("span", { className: "wdb-field-label" }, Q),
                  f(
                    "span",
                    { className: "wdb-time-control" },
                    f("input", {
                      ref: Fb[y],
                      id: `wdb-time-${y}`,
                      type: "time",
                      value: o[y],
                      onChange: ($) =>
                        ja(y, $.target.value, [
                          "workStart",
                          "lunchStart",
                          "lunchEnd",
                          "workEnd",
                        ]),
                      "aria-invalid": !!m[y],
                      "aria-describedby": Ou ? "wdb-time-error" : void 0,
                      step: 60,
                    }),
                  ),
                ),
              ),
            ),
            Ou ? f(Dl, { id: "wdb-time-error" }, Ou) : null,
            f(
              "p",
              { className: "wdb-help" },
              "午休期间不计算收入；其余上班时间按秒匀速累计。",
            ),
          ),
          f(
            "section",
            { className: "wdb-form-block" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "法定节假日"),
              f("span", { className: "wdb-block-note" }, t1),
            ),
            f(
              "p",
              { className: "wdb-help wdb-help--top" },
              $b
                ? "自动扣除放假日期，并把调休补班的周末计为工作日。公司额外放假，可在下面补充。"
                : `当前日历还没有覆盖 ${jl.year} 年。点下方“联网获取”拉取新一年安排，或添加自定义假日。`,
            ),
            f(
              "div",
              { className: "wdb-holiday-sync" },
              f(
                "div",
                { className: "wdb-holiday-sync-main" },
                f(
                  "span",
                  { className: "wdb-holiday-sync-icon" },
                  f(et, { name: "refresh", size: 18 }),
                ),
                f(
                  "div",
                  { className: "wdb-holiday-sync-copy" },
                  f("strong", null, "联网更新新一年的节假日"),
                  f(
                    "span",
                    null,
                    `点按钮联网查询 ${Cu} 年放假与调休；暂无数据时刷新当前最新已覆盖年份。`,
                  ),
                ),
                f(
                  "button",
                  {
                    type: "button",
                    className: "wdb-sync-btn",
                    disabled: w.phase === "loading",
                    onClick: c1,
                    "aria-label": `联网获取 ${Cu} 年法定节假日与调休安排`,
                  },
                  f(et, { name: "refresh", size: 14 }),
                  w.phase === "loading" ? "获取中…" : "联网获取",
                ),
              ),
              w.phase !== "idle"
                ? f(
                    "div",
                    {
                      className: `wdb-sync-status wdb-sync-status--${w.phase}`,
                      role: "status",
                      "aria-live": "polite",
                    },
                    f("strong", null, w.message),
                    w.detail ? f("span", null, w.detail) : null,
                  )
                : null,
              f(
                "p",
                { className: "wdb-sync-source" },
                `数据来源：holiday-cn（自动抓取国务院公告）${Hf ? ` · 上次联网：${Hf}` : ""}`,
              ),
            ),
            o.customHolidays.length
              ? f(
                  "div",
                  { className: "wdb-holiday-chips" },
                  o.customHolidays.map((y) =>
                    f(
                      "span",
                      { key: y.id, className: "wdb-holiday-chip" },
                      f(
                        "span",
                        null,
                        `${y.name} · ${y.start === y.end ? Nu(y.start) : `${Nu(y.start)}–${Nu(y.end)}`}`,
                      ),
                      f(
                        "button",
                        {
                          type: "button",
                          onClick: () => n1(y.id),
                          "aria-label": `删除自定义假日 ${y.name}`,
                          title: "删除",
                        },
                        f(et, { name: "x", size: 11, strokeWidth: 2.2 }),
                      ),
                    ),
                  ),
                )
              : null,
            f(
              "button",
              {
                ref: ma,
                type: "button",
                className: "wdb-add-holiday",
                onClick: () => (v ? A(!1) : e1()),
                "aria-expanded": v,
              },
              f(et, { name: v ? "minus" : "plus", size: 13, strokeWidth: 2 }),
              v ? "收起" : "添加自定义假日",
            ),
            v
              ? f(
                  "div",
                  { className: "wdb-holiday-adder" },
                  f("input", {
                    ref: bt,
                    type: "text",
                    className: "wdb-input",
                    placeholder: "假日名称，如：公司福利假",
                    maxLength: 20,
                    value: C.name,
                    onChange: (y) => Uu("name", y.target.value),
                    "aria-label": "自定义假日名称",
                    autoComplete: "off",
                  }),
                  f(
                    "div",
                    { className: "wdb-holiday-date-row" },
                    f(
                      "label",
                      { className: "wdb-holiday-date-field" },
                      f("span", null, "开始"),
                      f("input", {
                        type: "date",
                        value: C.start,
                        onChange: (y) => Uu("start", y.target.value),
                        "aria-label": "自定义假日开始日期",
                      }),
                    ),
                    f(
                      "label",
                      { className: "wdb-holiday-date-field" },
                      f("span", null, "结束"),
                      f("input", {
                        type: "date",
                        value: C.end,
                        min: C.start || void 0,
                        onChange: (y) => Uu("end", y.target.value),
                        "aria-label": "自定义假日结束日期",
                      }),
                    ),
                  ),
                  f(
                    "div",
                    { className: "wdb-holiday-adder-actions" },
                    f(
                      "button",
                      {
                        type: "button",
                        className: "wdb-small-primary",
                        onClick: l1,
                      },
                      "添加",
                    ),
                    f(
                      "button",
                      {
                        type: "button",
                        className: "wdb-small-ghost",
                        onClick: () => {
                          (A(!1), p(""));
                        },
                      },
                      "取消",
                    ),
                  ),
                  d ? f(Dl, null, d) : null,
                )
              : null,
            m.customHolidays
              ? f(Dl, { id: "wdb-custom-error" }, m.customHolidays)
              : null,
          ),
          f(
            "section",
            { className: "wdb-form-block" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "主界面通知"),
              f("span", { className: "wdb-block-note" }, "仅工作日自动触发"),
            ),
            f(
              "div",
              { className: "wdb-reminder-card" },
              f(
                "div",
                { className: "wdb-reminder-head" },
                f(
                  "span",
                  { className: "wdb-reminder-icon wdb-reminder-icon--lunch" },
                  f(et, { name: "bowl", size: 18 }),
                ),
                f(
                  "div",
                  { className: "wdb-reminder-copy" },
                  f("strong", null, "午休提醒"),
                  f("span", null, "自带饭？可以关掉，清静一整天。"),
                ),
                f(
                  "button",
                  {
                    type: "button",
                    role: "switch",
                    "aria-checked": o.lunchPromptEnabled,
                "aria-label": "午休主界面通知",
                    className: `wdb-switch${o.lunchPromptEnabled ? " is-on" : ""}`,
                    onClick: () =>
                      ja("lunchPromptEnabled", !o.lunchPromptEnabled, [
                        "lunchLeadMin",
                        "lunchText",
                      ]),
                  },
                  f("i", null),
                ),
              ),
              o.lunchPromptEnabled
                ? f(
                    "div",
                    { className: "wdb-lunch-fields" },
                    f(
                      "label",
                      { className: "wdb-lunch-field wdb-lunch-field--lead" },
                      f("span", { className: "wdb-field-label" }, "提前"),
                      f(
                        "span",
                        { className: "wdb-inline-input" },
                        f("input", {
                          ref: U,
                          type: "number",
                          min: 1,
                          max: je,
                          step: 1,
                          value: o.lunchLeadMin,
                          onChange: (y) =>
                            ja("lunchLeadMin", y.target.value, [
                              "lunchLeadMin",
                            ]),
                          "aria-label": "午休前提前分钟数",
                          "aria-invalid": !!m.lunchLeadMin,
                          "aria-describedby": m.lunchLeadMin
                            ? "wdb-lead-error"
                            : void 0,
                        }),
                        f("span", null, "分钟"),
                      ),
                    ),
                    f(
                      "label",
                      { className: "wdb-lunch-field wdb-lunch-field--text" },
                  f("span", { className: "wdb-field-label" }, "通知内容"),
                      f("input", {
                        ref: _,
                        type: "text",
                        className: `wdb-input${m.lunchText ? " is-invalid" : ""}`,
                        value: o.lunchText,
                        maxLength: zf,
                        placeholder: "要叫外卖了",
                        onChange: (y) =>
                          ja("lunchText", y.target.value, ["lunchText"]),
                  "aria-label": "午休通知内容",
                        "aria-invalid": !!m.lunchText,
                        autoComplete: "off",
                        "aria-describedby": m.lunchText
                          ? "wdb-text-error"
                          : void 0,
                      }),
                    ),
                    m.lunchLeadMin
                      ? f(Dl, { id: "wdb-lead-error" }, m.lunchLeadMin)
                      : null,
                    m.lunchText
                      ? f(Dl, { id: "wdb-text-error" }, m.lunchText)
                      : null,
                    f(
                      "div",
                      { className: "wdb-reminder-actions" },
                      f(
                        "span",
                        { className: "wdb-reminder-example" },
                        `午休前 ${Wb} 分钟提示`,
                      ),
                      f(
                        "button",
                        {
                          type: "button",
                          className: "wdb-soft-btn",
                          disabled: o1,
                          onClick: u1,
                        },
                  "预览午休通知",
                      ),
                    ),
                  )
                : f(
                    "p",
                    { className: "wdb-help wdb-reminder-off-note" },
                    "午休提醒已关闭，自带饭也很香。",
                  ),
            ),
            f(
              "div",
              { className: "wdb-reminder-card wdb-reminder-card--off" },
              f(
                "div",
                { className: "wdb-reminder-head" },
                f(
                  "span",
                  { className: "wdb-reminder-icon wdb-reminder-icon--off" },
                  f(et, { name: "door", size: 18 }),
                ),
                f(
                  "div",
                  { className: "wdb-reminder-copy" },
                  f("strong", null, "下班提醒 · 固定提前 5 分钟"),
                  f("span", { className: "wdb-off-copy" }, "准备关电脑下班了"),
                ),
                f(
                  "button",
                  {
                    type: "button",
                    className: "wdb-soft-btn wdb-soft-btn--gold",
                    onClick: () => l({ kind: "off", preview: !0 }),
                  },
                  "预览",
                ),
              ),
              f(
                "p",
                { className: "wdb-help wdb-off-note" },
                "下班前 5 分钟在主界面弹出金色通知，提醒你准备收尾、准时下班。",
              ),
            ),
          ),
          f(
            "section",
            { className: "wdb-form-block wdb-window-behavior" },
            f(
              "div",
              { className: "wdb-block-head" },
              f("h3", { className: "wdb-block-title" }, "关闭与托盘"),
              f("span", { className: "wdb-block-note" }, "立即生效"),
            ),
            f("div", { className: "wdb-choice-label" }, "点击主窗口 X 时"),
            f(
              "div",
              {
                className: "wdb-choice-row",
                role: "radiogroup",
                "aria-label": "点击主窗口 X 时的行为",
              },
              f(
                "button",
                {
                  type: "button",
                  className: `wdb-choice${i !== !1 ? " is-active" : ""}`,
                  role: "radio",
                  "aria-checked": i !== !1,
                  onClick: () => c({ closeToTray: !0 }),
                },
                f("strong", null, "隐藏到系统托盘"),
                f("span", null, "默认 · 程序与提醒继续运行"),
              ),
              f(
                "button",
                {
                  type: "button",
                  className: `wdb-choice${i === !1 ? " is-active" : ""}`,
                  role: "radio",
                  "aria-checked": i === !1,
                  onClick: () => c({ closeToTray: !1 }),
                },
                f("strong", null, "直接关闭软件"),
                f("span", null, "关闭全部窗口并退出程序"),
              ),
            ),
            f(
              "button",
              {
                type: "button",
                className: `wdb-switch-row${u ? " is-on" : ""}`,
                role: "switch",
                "aria-checked": u === !0,
                onClick: () => c({ disableRemindersWhenHidden: !u }),
              },
              f(
                "span",
                { className: "wdb-switch-copy" },
                f("strong", null, "隐藏到托盘时关闭提醒功能"),
                f(
                  "span",
                  null,
                  "开启后，隐藏在托盘期间到点也不弹出提醒窗口；回到主界面后恢复，隐藏期间错过的不补弹。",
                ),
              ),
              f(
                "i",
                { className: "wdb-switch", "aria-hidden": "true" },
                f("b", null),
              ),
            ),
            f(
              "p",
              { className: "wdb-help wdb-tray-note" },
              "托盘图标常驻：双击托盘图标或选“打开主界面”回到隐藏前的位置；右键“退出软件”可彻底退出。",
            ),
          ),
          f(Wdb21PrivacySettings, {
            floatItems: wdb21FloatItems,
            gameVolume: wdb21GameVolume,
            gameMuted: wdb21GameMuted,
            onChange: c,
          }),
          f(
            "div",
            {
              className: "wdb-preview-strip",
              "aria-label": "当前草稿的实时计算预览",
            },
            f(
              "div",
              { className: "wdb-preview-cell" },
              f("span", null, "本月工作日"),
              f("b", null, `${jl.workdays} 天`),
            ),
            f(
              "div",
              { className: "wdb-preview-cell" },
              f("span", null, "预计日薪"),
              f("b", null, Cf ? Ye(jl.dailyPay) : "—"),
            ),
            f(
              "div",
              { className: "wdb-preview-cell" },
              f("span", null, "每 0.1 秒约"),
              f("b", null, Cf ? `+¥${jl.perTick.toFixed(4)}` : "—"),
            ),
          ),
        ),
        f(
          "div",
          { className: "wdb-settings-foot" },
          s
            ? f(
                "p",
                { className: "wdb-form-summary", role: "alert" },
                f(et, { name: "info", size: 14 }),
                s,
              )
            : null,
          f(
            "button",
            { type: "submit", className: "wdb-save-btn" },
            f(et, { name: "zap", size: 16 }),
            "保存设置，继续打气",
          ),
          f(
            "p",
            { className: "wdb-privacy" },
            f(et, { name: "shield", size: 12 }),
            "设置与日历只保存在这台电脑，不会上传。",
          ),
        ),
      ),
    );
  }
  var jh = E.default.createElement;
  function ua(t, a) {
    try {
      window.chrome &&
        window.chrome.webview &&
        window.chrome.webview.postMessage(
          JSON.stringify({ type: t, ...(a || {}) }),
        );
    } catch {}
  }
  var Ef = "workday-booster.preferences.v1";
  function rh() {
    let t = null;
    try {
      let a = localStorage.getItem(Ef);
      if (a) t = JSON.parse(a) || {};
    } catch {}
    return wdb21NormalizePreferences(t);
  }
  function Mu(t, a) {
    let e = new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, 0, 0, 0);
    return (e.setMinutes(a), e.getTime());
  }
  function Kb(t, a) {
    let e = [],
      l = pe(t.lunchStart),
      n = pe(t.workEnd),
      i = Bl(Math.round(Number(t.lunchLeadMin) || 40), 1, je),
      u = new Date(a.getFullYear(), a.getMonth(), a.getDate(), 12, 0, 0, 0);
    for (let c = 0; c < 8; c += 1) {
      let o = new Date(
          u.getFullYear(),
          u.getMonth(),
          u.getDate() + c,
          12,
          0,
          0,
          0,
        ),
        b = Xe(t, o);
      if (!(!b.isWorkday || !b.hasValidTimes)) {
        if (t.lunchPromptEnabled && l != null) {
          let m = Mu(o, l),
            g = Mu(o, l - i);
          a.getTime() < m &&
            e.push({
              key: `lunch|${b.todayIso}`,
              kind: "lunch",
              startMs: g,
              endMs: m,
            });
        }
        if (n != null) {
          let m = Mu(o, n),
            g = Mu(o, n - 5);
          a.getTime() < m &&
            e.push({
              key: `off|${b.todayIso}`,
              kind: "off",
              startMs: g,
              endMs: m,
            });
        }
      }
    }
    return e;
  }
  function Tf(t, a, e, l) {
    let n = l || {};
    return {
      kind: e,
      preview: !!n.preview,
      remainingMinutes: Math.max(
        1,
        Math.round(Number(n.remaining) || (e === "off" ? 5 : 1)),
      ),
      lunchText: n.text || t.lunchText || "要叫外卖了",
      lunchStart: n.lunchStart || t.lunchStart || "12:00",
      workEnd: t.workEnd || "18:00",
      earnedText: Ye(a.earned),
      dateText: a.dateText,
      weekdayText: a.weekdayText,
      statusText: a.statusText,
    };
  }
  function sh({ config: t, metrics: a, onRestore: e, floatItems: wdb21FloatItems }) {
    let l =
        t.configured && (a.status === "working" || a.status === "afternoon"),
      n = (0, E.useRef)(null),
      i = (0, E.useRef)(!1),
      u = (0, E.useRef)(null);
    (0, E.useEffect)(
      () => () => {
        u.current && window.clearTimeout(u.current);
      },
      [],
    );
    function c() {
      (u.current && window.clearTimeout(u.current),
        (u.current = window.setTimeout(() => {
          ((i.current = !1), (u.current = null));
        }, 0)));
    }
    function o(s) {
      if (!(s.button !== void 0 && s.button !== 0)) {
        (u.current && (window.clearTimeout(u.current), (u.current = null)),
          (n.current = { startX: s.screenX, startY: s.screenY }),
          (i.current = !1));
        try {
          s.currentTarget.setPointerCapture(s.pointerId);
        } catch {}
        ua("floatDragBegin", { screenX: s.screenX, screenY: s.screenY });
      }
    }
    function b(s) {
      let h = n.current;
      if (!h) return;
      let v = s.screenX - h.startX,
        A = s.screenY - h.startY;
      (!i.current && Math.sqrt(v * v + A * A) > 4 && (i.current = !0),
        i.current &&
          ua("floatDragMove", { screenX: s.screenX, screenY: s.screenY }));
    }
    function m(s) {
      if (!n.current) return;
      let h = i.current;
      n.current = null;
      try {
        s &&
          s.currentTarget &&
          s.currentTarget.releasePointerCapture &&
          s.pointerId !== void 0 &&
          s.currentTarget.releasePointerCapture(s.pointerId);
      } catch {}
      (ua("floatDragEnd", {}), h ? c() : (i.current = !1));
    }
    function g(s) {
      if (i.current) {
        (s.preventDefault(),
          s.stopPropagation(),
          (i.current = !1),
          u.current && (window.clearTimeout(u.current), (u.current = null)));
        return;
      }
      e();
    }
    let wdb21Items = wdb21NormalizeFloatItems(wdb21FloatItems),
      wdb21Off = a.offSec == null ? a.offMain : wdb21Clock(a.offSec),
      wdb21Holiday = a.nextHoliday,
      wdb21Salary = t.configured ? Ye(a.earned) : "待设置",
      wdb21HolidayName = wdb21Holiday ? wdb21Holiday.name : "下一个节假日",
      wdb21HolidayValue = wdb21Holiday
        ? wdb21Holiday.days === 0
          ? "今天"
          : `${wdb21Holiday.days} 天`
        : "暂无安排",
      wdb21Aria = [];
    wdb21Items.includes("salary") && wdb21Aria.push(`已赚 ${wdb21Salary}`);
    wdb21Items.includes("offwork") && wdb21Aria.push(`距离下班 ${wdb21Off}`);
    wdb21Items.includes("holiday") &&
      wdb21Aria.push(`距离${wdb21HolidayName} ${wdb21HolidayValue}`);
    return E.default.createElement(
      "div",
      { className: "wdb-mini-app" },
      E.default.createElement(
        "button",
        {
          type: "button",
          className: `wdb-mini-capsule wdb-mini-capsule--privacy wdb-mini-count-${wdb21Items.length}`,
          onClick: g,
          onPointerDown: o,
          onPointerMove: b,
          onPointerUp: m,
          onPointerCancel: m,
          style: { touchAction: "none" },
          title: "按住可拖动到任意位置；点击打开主界面",
          "aria-label": `上班打气器浮窗，${wdb21Aria.join("，")}；按住可拖动，点击打开主界面`,
        },
        E.default.createElement(
          "span",
          { className: "wdb-mini-list" },
          wdb21Items.includes("salary")
            ? E.default.createElement(
                "span",
                { className: "wdb-mini-line wdb-mini-line--salary" },
                E.default.createElement(
                  "span",
                  { className: "wdb-mini-label" },
                  "已赚",
                ),
                E.default.createElement(
                  "b",
                  { className: "wdb-mini-value" },
                  wdb21Salary,
                ),
              )
            : null,
          wdb21Items.includes("offwork")
            ? E.default.createElement(
                "span",
                { className: "wdb-mini-line wdb-mini-line--offwork" },
                E.default.createElement(
                  "span",
                  { className: "wdb-mini-label" },
                  "距下班",
                ),
                E.default.createElement(
                  "b",
                  { className: "wdb-mini-value" },
                  wdb21Off,
                ),
              )
            : null,
          wdb21Items.includes("holiday")
            ? E.default.createElement(
                "span",
                { className: "wdb-mini-line wdb-mini-line--holiday" },
                E.default.createElement(
                  "span",
                  { className: "wdb-mini-label" },
                  `距${wdb21HolidayName}`,
                ),
                E.default.createElement(
                  "b",
                  { className: "wdb-mini-value" },
                  wdb21HolidayValue,
                ),
              )
            : null,
        ),
        E.default.createElement(
          "span",
          { className: "wdb-mini-chevron", "aria-hidden": "true" },
          E.default.createElement(et, {
            name: "chevron",
            size: 14,
            strokeWidth: 2.2,
          }),
        ),
      ),
    );
  }
  function bh() {
    let t = (0, E.useMemo)(() => {
        let U = Eb();
        return { config: U, configured: !!U.configured };
      }, []),
      [a, e] = (0, E.useState)(t.config),
      [l, n] = (0, E.useState)(t.configured ? "main" : "settings"),
      [i, u] = (0, E.useState)(!1),
      [c, o] = (0, E.useState)(() => Date.now()),
      [b, m] = (0, E.useState)(0),
      [g, s] = (0, E.useState)(""),
      [h, v] = (0, E.useState)(rh),
      [wdb21TodayMs, wdb21SetTodayMs] = (0, E.useState)(0),
      [wdb21GameRunning, wdb21SetGameRunning] = (0, E.useState)(!1),
      A = (0, E.useRef)(a),
      C = (0, E.useRef)(h),
      r = (0, E.useRef)(null);
    ((A.current = a),
      (C.current = h),
      (0, E.useEffect)(() => {
        let U = window.setInterval(() => o(Date.now()), jb);
        return () => window.clearInterval(U);
      }, []),
      (0, E.useEffect)(
        () => () => {
          r.current && window.clearTimeout(r.current);
        },
        [],
      ));
    let d = (0, E.useMemo)(() => Xe(a, new Date(c)), [a, c, b]);
    function p(U) {
      (s(U),
        r.current && window.clearTimeout(r.current),
        (r.current = window.setTimeout(() => s(""), 3200)));
    }
    function w(U) {
      let _ = wdb21NormalizePreferences(U);
      ((C.current = _), v(_));
      try {
        localStorage.setItem(Ef, JSON.stringify(_));
      } catch {}
    }
    function S(U) {
      let _ = wdb21NormalizePreferences({ ...C.current, ...(U || {}) });
      ((C.current = _), v(_));
      try {
        localStorage.setItem(Ef, JSON.stringify(_));
      } catch {}
      ua("applyPreferences", _);
    }
    ((0, E.useEffect)(() => {
      function U(_) {
        let bt = _ && _.data;
        if (typeof bt == "string")
          try {
            bt = JSON.parse(bt);
          } catch {
            return;
          }
        if (bt && bt.type === "floatEntered") {
          u(!0);
          return;
        }
        if (bt && bt.type === "hostPreferences") {
          w(bt);
          return;
        }
        if (bt && bt.type === "gameStats") {
          (wdb21SetTodayMs(Math.max(0, Number(bt.todayMs) || 0)),
            wdb21SetGameRunning(bt.running === !0));
          return;
        }
        if (!bt || bt.type !== "reminderDue") return;
        let ma = bt.kind === "off" ? "off" : "lunch",
          Ya = A.current,
          ha = Xe(Ya, new Date()),
          me = Tf(Ya, ha, ma, {
            preview: !1,
            remaining: Number(bt.remainingMinutes),
          });
        ua("showReminder", { kind: ma, preview: !1, payload: me });
      }
      if (window.chrome && window.chrome.webview)
        return (
          window.chrome.webview.addEventListener("message", U),
          ua("getHostPreferences"),
          ua("getGameStats"),
          () => window.chrome.webview.removeEventListener("message", U)
        );
    }, []),
      (0, E.useEffect)(() => {
        function U() {
          ua("scheduleReminders", { items: Kb(A.current, new Date()) });
        }
        U();
        let _ = window.setInterval(U, 6e4);
        return () => window.clearInterval(_);
      }, [a, b]));
    function D(U) {
      let _ = Ub(U);
      (e(U),
        n("main"),
        p(
          _
            ? "已保存，开始今天的打气！"
            : "已应用设置，但本机存储不可用，刷新后会丢失",
        ));
    }
    function z(U) {
      let _ = A.current,
        bt = Xe(_, new Date()),
        ma = U && U.kind === "off" ? "off" : "lunch",
        Ya =
          ma === "lunch"
            ? {
                preview: !0,
                remaining: Bl(
                  Math.round(Number(U.lead) || _.lunchLeadMin),
                  1,
                  je,
                ),
                text: U.text,
                lunchStart: U.lunchStart,
              }
            : { preview: !0, remaining: 5 },
        ha = Tf(_, bt, ma, Ya);
      ua("showReminder", { kind: ma, preview: !0, payload: ha });
    }
    function M() {
      (u(!0), ua("enterCapsule"));
    }
    function H() {
      (ua("exitCapsule"), u(!1));
    }
    if (i)
      return E.default.createElement(sh, {
        config: a,
        metrics: d,
        onRestore: H,
        floatItems: h.floatItems,
      });
    let B = !a.configured || l === "settings";
    return E.default.createElement(
      "div",
      { className: "wdb-app" },
      E.default.createElement(
        "div",
        { className: "wdb-layer wdb-app-layer" },
        E.default.createElement(
          "section",
          {
            id: "wdb-panel",
            className: `wdb-panel wdb-panel--window ${B ? "wdb-panel--settings" : "wdb-panel--main"}`,
            "aria-label": B ? "上班打气器 · 设置" : "上班打气器",
          },
          B
            ? E.default.createElement(Zb, {
                config: a,
                onSave: D,
                onBack: () => {
                  a.configured
                    ? n("main")
                    : p("先填好月薪和作息，保存后就能开始打气");
                },
                onPreview: z,
                onHolidaysUpdated: () => m((U) => U + 1),
                closeToTray: h.closeToTray,
                disableRemindersWhenHidden: h.disableRemindersWhenHidden,
                floatItems: h.floatItems,
                gameVolume: h.gameVolume,
                gameMuted: h.gameMuted,
                onPreferencesChange: S,
              })
            : E.default.createElement(Lb, {
                config: a,
                metrics: d,
                onSettings: () => n("settings"),
                onMinimize: M,
                onResetWindow: () => ua("resetWindow"),
                todayGameMs: wdb21TodayMs,
                gameRunning: wdb21GameRunning,
                onOpenGame: () => ua("openGame"),
              }),
        ),
      ),
      g
        ? E.default.createElement(
            "div",
            { className: "wdb-toast wdb-toast--window", role: "status" },
            E.default.createElement(et, {
              name: "check",
              size: 14,
              strokeWidth: 2.3,
            }),
            g,
          )
        : null,
    );
  }
  var ph = document.getElementById("wb-root");
  (0, Jb.createRoot)(ph).render(E.default.createElement(bh, null));
  window.__WDB_21_TEST__ = {
    normalizeFloatItems: wdb21NormalizeFloatItems,
    normalizePreferences: wdb21NormalizePreferences,
    moyeText: wdb21MoyeText,
  };
  /[?&]test=1/.test(location.search) &&
    (window.__WDB_APP_TEST__ = {
      engine: Mb,
      buildSchedule: Kb,
      makePopupPayload: Tf,
    });
})();
