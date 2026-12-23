(() => {
  var Dm = Object.create;
  var Nc = Object.defineProperty;
  var Um = Object.getOwnPropertyDescriptor;
  var Nm = Object.getOwnPropertyNames;
  var Hm = Object.getPrototypeOf,
    Bm = Object.prototype.hasOwnProperty;
  var Et = (l, t) => () => (
    t || l((t = { exports: {} }).exports, t),
    t.exports
  );
  var Ym = (l, t, a, u) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let e of Nm(t))
        !Bm.call(l, e) &&
          e !== a &&
          Nc(l, e, {
            get: () => t[e],
            enumerable: !(u = Um(t, e)) || u.enumerable,
          });
    return l;
  };
  var Hc = (l, t, a) => (
    (a = l != null ? Dm(Hm(l)) : {}),
    Ym(
      t || !l || !l.__esModule
        ? Nc(a, "default", { value: l, enumerable: !0 })
        : a,
      l,
    )
  );
  var Vc = Et((M) => {
    "use strict";
    var Jn = Symbol.for("react.transitional.element"),
      Cm = Symbol.for("react.portal"),
      qm = Symbol.for("react.fragment"),
      xm = Symbol.for("react.strict_mode"),
      Gm = Symbol.for("react.profiler"),
      Xm = Symbol.for("react.consumer"),
      Qm = Symbol.for("react.context"),
      jm = Symbol.for("react.forward_ref"),
      Zm = Symbol.for("react.suspense"),
      Vm = Symbol.for("react.memo"),
      xc = Symbol.for("react.lazy"),
      Rm = Symbol.for("react.activity"),
      Bc = Symbol.iterator;
    function Lm(l) {
      return l === null || typeof l != "object"
        ? null
        : ((l = (Bc && l[Bc]) || l["@@iterator"]),
          typeof l == "function" ? l : null);
    }
    var Gc = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      Xc = Object.assign,
      Qc = {};
    function pa(l, t, a) {
      ((this.props = l),
        (this.context = t),
        (this.refs = Qc),
        (this.updater = a || Gc));
    }
    pa.prototype.isReactComponent = {};
    pa.prototype.setState = function (l, t) {
      if (typeof l != "object" && typeof l != "function" && l != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, l, t, "setState");
    };
    pa.prototype.forceUpdate = function (l) {
      this.updater.enqueueForceUpdate(this, l, "forceUpdate");
    };
    function jc() {}
    jc.prototype = pa.prototype;
    function wn(l, t, a) {
      ((this.props = l),
        (this.context = t),
        (this.refs = Qc),
        (this.updater = a || Gc));
    }
    var kn = (wn.prototype = new jc());
    kn.constructor = wn;
    Xc(kn, pa.prototype);
    kn.isPureReactComponent = !0;
    var Yc = Array.isArray;
    function Kn() {}
    var L = { H: null, A: null, T: null, S: null },
      Zc = Object.prototype.hasOwnProperty;
    function Wn(l, t, a) {
      var u = a.ref;
      return {
        $$typeof: Jn,
        type: l,
        key: t,
        ref: u !== void 0 ? u : null,
        props: a,
      };
    }
    function Km(l, t) {
      return Wn(l.type, t, l.props);
    }
    function $n(l) {
      return typeof l == "object" && l !== null && l.$$typeof === Jn;
    }
    function Jm(l) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        l.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var Cc = /\/+/g;
    function Ln(l, t) {
      return typeof l == "object" && l !== null && l.key != null
        ? Jm("" + l.key)
        : t.toString(36);
    }
    function wm(l) {
      switch (l.status) {
        case "fulfilled":
          return l.value;
        case "rejected":
          throw l.reason;
        default:
          switch (
            (typeof l.status == "string"
              ? l.then(Kn, Kn)
              : ((l.status = "pending"),
                l.then(
                  function (t) {
                    l.status === "pending" &&
                      ((l.status = "fulfilled"), (l.value = t));
                  },
                  function (t) {
                    l.status === "pending" &&
                      ((l.status = "rejected"), (l.reason = t));
                  },
                )),
            l.status)
          ) {
            case "fulfilled":
              return l.value;
            case "rejected":
              throw l.reason;
          }
      }
      throw l;
    }
    function ra(l, t, a, u, e) {
      var n = typeof l;
      (n === "undefined" || n === "boolean") && (l = null);
      var i = !1;
      if (l === null) i = !0;
      else
        switch (n) {
          case "bigint":
          case "string":
          case "number":
            i = !0;
            break;
          case "object":
            switch (l.$$typeof) {
              case Jn:
              case Cm:
                i = !0;
                break;
              case xc:
                return ((i = l._init), ra(i(l._payload), t, a, u, e));
            }
        }
      if (i)
        return (
          (e = e(l)),
          (i = u === "" ? "." + Ln(l, 0) : u),
          Yc(e)
            ? ((a = ""),
              i != null && (a = i.replace(Cc, "$&/") + "/"),
              ra(e, t, a, "", function (m) {
                return m;
              }))
            : e != null &&
              ($n(e) &&
                (e = Km(
                  e,
                  a +
                    (e.key == null || (l && l.key === e.key)
                      ? ""
                      : ("" + e.key).replace(Cc, "$&/") + "/") +
                    i,
                )),
              t.push(e)),
          1
        );
      i = 0;
      var f = u === "" ? "." : u + ":";
      if (Yc(l))
        for (var c = 0; c < l.length; c++)
          ((u = l[c]), (n = f + Ln(u, c)), (i += ra(u, t, a, n, e)));
      else if (((c = Lm(l)), typeof c == "function"))
        for (l = c.call(l), c = 0; !(u = l.next()).done;)
          ((u = u.value), (n = f + Ln(u, c++)), (i += ra(u, t, a, n, e)));
      else if (n === "object") {
        if (typeof l.then == "function") return ra(wm(l), t, a, u, e);
        throw (
          (t = String(l)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(l).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return i;
    }
    function se(l, t, a) {
      if (l == null) return l;
      var u = [],
        e = 0;
      return (
        ra(l, u, "", "", function (n) {
          return t.call(a, n, e++);
        }),
        u
      );
    }
    function km(l) {
      if (l._status === -1) {
        var t = l._result;
        ((t = t()),
          t.then(
            function (a) {
              (l._status === 0 || l._status === -1) &&
                ((l._status = 1), (l._result = a));
            },
            function (a) {
              (l._status === 0 || l._status === -1) &&
                ((l._status = 2), (l._result = a));
            },
          ),
          l._status === -1 && ((l._status = 0), (l._result = t)));
      }
      if (l._status === 1) return l._result.default;
      throw l._result;
    }
    var qc =
        typeof reportError == "function"
          ? reportError
          : function (l) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof l == "object" &&
                    l !== null &&
                    typeof l.message == "string"
                      ? String(l.message)
                      : String(l),
                  error: l,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", l);
                return;
              }
              console.error(l);
            },
      Wm = {
        map: se,
        forEach: function (l, t, a) {
          se(
            l,
            function () {
              t.apply(this, arguments);
            },
            a,
          );
        },
        count: function (l) {
          var t = 0;
          return (
            se(l, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (l) {
          return (
            se(l, function (t) {
              return t;
            }) || []
          );
        },
        only: function (l) {
          if (!$n(l))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return l;
        },
      };
    M.Activity = Rm;
    M.Children = Wm;
    M.Component = pa;
    M.Fragment = qm;
    M.Profiler = Gm;
    M.PureComponent = wn;
    M.StrictMode = xm;
    M.Suspense = Zm;
    M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L;
    M.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (l) {
        return L.H.useMemoCache(l);
      },
    };
    M.cache = function (l) {
      return function () {
        return l.apply(null, arguments);
      };
    };
    M.cacheSignal = function () {
      return null;
    };
    M.cloneElement = function (l, t, a) {
      if (l == null)
        throw Error(
          "The argument must be a React element, but you passed " + l + ".",
        );
      var u = Xc({}, l.props),
        e = l.key;
      if (t != null)
        for (n in (t.key !== void 0 && (e = "" + t.key), t))
          !Zc.call(t, n) ||
            n === "key" ||
            n === "__self" ||
            n === "__source" ||
            (n === "ref" && t.ref === void 0) ||
            (u[n] = t[n]);
      var n = arguments.length - 2;
      if (n === 1) u.children = a;
      else if (1 < n) {
        for (var i = Array(n), f = 0; f < n; f++) i[f] = arguments[f + 2];
        u.children = i;
      }
      return Wn(l.type, e, u);
    };
    M.createContext = function (l) {
      return (
        (l = {
          $$typeof: Qm,
          _currentValue: l,
          _currentValue2: l,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (l.Provider = l),
        (l.Consumer = { $$typeof: Xm, _context: l }),
        l
      );
    };
    M.createElement = function (l, t, a) {
      var u,
        e = {},
        n = null;
      if (t != null)
        for (u in (t.key !== void 0 && (n = "" + t.key), t))
          Zc.call(t, u) &&
            u !== "key" &&
            u !== "__self" &&
            u !== "__source" &&
            (e[u] = t[u]);
      var i = arguments.length - 2;
      if (i === 1) e.children = a;
      else if (1 < i) {
        for (var f = Array(i), c = 0; c < i; c++) f[c] = arguments[c + 2];
        e.children = f;
      }
      if (l && l.defaultProps)
        for (u in ((i = l.defaultProps), i)) e[u] === void 0 && (e[u] = i[u]);
      return Wn(l, n, e);
    };
    M.createRef = function () {
      return { current: null };
    };
    M.forwardRef = function (l) {
      return { $$typeof: jm, render: l };
    };
    M.isValidElement = $n;
    M.lazy = function (l) {
      return { $$typeof: xc, _payload: { _status: -1, _result: l }, _init: km };
    };
    M.memo = function (l, t) {
      return { $$typeof: Vm, type: l, compare: t === void 0 ? null : t };
    };
    M.startTransition = function (l) {
      var t = L.T,
        a = {};
      L.T = a;
      try {
        var u = l(),
          e = L.S;
        (e !== null && e(a, u),
          typeof u == "object" &&
            u !== null &&
            typeof u.then == "function" &&
            u.then(Kn, qc));
      } catch (n) {
        qc(n);
      } finally {
        (t !== null && a.types !== null && (t.types = a.types), (L.T = t));
      }
    };
    M.unstable_useCacheRefresh = function () {
      return L.H.useCacheRefresh();
    };
    M.use = function (l) {
      return L.H.use(l);
    };
    M.useActionState = function (l, t, a) {
      return L.H.useActionState(l, t, a);
    };
    M.useCallback = function (l, t) {
      return L.H.useCallback(l, t);
    };
    M.useContext = function (l) {
      return L.H.useContext(l);
    };
    M.useDebugValue = function () {};
    M.useDeferredValue = function (l, t) {
      return L.H.useDeferredValue(l, t);
    };
    M.useEffect = function (l, t) {
      return L.H.useEffect(l, t);
    };
    M.useEffectEvent = function (l) {
      return L.H.useEffectEvent(l);
    };
    M.useId = function () {
      return L.H.useId();
    };
    M.useImperativeHandle = function (l, t, a) {
      return L.H.useImperativeHandle(l, t, a);
    };
    M.useInsertionEffect = function (l, t) {
      return L.H.useInsertionEffect(l, t);
    };
    M.useLayoutEffect = function (l, t) {
      return L.H.useLayoutEffect(l, t);
    };
    M.useMemo = function (l, t) {
      return L.H.useMemo(l, t);
    };
    M.useOptimistic = function (l, t) {
      return L.H.useOptimistic(l, t);
    };
    M.useReducer = function (l, t, a) {
      return L.H.useReducer(l, t, a);
    };
    M.useRef = function (l) {
      return L.H.useRef(l);
    };
    M.useState = function (l) {
      return L.H.useState(l);
    };
    M.useSyncExternalStore = function (l, t, a) {
      return L.H.useSyncExternalStore(l, t, a);
    };
    M.useTransition = function () {
      return L.H.useTransition();
    };
    M.version = "19.2.0";
  });
  var he = Et((qy, Rc) => {
    "use strict";
    Rc.exports = Vc();
  });
  var Pc = Et((k) => {
    "use strict";
    function li(l, t) {
      var a = l.length;
      l.push(t);
      l: for (; 0 < a;) {
        var u = (a - 1) >>> 1,
          e = l[u];
        if (0 < ye(e, t)) ((l[u] = t), (l[a] = e), (a = u));
        else break l;
      }
    }
    function Wl(l) {
      return l.length === 0 ? null : l[0];
    }
    function ge(l) {
      if (l.length === 0) return null;
      var t = l[0],
        a = l.pop();
      if (a !== t) {
        l[0] = a;
        l: for (var u = 0, e = l.length, n = e >>> 1; u < n;) {
          var i = 2 * (u + 1) - 1,
            f = l[i],
            c = i + 1,
            m = l[c];
          if (0 > ye(f, a))
            c < e && 0 > ye(m, f)
              ? ((l[u] = m), (l[c] = a), (u = c))
              : ((l[u] = f), (l[i] = a), (u = i));
          else if (c < e && 0 > ye(m, a)) ((l[u] = m), (l[c] = a), (u = c));
          else break l;
        }
      }
      return t;
    }
    function ye(l, t) {
      var a = l.sortIndex - t.sortIndex;
      return a !== 0 ? a : l.id - t.id;
    }
    k.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Lc = performance),
        (k.unstable_now = function () {
          return Lc.now();
        }))
      : ((Fn = Date),
        (Kc = Fn.now()),
        (k.unstable_now = function () {
          return Fn.now() - Kc;
        }));
    var Lc,
      Fn,
      Kc,
      at = [],
      At = [],
      $m = 1,
      ql = null,
      yl = 3,
      ti = !1,
      mu = !1,
      su = !1,
      ai = !1,
      kc = typeof setTimeout == "function" ? setTimeout : null,
      Wc = typeof clearTimeout == "function" ? clearTimeout : null,
      Jc = typeof setImmediate < "u" ? setImmediate : null;
    function ve(l) {
      for (var t = Wl(At); t !== null;) {
        if (t.callback === null) ge(At);
        else if (t.startTime <= l)
          (ge(At), (t.sortIndex = t.expirationTime), li(at, t));
        else break;
        t = Wl(At);
      }
    }
    function ui(l) {
      if (((su = !1), ve(l), !mu))
        if (Wl(at) !== null) ((mu = !0), za || ((za = !0), Sa()));
        else {
          var t = Wl(At);
          t !== null && ei(ui, t.startTime - l);
        }
    }
    var za = !1,
      hu = -1,
      $c = 5,
      Fc = -1;
    function Ic() {
      return ai ? !0 : !(k.unstable_now() - Fc < $c);
    }
    function In() {
      if (((ai = !1), za)) {
        var l = k.unstable_now();
        Fc = l;
        var t = !0;
        try {
          l: {
            ((mu = !1), su && ((su = !1), Wc(hu), (hu = -1)), (ti = !0));
            var a = yl;
            try {
              t: {
                for (
                  ve(l), ql = Wl(at);
                  ql !== null && !(ql.expirationTime > l && Ic());
                ) {
                  var u = ql.callback;
                  if (typeof u == "function") {
                    ((ql.callback = null), (yl = ql.priorityLevel));
                    var e = u(ql.expirationTime <= l);
                    if (((l = k.unstable_now()), typeof e == "function")) {
                      ((ql.callback = e), ve(l), (t = !0));
                      break t;
                    }
                    (ql === Wl(at) && ge(at), ve(l));
                  } else ge(at);
                  ql = Wl(at);
                }
                if (ql !== null) t = !0;
                else {
                  var n = Wl(At);
                  (n !== null && ei(ui, n.startTime - l), (t = !1));
                }
              }
              break l;
            } finally {
              ((ql = null), (yl = a), (ti = !1));
            }
            t = void 0;
          }
        } finally {
          t ? Sa() : (za = !1);
        }
      }
    }
    var Sa;
    typeof Jc == "function"
      ? (Sa = function () {
          Jc(In);
        })
      : typeof MessageChannel < "u"
        ? ((Pn = new MessageChannel()),
          (wc = Pn.port2),
          (Pn.port1.onmessage = In),
          (Sa = function () {
            wc.postMessage(null);
          }))
        : (Sa = function () {
            kc(In, 0);
          });
    var Pn, wc;
    function ei(l, t) {
      hu = kc(function () {
        l(k.unstable_now());
      }, t);
    }
    k.unstable_IdlePriority = 5;
    k.unstable_ImmediatePriority = 1;
    k.unstable_LowPriority = 4;
    k.unstable_NormalPriority = 3;
    k.unstable_Profiling = null;
    k.unstable_UserBlockingPriority = 2;
    k.unstable_cancelCallback = function (l) {
      l.callback = null;
    };
    k.unstable_forceFrameRate = function (l) {
      0 > l || 125 < l
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : ($c = 0 < l ? Math.floor(1e3 / l) : 5);
    };
    k.unstable_getCurrentPriorityLevel = function () {
      return yl;
    };
    k.unstable_next = function (l) {
      switch (yl) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = yl;
      }
      var a = yl;
      yl = t;
      try {
        return l();
      } finally {
        yl = a;
      }
    };
    k.unstable_requestPaint = function () {
      ai = !0;
    };
    k.unstable_runWithPriority = function (l, t) {
      switch (l) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          l = 3;
      }
      var a = yl;
      yl = l;
      try {
        return t();
      } finally {
        yl = a;
      }
    };
    k.unstable_scheduleCallback = function (l, t, a) {
      var u = k.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? u + a : u))
          : (a = u),
        l)
      ) {
        case 1:
          var e = -1;
          break;
        case 2:
          e = 250;
          break;
        case 5:
          e = 1073741823;
          break;
        case 4:
          e = 1e4;
          break;
        default:
          e = 5e3;
      }
      return (
        (e = a + e),
        (l = {
          id: $m++,
          callback: t,
          priorityLevel: l,
          startTime: a,
          expirationTime: e,
          sortIndex: -1,
        }),
        a > u
          ? ((l.sortIndex = a),
            li(At, l),
            Wl(at) === null &&
              l === Wl(At) &&
              (su ? (Wc(hu), (hu = -1)) : (su = !0), ei(ui, a - u)))
          : ((l.sortIndex = e),
            li(at, l),
            mu || ti || ((mu = !0), za || ((za = !0), Sa()))),
        l
      );
    };
    k.unstable_shouldYield = Ic;
    k.unstable_wrapCallback = function (l) {
      var t = yl;
      return function () {
        var a = yl;
        yl = t;
        try {
          return l.apply(this, arguments);
        } finally {
          yl = a;
        }
      };
    };
  });
  var t0 = Et((Gy, l0) => {
    "use strict";
    l0.exports = Pc();
  });
  var u0 = Et((gl) => {
    "use strict";
    var Fm = he();
    function a0(l) {
      var t = "https://react.dev/errors/" + l;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        l +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Mt() {}
    var vl = {
        d: {
          f: Mt,
          r: function () {
            throw Error(a0(522));
          },
          D: Mt,
          C: Mt,
          L: Mt,
          m: Mt,
          X: Mt,
          S: Mt,
          M: Mt,
        },
        p: 0,
        findDOMNode: null,
      },
      Im = Symbol.for("react.portal");
    function Pm(l, t, a) {
      var u =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: Im,
        key: u == null ? null : "" + u,
        children: l,
        containerInfo: t,
        implementation: a,
      };
    }
    var yu = Fm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function be(l, t) {
      if (l === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : "";
    }
    gl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = vl;
    gl.createPortal = function (l, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
        throw Error(a0(299));
      return Pm(l, t, null, a);
    };
    gl.flushSync = function (l) {
      var t = yu.T,
        a = vl.p;
      try {
        if (((yu.T = null), (vl.p = 2), l)) return l();
      } finally {
        ((yu.T = t), (vl.p = a), vl.d.f());
      }
    };
    gl.preconnect = function (l, t) {
      typeof l == "string" &&
        (t
          ? ((t = t.crossOrigin),
            (t =
              typeof t == "string"
                ? t === "use-credentials"
                  ? t
                  : ""
                : void 0))
          : (t = null),
        vl.d.C(l, t));
    };
    gl.prefetchDNS = function (l) {
      typeof l == "string" && vl.d.D(l);
    };
    gl.preinit = function (l, t) {
      if (typeof l == "string" && t && typeof t.as == "string") {
        var a = t.as,
          u = be(a, t.crossOrigin),
          e = typeof t.integrity == "string" ? t.integrity : void 0,
          n = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        a === "style"
          ? vl.d.S(l, typeof t.precedence == "string" ? t.precedence : void 0, {
              crossOrigin: u,
              integrity: e,
              fetchPriority: n,
            })
          : a === "script" &&
            vl.d.X(l, {
              crossOrigin: u,
              integrity: e,
              fetchPriority: n,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
      }
    };
    gl.preinitModule = function (l, t) {
      if (typeof l == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var a = be(t.as, t.crossOrigin);
            vl.d.M(l, {
              crossOrigin: a,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
          }
        } else t == null && vl.d.M(l);
    };
    gl.preload = function (l, t) {
      if (
        typeof l == "string" &&
        typeof t == "object" &&
        t !== null &&
        typeof t.as == "string"
      ) {
        var a = t.as,
          u = be(a, t.crossOrigin);
        vl.d.L(l, a, {
          crossOrigin: u,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority:
            typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy:
            typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet:
            typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0,
        });
      }
    };
    gl.preloadModule = function (l, t) {
      if (typeof l == "string")
        if (t) {
          var a = be(t.as, t.crossOrigin);
          vl.d.m(l, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: a,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          });
        } else vl.d.m(l);
    };
    gl.requestFormReset = function (l) {
      vl.d.r(l);
    };
    gl.unstable_batchedUpdates = function (l, t) {
      return l(t);
    };
    gl.useFormState = function (l, t, a) {
      return yu.H.useFormState(l, t, a);
    };
    gl.useFormStatus = function () {
      return yu.H.useHostTransitionStatus();
    };
    gl.version = "19.2.0";
  });
  var i0 = Et((Qy, n0) => {
    "use strict";
    function e0() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e0);
        } catch (l) {
          console.error(l);
        }
    }
    (e0(), (n0.exports = u0()));
  });
  var pm = Et((Rn) => {
    "use strict";
    var nl = t0(),
      B1 = he(),
      ls = i0();
    function r(l) {
      var t = "https://react.dev/errors/" + l;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        l +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Y1(l) {
      return !(
        !l ||
        (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
      );
    }
    function le(l) {
      var t = l,
        a = l;
      if (l.alternate) for (; t.return;) t = t.return;
      else {
        l = t;
        do ((t = l), (t.flags & 4098) !== 0 && (a = t.return), (l = t.return));
        while (l);
      }
      return t.tag === 3 ? a : null;
    }
    function C1(l) {
      if (l.tag === 13) {
        var t = l.memoizedState;
        if (
          (t === null &&
            ((l = l.alternate), l !== null && (t = l.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function q1(l) {
      if (l.tag === 31) {
        var t = l.memoizedState;
        if (
          (t === null &&
            ((l = l.alternate), l !== null && (t = l.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function f0(l) {
      if (le(l) !== l) throw Error(r(188));
    }
    function ts(l) {
      var t = l.alternate;
      if (!t) {
        if (((t = le(l)), t === null)) throw Error(r(188));
        return t !== l ? null : l;
      }
      for (var a = l, u = t; ;) {
        var e = a.return;
        if (e === null) break;
        var n = e.alternate;
        if (n === null) {
          if (((u = e.return), u !== null)) {
            a = u;
            continue;
          }
          break;
        }
        if (e.child === n.child) {
          for (n = e.child; n;) {
            if (n === a) return (f0(e), l);
            if (n === u) return (f0(e), t);
            n = n.sibling;
          }
          throw Error(r(188));
        }
        if (a.return !== u.return) ((a = e), (u = n));
        else {
          for (var i = !1, f = e.child; f;) {
            if (f === a) {
              ((i = !0), (a = e), (u = n));
              break;
            }
            if (f === u) {
              ((i = !0), (u = e), (a = n));
              break;
            }
            f = f.sibling;
          }
          if (!i) {
            for (f = n.child; f;) {
              if (f === a) {
                ((i = !0), (a = n), (u = e));
                break;
              }
              if (f === u) {
                ((i = !0), (u = n), (a = e));
                break;
              }
              f = f.sibling;
            }
            if (!i) throw Error(r(189));
          }
        }
        if (a.alternate !== u) throw Error(r(190));
      }
      if (a.tag !== 3) throw Error(r(188));
      return a.stateNode.current === a ? l : t;
    }
    function x1(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l;
      for (l = l.child; l !== null;) {
        if (((t = x1(l)), t !== null)) return t;
        l = l.sibling;
      }
      return null;
    }
    var w = Object.assign,
      as = Symbol.for("react.element"),
      re = Symbol.for("react.transitional.element"),
      Tu = Symbol.for("react.portal"),
      _a = Symbol.for("react.fragment"),
      G1 = Symbol.for("react.strict_mode"),
      Xi = Symbol.for("react.profiler"),
      X1 = Symbol.for("react.consumer"),
      dt = Symbol.for("react.context"),
      Cf = Symbol.for("react.forward_ref"),
      Qi = Symbol.for("react.suspense"),
      ji = Symbol.for("react.suspense_list"),
      qf = Symbol.for("react.memo"),
      Ot = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    var Zi = Symbol.for("react.activity");
    Symbol.for("react.legacy_hidden");
    Symbol.for("react.tracing_marker");
    var us = Symbol.for("react.memo_cache_sentinel");
    Symbol.for("react.view_transition");
    var c0 = Symbol.iterator;
    function vu(l) {
      return l === null || typeof l != "object"
        ? null
        : ((l = (c0 && l[c0]) || l["@@iterator"]),
          typeof l == "function" ? l : null);
    }
    var es = Symbol.for("react.client.reference");
    function Vi(l) {
      if (l == null) return null;
      if (typeof l == "function")
        return l.$$typeof === es ? null : l.displayName || l.name || null;
      if (typeof l == "string") return l;
      switch (l) {
        case _a:
          return "Fragment";
        case Xi:
          return "Profiler";
        case G1:
          return "StrictMode";
        case Qi:
          return "Suspense";
        case ji:
          return "SuspenseList";
        case Zi:
          return "Activity";
      }
      if (typeof l == "object")
        switch (l.$$typeof) {
          case Tu:
            return "Portal";
          case dt:
            return l.displayName || "Context";
          case X1:
            return (l._context.displayName || "Context") + ".Consumer";
          case Cf:
            var t = l.render;
            return (
              (l = l.displayName),
              l ||
                ((l = t.displayName || t.name || ""),
                (l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef")),
              l
            );
          case qf:
            return (
              (t = l.displayName || null),
              t !== null ? t : Vi(l.type) || "Memo"
            );
          case Ot:
            ((t = l._payload), (l = l._init));
            try {
              return Vi(l(t));
            } catch {}
        }
      return null;
    }
    var Eu = Array.isArray,
      A = B1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      x = ls.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ua = { pending: !1, data: null, method: null, action: null },
      Ri = [],
      Da = -1;
    function lt(l) {
      return { current: l };
    }
    function cl(l) {
      0 > Da || ((l.current = Ri[Da]), (Ri[Da] = null), Da--);
    }
    function R(l, t) {
      (Da++, (Ri[Da] = l.current), (l.current = t));
    }
    var Pl = lt(null),
      ju = lt(null),
      Gt = lt(null),
      Fe = lt(null);
    function Ie(l, t) {
      switch ((R(Gt, t), R(ju, l), R(Pl, null), t.nodeType)) {
        case 9:
        case 11:
          l = (l = t.documentElement) && (l = l.namespaceURI) ? v1(l) : 0;
          break;
        default:
          if (((l = t.tagName), (t = t.namespaceURI)))
            ((t = v1(t)), (l = nm(t, l)));
          else
            switch (l) {
              case "svg":
                l = 1;
                break;
              case "math":
                l = 2;
                break;
              default:
                l = 0;
            }
      }
      (cl(Pl), R(Pl, l));
    }
    function Ja() {
      (cl(Pl), cl(ju), cl(Gt));
    }
    function Li(l) {
      l.memoizedState !== null && R(Fe, l);
      var t = Pl.current,
        a = nm(t, l.type);
      t !== a && (R(ju, l), R(Pl, a));
    }
    function Pe(l) {
      (ju.current === l && (cl(Pl), cl(ju)),
        Fe.current === l && (cl(Fe), (Fu._currentValue = ua)));
    }
    var ni, o0;
    function Pt(l) {
      if (ni === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          ((ni = (t && t[1]) || ""),
            (o0 =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        ni +
        l +
        o0
      );
    }
    var ii = !1;
    function fi(l, t) {
      if (!l || ii) return "";
      ii = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var u = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var b = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(b.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(b, []);
                  } catch (y) {
                    var h = y;
                  }
                  Reflect.construct(l, [], b);
                } else {
                  try {
                    b.call();
                  } catch (y) {
                    h = y;
                  }
                  l.call(b.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (y) {
                  h = y;
                }
                (b = l()) &&
                  typeof b.catch == "function" &&
                  b.catch(function () {});
              }
            } catch (y) {
              if (y && h && typeof y.stack == "string")
                return [y.stack, h.stack];
            }
            return [null, null];
          },
        };
        u.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var e = Object.getOwnPropertyDescriptor(
          u.DetermineComponentFrameRoot,
          "name",
        );
        e &&
          e.configurable &&
          Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var n = u.DetermineComponentFrameRoot(),
          i = n[0],
          f = n[1];
        if (i && f) {
          var c = i.split(`
`),
            m = f.split(`
`);
          for (
            e = u = 0;
            u < c.length && !c[u].includes("DetermineComponentFrameRoot");
          )
            u++;
          for (; e < m.length && !m[e].includes("DetermineComponentFrameRoot");)
            e++;
          if (u === c.length || e === m.length)
            for (
              u = c.length - 1, e = m.length - 1;
              1 <= u && 0 <= e && c[u] !== m[e];
            )
              e--;
          for (; 1 <= u && 0 <= e; u--, e--)
            if (c[u] !== m[e]) {
              if (u !== 1 || e !== 1)
                do
                  if ((u--, e--, 0 > e || c[u] !== m[e])) {
                    var v =
                      `
` + c[u].replace(" at new ", " at ");
                    return (
                      l.displayName &&
                        v.includes("<anonymous>") &&
                        (v = v.replace("<anonymous>", l.displayName)),
                      v
                    );
                  }
                while (1 <= u && 0 <= e);
              break;
            }
        }
      } finally {
        ((ii = !1), (Error.prepareStackTrace = a));
      }
      return (a = l ? l.displayName || l.name : "") ? Pt(a) : "";
    }
    function ns(l, t) {
      switch (l.tag) {
        case 26:
        case 27:
        case 5:
          return Pt(l.type);
        case 16:
          return Pt("Lazy");
        case 13:
          return l.child !== t && t !== null
            ? Pt("Suspense Fallback")
            : Pt("Suspense");
        case 19:
          return Pt("SuspenseList");
        case 0:
        case 15:
          return fi(l.type, !1);
        case 11:
          return fi(l.type.render, !1);
        case 1:
          return fi(l.type, !0);
        case 31:
          return Pt("Activity");
        default:
          return "";
      }
    }
    function d0(l) {
      try {
        var t = "",
          a = null;
        do ((t += ns(l, a)), (a = l), (l = l.return));
        while (l);
        return t;
      } catch (u) {
        return (
          `
Error generating stack: ` +
          u.message +
          `
` +
          u.stack
        );
      }
    }
    var Ki = Object.prototype.hasOwnProperty,
      xf = nl.unstable_scheduleCallback,
      ci = nl.unstable_cancelCallback,
      is = nl.unstable_shouldYield,
      fs = nl.unstable_requestPaint,
      Ul = nl.unstable_now,
      cs = nl.unstable_getCurrentPriorityLevel,
      Q1 = nl.unstable_ImmediatePriority,
      j1 = nl.unstable_UserBlockingPriority,
      ln = nl.unstable_NormalPriority,
      os = nl.unstable_LowPriority,
      Z1 = nl.unstable_IdlePriority,
      ds = nl.log,
      ms = nl.unstable_setDisableYieldValue,
      te = null,
      Nl = null;
    function Bt(l) {
      if (
        (typeof ds == "function" && ms(l),
        Nl && typeof Nl.setStrictMode == "function")
      )
        try {
          Nl.setStrictMode(te, l);
        } catch {}
    }
    var Hl = Math.clz32 ? Math.clz32 : ys,
      ss = Math.log,
      hs = Math.LN2;
    function ys(l) {
      return ((l >>>= 0), l === 0 ? 32 : (31 - ((ss(l) / hs) | 0)) | 0);
    }
    var pe = 256,
      Se = 262144,
      ze = 4194304;
    function la(l) {
      var t = l & 42;
      if (t !== 0) return t;
      switch (l & -l) {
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
          return l & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return l & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return l & 62914560;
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
          return l;
      }
    }
    function _n(l, t, a) {
      var u = l.pendingLanes;
      if (u === 0) return 0;
      var e = 0,
        n = l.suspendedLanes,
        i = l.pingedLanes;
      l = l.warmLanes;
      var f = u & 134217727;
      return (
        f !== 0
          ? ((u = f & ~n),
            u !== 0
              ? (e = la(u))
              : ((i &= f),
                i !== 0
                  ? (e = la(i))
                  : a || ((a = f & ~l), a !== 0 && (e = la(a)))))
          : ((f = u & ~n),
            f !== 0
              ? (e = la(f))
              : i !== 0
                ? (e = la(i))
                : a || ((a = u & ~l), a !== 0 && (e = la(a)))),
        e === 0
          ? 0
          : t !== 0 &&
              t !== e &&
              (t & n) === 0 &&
              ((n = e & -e),
              (a = t & -t),
              n >= a || (n === 32 && (a & 4194048) !== 0))
            ? t
            : e
      );
    }
    function ae(l, t) {
      return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
    }
    function vs(l, t) {
      switch (l) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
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
          return t + 5e3;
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
    function V1() {
      var l = ze;
      return ((ze <<= 1), (ze & 62914560) === 0 && (ze = 4194304), l);
    }
    function oi(l) {
      for (var t = [], a = 0; 31 > a; a++) t.push(l);
      return t;
    }
    function ue(l, t) {
      ((l.pendingLanes |= t),
        t !== 268435456 &&
          ((l.suspendedLanes = 0), (l.pingedLanes = 0), (l.warmLanes = 0)));
    }
    function gs(l, t, a, u, e, n) {
      var i = l.pendingLanes;
      ((l.pendingLanes = a),
        (l.suspendedLanes = 0),
        (l.pingedLanes = 0),
        (l.warmLanes = 0),
        (l.expiredLanes &= a),
        (l.entangledLanes &= a),
        (l.errorRecoveryDisabledLanes &= a),
        (l.shellSuspendCounter = 0));
      var f = l.entanglements,
        c = l.expirationTimes,
        m = l.hiddenUpdates;
      for (a = i & ~a; 0 < a;) {
        var v = 31 - Hl(a),
          b = 1 << v;
        ((f[v] = 0), (c[v] = -1));
        var h = m[v];
        if (h !== null)
          for (m[v] = null, v = 0; v < h.length; v++) {
            var y = h[v];
            y !== null && (y.lane &= -536870913);
          }
        a &= ~b;
      }
      (u !== 0 && R1(l, u, 0),
        n !== 0 &&
          e === 0 &&
          l.tag !== 0 &&
          (l.suspendedLanes |= n & ~(i & ~t)));
    }
    function R1(l, t, a) {
      ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
      var u = 31 - Hl(t);
      ((l.entangledLanes |= t),
        (l.entanglements[u] = l.entanglements[u] | 1073741824 | (a & 261930)));
    }
    function L1(l, t) {
      var a = (l.entangledLanes |= t);
      for (l = l.entanglements; a;) {
        var u = 31 - Hl(a),
          e = 1 << u;
        ((e & t) | (l[u] & t) && (l[u] |= t), (a &= ~e));
      }
    }
    function K1(l, t) {
      var a = t & -t;
      return (
        (a = (a & 42) !== 0 ? 1 : Gf(a)),
        (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
      );
    }
    function Gf(l) {
      switch (l) {
        case 2:
          l = 1;
          break;
        case 8:
          l = 4;
          break;
        case 32:
          l = 16;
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
          l = 128;
          break;
        case 268435456:
          l = 134217728;
          break;
        default:
          l = 0;
      }
      return l;
    }
    function Xf(l) {
      return (
        (l &= -l),
        2 < l ? (8 < l ? ((l & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function J1() {
      var l = x.p;
      return l !== 0 ? l : ((l = window.event), l === void 0 ? 32 : gm(l.type));
    }
    function m0(l, t) {
      var a = x.p;
      try {
        return ((x.p = l), t());
      } finally {
        x.p = a;
      }
    }
    var $t = Math.random().toString(36).slice(2),
      dl = "__reactFiber$" + $t,
      El = "__reactProps$" + $t,
      uu = "__reactContainer$" + $t,
      Ji = "__reactEvents$" + $t,
      bs = "__reactListeners$" + $t,
      rs = "__reactHandles$" + $t,
      s0 = "__reactResources$" + $t,
      ee = "__reactMarker$" + $t;
    function Qf(l) {
      (delete l[dl], delete l[El], delete l[Ji], delete l[bs], delete l[rs]);
    }
    function Ua(l) {
      var t = l[dl];
      if (t) return t;
      for (var a = l.parentNode; a;) {
        if ((t = a[uu] || a[dl])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (l = S1(l); l !== null;) {
              if ((a = l[dl])) return a;
              l = S1(l);
            }
          return t;
        }
        ((l = a), (a = l.parentNode));
      }
      return null;
    }
    function eu(l) {
      if ((l = l[dl] || l[uu])) {
        var t = l.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return l;
      }
      return null;
    }
    function Au(l) {
      var t = l.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
      throw Error(r(33));
    }
    function Qa(l) {
      var t = l[s0];
      return (
        t ||
          (t = l[s0] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function fl(l) {
      l[ee] = !0;
    }
    var w1 = new Set(),
      k1 = {};
    function ha(l, t) {
      (wa(l, t), wa(l + "Capture", t));
    }
    function wa(l, t) {
      for (k1[l] = t, l = 0; l < t.length; l++) w1.add(t[l]);
    }
    var ps = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      h0 = {},
      y0 = {};
    function Ss(l) {
      return Ki.call(y0, l)
        ? !0
        : Ki.call(h0, l)
          ? !1
          : ps.test(l)
            ? (y0[l] = !0)
            : ((h0[l] = !0), !1);
    }
    function xe(l, t, a) {
      if (Ss(t))
        if (a === null) l.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              l.removeAttribute(t);
              return;
            case "boolean":
              var u = t.toLowerCase().slice(0, 5);
              if (u !== "data-" && u !== "aria-") {
                l.removeAttribute(t);
                return;
              }
          }
          l.setAttribute(t, "" + a);
        }
    }
    function Te(l, t, a) {
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            l.removeAttribute(t);
            return;
        }
        l.setAttribute(t, "" + a);
      }
    }
    function ut(l, t, a, u) {
      if (u === null) l.removeAttribute(a);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            l.removeAttribute(a);
            return;
        }
        l.setAttributeNS(t, a, "" + u);
      }
    }
    function Gl(l) {
      switch (typeof l) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return l;
        case "object":
          return l;
        default:
          return "";
      }
    }
    function W1(l) {
      var t = l.type;
      return (
        (l = l.nodeName) &&
        l.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function zs(l, t, a) {
      var u = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
      if (
        !l.hasOwnProperty(t) &&
        typeof u < "u" &&
        typeof u.get == "function" &&
        typeof u.set == "function"
      ) {
        var e = u.get,
          n = u.set;
        return (
          Object.defineProperty(l, t, {
            configurable: !0,
            get: function () {
              return e.call(this);
            },
            set: function (i) {
              ((a = "" + i), n.call(this, i));
            },
          }),
          Object.defineProperty(l, t, { enumerable: u.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (i) {
              a = "" + i;
            },
            stopTracking: function () {
              ((l._valueTracker = null), delete l[t]);
            },
          }
        );
      }
    }
    function wi(l) {
      if (!l._valueTracker) {
        var t = W1(l) ? "checked" : "value";
        l._valueTracker = zs(l, t, "" + l[t]);
      }
    }
    function $1(l) {
      if (!l) return !1;
      var t = l._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        u = "";
      return (
        l && (u = W1(l) ? (l.checked ? "true" : "false") : l.value),
        (l = u),
        l !== a ? (t.setValue(l), !0) : !1
      );
    }
    function tn(l) {
      if (
        ((l = l || (typeof document < "u" ? document : void 0)), typeof l > "u")
      )
        return null;
      try {
        return l.activeElement || l.body;
      } catch {
        return l.body;
      }
    }
    var Ts = /[\n"\\]/g;
    function jl(l) {
      return l.replace(Ts, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function ki(l, t, a, u, e, n, i, f) {
      ((l.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (l.type = i)
          : l.removeAttribute("type"),
        t != null
          ? i === "number"
            ? ((t === 0 && l.value === "") || l.value != t) &&
              (l.value = "" + Gl(t))
            : l.value !== "" + Gl(t) && (l.value = "" + Gl(t))
          : (i !== "submit" && i !== "reset") || l.removeAttribute("value"),
        t != null
          ? Wi(l, i, Gl(t))
          : a != null
            ? Wi(l, i, Gl(a))
            : u != null && l.removeAttribute("value"),
        e == null && n != null && (l.defaultChecked = !!n),
        e != null &&
          (l.checked = e && typeof e != "function" && typeof e != "symbol"),
        f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean"
          ? (l.name = "" + Gl(f))
          : l.removeAttribute("name"));
    }
    function F1(l, t, a, u, e, n, i, f) {
      if (
        (n != null &&
          typeof n != "function" &&
          typeof n != "symbol" &&
          typeof n != "boolean" &&
          (l.type = n),
        t != null || a != null)
      ) {
        if (!((n !== "submit" && n !== "reset") || t != null)) {
          wi(l);
          return;
        }
        ((a = a != null ? "" + Gl(a) : ""),
          (t = t != null ? "" + Gl(t) : a),
          f || t === l.value || (l.value = t),
          (l.defaultValue = t));
      }
      ((u = u ?? e),
        (u = typeof u != "function" && typeof u != "symbol" && !!u),
        (l.checked = f ? l.checked : !!u),
        (l.defaultChecked = !!u),
        i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (l.name = i),
        wi(l));
    }
    function Wi(l, t, a) {
      (t === "number" && tn(l.ownerDocument) === l) ||
        l.defaultValue === "" + a ||
        (l.defaultValue = "" + a);
    }
    function ja(l, t, a, u) {
      if (((l = l.options), t)) {
        t = {};
        for (var e = 0; e < a.length; e++) t["$" + a[e]] = !0;
        for (a = 0; a < l.length; a++)
          ((e = t.hasOwnProperty("$" + l[a].value)),
            l[a].selected !== e && (l[a].selected = e),
            e && u && (l[a].defaultSelected = !0));
      } else {
        for (a = "" + Gl(a), t = null, e = 0; e < l.length; e++) {
          if (l[e].value === a) {
            ((l[e].selected = !0), u && (l[e].defaultSelected = !0));
            return;
          }
          t !== null || l[e].disabled || (t = l[e]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function I1(l, t, a) {
      if (
        t != null &&
        ((t = "" + Gl(t)), t !== l.value && (l.value = t), a == null)
      ) {
        l.defaultValue !== t && (l.defaultValue = t);
        return;
      }
      l.defaultValue = a != null ? "" + Gl(a) : "";
    }
    function P1(l, t, a, u) {
      if (t == null) {
        if (u != null) {
          if (a != null) throw Error(r(92));
          if (Eu(u)) {
            if (1 < u.length) throw Error(r(93));
            u = u[0];
          }
          a = u;
        }
        (a == null && (a = ""), (t = a));
      }
      ((a = Gl(t)),
        (l.defaultValue = a),
        (u = l.textContent),
        u === a && u !== "" && u !== null && (l.value = u),
        wi(l));
    }
    function ka(l, t) {
      if (t) {
        var a = l.firstChild;
        if (a && a === l.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      l.textContent = t;
    }
    var Es = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function v0(l, t, a) {
      var u = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? u
          ? l.setProperty(t, "")
          : t === "float"
            ? (l.cssFloat = "")
            : (l[t] = "")
        : u
          ? l.setProperty(t, a)
          : typeof a != "number" || a === 0 || Es.has(t)
            ? t === "float"
              ? (l.cssFloat = a)
              : (l[t] = ("" + a).trim())
            : (l[t] = a + "px");
    }
    function lo(l, t, a) {
      if (t != null && typeof t != "object") throw Error(r(62));
      if (((l = l.style), a != null)) {
        for (var u in a)
          !a.hasOwnProperty(u) ||
            (t != null && t.hasOwnProperty(u)) ||
            (u.indexOf("--") === 0
              ? l.setProperty(u, "")
              : u === "float"
                ? (l.cssFloat = "")
                : (l[u] = ""));
        for (var e in t)
          ((u = t[e]), t.hasOwnProperty(e) && a[e] !== u && v0(l, e, u));
      } else for (var n in t) t.hasOwnProperty(n) && v0(l, n, t[n]);
    }
    function jf(l) {
      if (l.indexOf("-") === -1) return !1;
      switch (l) {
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
    var As = new Map([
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
      Ms =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Ge(l) {
      return Ms.test("" + l)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : l;
    }
    function mt() {}
    var $i = null;
    function Zf(l) {
      return (
        (l = l.target || l.srcElement || window),
        l.correspondingUseElement && (l = l.correspondingUseElement),
        l.nodeType === 3 ? l.parentNode : l
      );
    }
    var Na = null,
      Za = null;
    function g0(l) {
      var t = eu(l);
      if (t && (l = t.stateNode)) {
        var a = l[El] || null;
        l: switch (((l = t.stateNode), t.type)) {
          case "input":
            if (
              (ki(
                l,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name,
              ),
              (t = a.name),
              a.type === "radio" && t != null)
            ) {
              for (a = l; a.parentNode;) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + jl("" + t) + '"][type="radio"]',
                ),
                  t = 0;
                t < a.length;
                t++
              ) {
                var u = a[t];
                if (u !== l && u.form === l.form) {
                  var e = u[El] || null;
                  if (!e) throw Error(r(90));
                  ki(
                    u,
                    e.value,
                    e.defaultValue,
                    e.defaultValue,
                    e.checked,
                    e.defaultChecked,
                    e.type,
                    e.name,
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                ((u = a[t]), u.form === l.form && $1(u));
            }
            break l;
          case "textarea":
            I1(l, a.value, a.defaultValue);
            break l;
          case "select":
            ((t = a.value), t != null && ja(l, !!a.multiple, t, !1));
        }
      }
    }
    var di = !1;
    function to(l, t, a) {
      if (di) return l(t, a);
      di = !0;
      try {
        var u = l(t);
        return u;
      } finally {
        if (
          ((di = !1),
          (Na !== null || Za !== null) &&
            (Qn(), Na && ((t = Na), (l = Za), (Za = Na = null), g0(t), l)))
        )
          for (t = 0; t < l.length; t++) g0(l[t]);
      }
    }
    function Zu(l, t) {
      var a = l.stateNode;
      if (a === null) return null;
      var u = a[El] || null;
      if (u === null) return null;
      a = u[t];
      l: switch (t) {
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
          ((u = !u.disabled) ||
            ((l = l.type),
            (u = !(
              l === "button" ||
              l === "input" ||
              l === "select" ||
              l === "textarea"
            ))),
            (l = !u));
          break l;
        default:
          l = !1;
      }
      if (l) return null;
      if (a && typeof a != "function") throw Error(r(231, t, typeof a));
      return a;
    }
    var gt = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Fi = !1;
    if (gt)
      try {
        ((Ta = {}),
          Object.defineProperty(Ta, "passive", {
            get: function () {
              Fi = !0;
            },
          }),
          window.addEventListener("test", Ta, Ta),
          window.removeEventListener("test", Ta, Ta));
      } catch {
        Fi = !1;
      }
    var Ta,
      Yt = null,
      Vf = null,
      Xe = null;
    function ao() {
      if (Xe) return Xe;
      var l,
        t = Vf,
        a = t.length,
        u,
        e = "value" in Yt ? Yt.value : Yt.textContent,
        n = e.length;
      for (l = 0; l < a && t[l] === e[l]; l++);
      var i = a - l;
      for (u = 1; u <= i && t[a - u] === e[n - u]; u++);
      return (Xe = e.slice(l, 1 < u ? 1 - u : void 0));
    }
    function Qe(l) {
      var t = l.keyCode;
      return (
        "charCode" in l
          ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
          : (l = t),
        l === 10 && (l = 13),
        32 <= l || l === 13 ? l : 0
      );
    }
    function Ee() {
      return !0;
    }
    function b0() {
      return !1;
    }
    function Al(l) {
      function t(a, u, e, n, i) {
        ((this._reactName = a),
          (this._targetInst = e),
          (this.type = u),
          (this.nativeEvent = n),
          (this.target = i),
          (this.currentTarget = null));
        for (var f in l)
          l.hasOwnProperty(f) && ((a = l[f]), (this[f] = a ? a(n) : n[f]));
        return (
          (this.isDefaultPrevented = (
            n.defaultPrevented != null
              ? n.defaultPrevented
              : n.returnValue === !1
          )
            ? Ee
            : b0),
          (this.isPropagationStopped = b0),
          this
        );
      }
      return (
        w(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = Ee));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = Ee));
          },
          persist: function () {},
          isPersistent: Ee,
        }),
        t
      );
    }
    var ya = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (l) {
          return l.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Dn = Al(ya),
      ne = w({}, ya, { view: 0, detail: 0 }),
      Os = Al(ne),
      mi,
      si,
      gu,
      Un = w({}, ne, {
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
        getModifierState: Rf,
        button: 0,
        buttons: 0,
        relatedTarget: function (l) {
          return l.relatedTarget === void 0
            ? l.fromElement === l.srcElement
              ? l.toElement
              : l.fromElement
            : l.relatedTarget;
        },
        movementX: function (l) {
          return "movementX" in l
            ? l.movementX
            : (l !== gu &&
                (gu && l.type === "mousemove"
                  ? ((mi = l.screenX - gu.screenX),
                    (si = l.screenY - gu.screenY))
                  : (si = mi = 0),
                (gu = l)),
              mi);
        },
        movementY: function (l) {
          return "movementY" in l ? l.movementY : si;
        },
      }),
      r0 = Al(Un),
      _s = w({}, Un, { dataTransfer: 0 }),
      Ds = Al(_s),
      Us = w({}, ne, { relatedTarget: 0 }),
      hi = Al(Us),
      Ns = w({}, ya, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Hs = Al(Ns),
      Bs = w({}, ya, {
        clipboardData: function (l) {
          return "clipboardData" in l ? l.clipboardData : window.clipboardData;
        },
      }),
      Ys = Al(Bs),
      Cs = w({}, ya, { data: 0 }),
      p0 = Al(Cs),
      qs = {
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
      xs = {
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
      Gs = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Xs(l) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(l)
        : (l = Gs[l])
          ? !!t[l]
          : !1;
    }
    function Rf() {
      return Xs;
    }
    var Qs = w({}, ne, {
        key: function (l) {
          if (l.key) {
            var t = qs[l.key] || l.key;
            if (t !== "Unidentified") return t;
          }
          return l.type === "keypress"
            ? ((l = Qe(l)), l === 13 ? "Enter" : String.fromCharCode(l))
            : l.type === "keydown" || l.type === "keyup"
              ? xs[l.keyCode] || "Unidentified"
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
        getModifierState: Rf,
        charCode: function (l) {
          return l.type === "keypress" ? Qe(l) : 0;
        },
        keyCode: function (l) {
          return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
        },
        which: function (l) {
          return l.type === "keypress"
            ? Qe(l)
            : l.type === "keydown" || l.type === "keyup"
              ? l.keyCode
              : 0;
        },
      }),
      js = Al(Qs),
      Zs = w({}, Un, {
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
      S0 = Al(Zs),
      Vs = w({}, ne, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Rf,
      }),
      Rs = Al(Vs),
      Ls = w({}, ya, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Ks = Al(Ls),
      Js = w({}, Un, {
        deltaX: function (l) {
          return "deltaX" in l
            ? l.deltaX
            : "wheelDeltaX" in l
              ? -l.wheelDeltaX
              : 0;
        },
        deltaY: function (l) {
          return "deltaY" in l
            ? l.deltaY
            : "wheelDeltaY" in l
              ? -l.wheelDeltaY
              : "wheelDelta" in l
                ? -l.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      ws = Al(Js),
      ks = w({}, ya, { newState: 0, oldState: 0 }),
      Ws = Al(ks),
      $s = [9, 13, 27, 32],
      Lf = gt && "CompositionEvent" in window,
      _u = null;
    gt && "documentMode" in document && (_u = document.documentMode);
    var Fs = gt && "TextEvent" in window && !_u,
      uo = gt && (!Lf || (_u && 8 < _u && 11 >= _u)),
      z0 = " ",
      T0 = !1;
    function eo(l, t) {
      switch (l) {
        case "keyup":
          return $s.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function no(l) {
      return (
        (l = l.detail),
        typeof l == "object" && "data" in l ? l.data : null
      );
    }
    var Ha = !1;
    function Is(l, t) {
      switch (l) {
        case "compositionend":
          return no(t);
        case "keypress":
          return t.which !== 32 ? null : ((T0 = !0), z0);
        case "textInput":
          return ((l = t.data), l === z0 && T0 ? null : l);
        default:
          return null;
      }
    }
    function Ps(l, t) {
      if (Ha)
        return l === "compositionend" || (!Lf && eo(l, t))
          ? ((l = ao()), (Xe = Vf = Yt = null), (Ha = !1), l)
          : null;
      switch (l) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return uo && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var lh = {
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
    function E0(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return t === "input" ? !!lh[l.type] : t === "textarea";
    }
    function io(l, t, a, u) {
      (Na ? (Za ? Za.push(u) : (Za = [u])) : (Na = u),
        (t = Sn(t, "onChange")),
        0 < t.length &&
          ((a = new Dn("onChange", "change", null, a, u)),
          l.push({ event: a, listeners: t })));
    }
    var Du = null,
      Vu = null;
    function th(l) {
      am(l, 0);
    }
    function Nn(l) {
      var t = Au(l);
      if ($1(t)) return l;
    }
    function A0(l, t) {
      if (l === "change") return t;
    }
    var fo = !1;
    gt &&
      (gt
        ? ((Me = "oninput" in document),
          Me ||
            ((yi = document.createElement("div")),
            yi.setAttribute("oninput", "return;"),
            (Me = typeof yi.oninput == "function")),
          (Ae = Me))
        : (Ae = !1),
      (fo = Ae && (!document.documentMode || 9 < document.documentMode)));
    var Ae, Me, yi;
    function M0() {
      Du && (Du.detachEvent("onpropertychange", co), (Vu = Du = null));
    }
    function co(l) {
      if (l.propertyName === "value" && Nn(Vu)) {
        var t = [];
        (io(t, Vu, l, Zf(l)), to(th, t));
      }
    }
    function ah(l, t, a) {
      l === "focusin"
        ? (M0(), (Du = t), (Vu = a), Du.attachEvent("onpropertychange", co))
        : l === "focusout" && M0();
    }
    function uh(l) {
      if (l === "selectionchange" || l === "keyup" || l === "keydown")
        return Nn(Vu);
    }
    function eh(l, t) {
      if (l === "click") return Nn(t);
    }
    function nh(l, t) {
      if (l === "input" || l === "change") return Nn(t);
    }
    function ih(l, t) {
      return (l === t && (l !== 0 || 1 / l === 1 / t)) || (l !== l && t !== t);
    }
    var Yl = typeof Object.is == "function" ? Object.is : ih;
    function Ru(l, t) {
      if (Yl(l, t)) return !0;
      if (
        typeof l != "object" ||
        l === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(l),
        u = Object.keys(t);
      if (a.length !== u.length) return !1;
      for (u = 0; u < a.length; u++) {
        var e = a[u];
        if (!Ki.call(t, e) || !Yl(l[e], t[e])) return !1;
      }
      return !0;
    }
    function O0(l) {
      for (; l && l.firstChild;) l = l.firstChild;
      return l;
    }
    function _0(l, t) {
      var a = O0(l);
      l = 0;
      for (var u; a;) {
        if (a.nodeType === 3) {
          if (((u = l + a.textContent.length), l <= t && u >= t))
            return { node: a, offset: t - l };
          l = u;
        }
        l: {
          for (; a;) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break l;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = O0(a);
      }
    }
    function oo(l, t) {
      return l && t
        ? l === t
          ? !0
          : l && l.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? oo(l, t.parentNode)
              : "contains" in l
                ? l.contains(t)
                : l.compareDocumentPosition
                  ? !!(l.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function mo(l) {
      l =
        l != null &&
        l.ownerDocument != null &&
        l.ownerDocument.defaultView != null
          ? l.ownerDocument.defaultView
          : window;
      for (var t = tn(l.document); t instanceof l.HTMLIFrameElement;) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) l = t.contentWindow;
        else break;
        t = tn(l.document);
      }
      return t;
    }
    function Kf(l) {
      var t = l && l.nodeName && l.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (l.type === "text" ||
            l.type === "search" ||
            l.type === "tel" ||
            l.type === "url" ||
            l.type === "password")) ||
          t === "textarea" ||
          l.contentEditable === "true")
      );
    }
    var fh = gt && "documentMode" in document && 11 >= document.documentMode,
      Ba = null,
      Ii = null,
      Uu = null,
      Pi = !1;
    function D0(l, t, a) {
      var u =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Pi ||
        Ba == null ||
        Ba !== tn(u) ||
        ((u = Ba),
        "selectionStart" in u && Kf(u)
          ? (u = { start: u.selectionStart, end: u.selectionEnd })
          : ((u = (
              (u.ownerDocument && u.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (u = {
              anchorNode: u.anchorNode,
              anchorOffset: u.anchorOffset,
              focusNode: u.focusNode,
              focusOffset: u.focusOffset,
            })),
        (Uu && Ru(Uu, u)) ||
          ((Uu = u),
          (u = Sn(Ii, "onSelect")),
          0 < u.length &&
            ((t = new Dn("onSelect", "select", null, t, a)),
            l.push({ event: t, listeners: u }),
            (t.target = Ba))));
    }
    function It(l, t) {
      var a = {};
      return (
        (a[l.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + l] = "webkit" + t),
        (a["Moz" + l] = "moz" + t),
        a
      );
    }
    var Ya = {
        animationend: It("Animation", "AnimationEnd"),
        animationiteration: It("Animation", "AnimationIteration"),
        animationstart: It("Animation", "AnimationStart"),
        transitionrun: It("Transition", "TransitionRun"),
        transitionstart: It("Transition", "TransitionStart"),
        transitioncancel: It("Transition", "TransitionCancel"),
        transitionend: It("Transition", "TransitionEnd"),
      },
      vi = {},
      so = {};
    gt &&
      ((so = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Ya.animationend.animation,
        delete Ya.animationiteration.animation,
        delete Ya.animationstart.animation),
      "TransitionEvent" in window || delete Ya.transitionend.transition);
    function va(l) {
      if (vi[l]) return vi[l];
      if (!Ya[l]) return l;
      var t = Ya[l],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in so) return (vi[l] = t[a]);
      return l;
    }
    var ho = va("animationend"),
      yo = va("animationiteration"),
      vo = va("animationstart"),
      ch = va("transitionrun"),
      oh = va("transitionstart"),
      dh = va("transitioncancel"),
      go = va("transitionend"),
      bo = new Map(),
      lf =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    lf.push("scrollEnd");
    function kl(l, t) {
      (bo.set(l, t), ha(t, [l]));
    }
    var an =
        typeof reportError == "function"
          ? reportError
          : function (l) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof l == "object" &&
                    l !== null &&
                    typeof l.message == "string"
                      ? String(l.message)
                      : String(l),
                  error: l,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", l);
                return;
              }
              console.error(l);
            },
      xl = [],
      Ca = 0,
      Jf = 0;
    function Hn() {
      for (var l = Ca, t = (Jf = Ca = 0); t < l;) {
        var a = xl[t];
        xl[t++] = null;
        var u = xl[t];
        xl[t++] = null;
        var e = xl[t];
        xl[t++] = null;
        var n = xl[t];
        if (((xl[t++] = null), u !== null && e !== null)) {
          var i = u.pending;
          (i === null ? (e.next = e) : ((e.next = i.next), (i.next = e)),
            (u.pending = e));
        }
        n !== 0 && ro(a, e, n);
      }
    }
    function Bn(l, t, a, u) {
      ((xl[Ca++] = l),
        (xl[Ca++] = t),
        (xl[Ca++] = a),
        (xl[Ca++] = u),
        (Jf |= u),
        (l.lanes |= u),
        (l = l.alternate),
        l !== null && (l.lanes |= u));
    }
    function wf(l, t, a, u) {
      return (Bn(l, t, a, u), un(l));
    }
    function ga(l, t) {
      return (Bn(l, null, null, t), un(l));
    }
    function ro(l, t, a) {
      l.lanes |= a;
      var u = l.alternate;
      u !== null && (u.lanes |= a);
      for (var e = !1, n = l.return; n !== null;)
        ((n.childLanes |= a),
          (u = n.alternate),
          u !== null && (u.childLanes |= a),
          n.tag === 22 &&
            ((l = n.stateNode), l === null || l._visibility & 1 || (e = !0)),
          (l = n),
          (n = n.return));
      return l.tag === 3
        ? ((n = l.stateNode),
          e &&
            t !== null &&
            ((e = 31 - Hl(a)),
            (l = n.hiddenUpdates),
            (u = l[e]),
            u === null ? (l[e] = [t]) : u.push(t),
            (t.lane = a | 536870912)),
          n)
        : null;
    }
    function un(l) {
      if (50 < Xu) throw ((Xu = 0), (Tf = null), Error(r(185)));
      for (var t = l.return; t !== null;) ((l = t), (t = l.return));
      return l.tag === 3 ? l.stateNode : null;
    }
    var qa = {};
    function mh(l, t, a, u) {
      ((this.tag = l),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = u),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function _l(l, t, a, u) {
      return new mh(l, t, a, u);
    }
    function kf(l) {
      return ((l = l.prototype), !(!l || !l.isReactComponent));
    }
    function ht(l, t) {
      var a = l.alternate;
      return (
        a === null
          ? ((a = _l(l.tag, t, l.key, l.mode)),
            (a.elementType = l.elementType),
            (a.type = l.type),
            (a.stateNode = l.stateNode),
            (a.alternate = l),
            (l.alternate = a))
          : ((a.pendingProps = t),
            (a.type = l.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = l.flags & 65011712),
        (a.childLanes = l.childLanes),
        (a.lanes = l.lanes),
        (a.child = l.child),
        (a.memoizedProps = l.memoizedProps),
        (a.memoizedState = l.memoizedState),
        (a.updateQueue = l.updateQueue),
        (t = l.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = l.sibling),
        (a.index = l.index),
        (a.ref = l.ref),
        (a.refCleanup = l.refCleanup),
        a
      );
    }
    function po(l, t) {
      l.flags &= 65011714;
      var a = l.alternate;
      return (
        a === null
          ? ((l.childLanes = 0),
            (l.lanes = t),
            (l.child = null),
            (l.subtreeFlags = 0),
            (l.memoizedProps = null),
            (l.memoizedState = null),
            (l.updateQueue = null),
            (l.dependencies = null),
            (l.stateNode = null))
          : ((l.childLanes = a.childLanes),
            (l.lanes = a.lanes),
            (l.child = a.child),
            (l.subtreeFlags = 0),
            (l.deletions = null),
            (l.memoizedProps = a.memoizedProps),
            (l.memoizedState = a.memoizedState),
            (l.updateQueue = a.updateQueue),
            (l.type = a.type),
            (t = a.dependencies),
            (l.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        l
      );
    }
    function je(l, t, a, u, e, n) {
      var i = 0;
      if (((u = l), typeof l == "function")) kf(l) && (i = 1);
      else if (typeof l == "string")
        i = yy(l, a, Pl.current)
          ? 26
          : l === "html" || l === "head" || l === "body"
            ? 27
            : 5;
      else
        l: switch (l) {
          case Zi:
            return (
              (l = _l(31, a, t, e)),
              (l.elementType = Zi),
              (l.lanes = n),
              l
            );
          case _a:
            return ea(a.children, e, n, t);
          case G1:
            ((i = 8), (e |= 24));
            break;
          case Xi:
            return (
              (l = _l(12, a, t, e | 2)),
              (l.elementType = Xi),
              (l.lanes = n),
              l
            );
          case Qi:
            return (
              (l = _l(13, a, t, e)),
              (l.elementType = Qi),
              (l.lanes = n),
              l
            );
          case ji:
            return (
              (l = _l(19, a, t, e)),
              (l.elementType = ji),
              (l.lanes = n),
              l
            );
          default:
            if (typeof l == "object" && l !== null)
              switch (l.$$typeof) {
                case dt:
                  i = 10;
                  break l;
                case X1:
                  i = 9;
                  break l;
                case Cf:
                  i = 11;
                  break l;
                case qf:
                  i = 14;
                  break l;
                case Ot:
                  ((i = 16), (u = null));
                  break l;
              }
            ((i = 29),
              (a = Error(r(130, l === null ? "null" : typeof l, ""))),
              (u = null));
        }
      return (
        (t = _l(i, a, t, e)),
        (t.elementType = l),
        (t.type = u),
        (t.lanes = n),
        t
      );
    }
    function ea(l, t, a, u) {
      return ((l = _l(7, l, u, t)), (l.lanes = a), l);
    }
    function gi(l, t, a) {
      return ((l = _l(6, l, null, t)), (l.lanes = a), l);
    }
    function So(l) {
      var t = _l(18, null, null, 0);
      return ((t.stateNode = l), t);
    }
    function bi(l, t, a) {
      return (
        (t = _l(4, l.children !== null ? l.children : [], l.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: l.containerInfo,
          pendingChildren: null,
          implementation: l.implementation,
        }),
        t
      );
    }
    var U0 = new WeakMap();
    function Zl(l, t) {
      if (typeof l == "object" && l !== null) {
        var a = U0.get(l);
        return a !== void 0
          ? a
          : ((t = { value: l, source: t, stack: d0(t) }), U0.set(l, t), t);
      }
      return { value: l, source: t, stack: d0(t) };
    }
    var xa = [],
      Ga = 0,
      en = null,
      Lu = 0,
      Xl = [],
      Ql = 0,
      Jt = null,
      $l = 1,
      Fl = "";
    function ct(l, t) {
      ((xa[Ga++] = Lu), (xa[Ga++] = en), (en = l), (Lu = t));
    }
    function zo(l, t, a) {
      ((Xl[Ql++] = $l), (Xl[Ql++] = Fl), (Xl[Ql++] = Jt), (Jt = l));
      var u = $l;
      l = Fl;
      var e = 32 - Hl(u) - 1;
      ((u &= ~(1 << e)), (a += 1));
      var n = 32 - Hl(t) + e;
      if (30 < n) {
        var i = e - (e % 5);
        ((n = (u & ((1 << i) - 1)).toString(32)),
          (u >>= i),
          (e -= i),
          ($l = (1 << (32 - Hl(t) + e)) | (a << e) | u),
          (Fl = n + l));
      } else (($l = (1 << n) | (a << e) | u), (Fl = l));
    }
    function Wf(l) {
      l.return !== null && (ct(l, 1), zo(l, 1, 0));
    }
    function $f(l) {
      for (; l === en;)
        ((en = xa[--Ga]), (xa[Ga] = null), (Lu = xa[--Ga]), (xa[Ga] = null));
      for (; l === Jt;)
        ((Jt = Xl[--Ql]),
          (Xl[Ql] = null),
          (Fl = Xl[--Ql]),
          (Xl[Ql] = null),
          ($l = Xl[--Ql]),
          (Xl[Ql] = null));
    }
    function To(l, t) {
      ((Xl[Ql++] = $l),
        (Xl[Ql++] = Fl),
        (Xl[Ql++] = Jt),
        ($l = t.id),
        (Fl = t.overflow),
        (Jt = l));
    }
    var ml = null,
      J = null,
      B = !1,
      Xt = null,
      Vl = !1,
      tf = Error(r(519));
    function wt(l) {
      var t = Error(
        r(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (Ku(Zl(t, l)), tf);
    }
    function N0(l) {
      var t = l.stateNode,
        a = l.type,
        u = l.memoizedProps;
      switch (((t[dl] = l), (t[El] = u), a)) {
        case "dialog":
          (D("cancel", t), D("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          D("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Wu.length; a++) D(Wu[a], t);
          break;
        case "source":
          D("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (D("error", t), D("load", t));
          break;
        case "details":
          D("toggle", t);
          break;
        case "input":
          (D("invalid", t),
            F1(
              t,
              u.value,
              u.defaultValue,
              u.checked,
              u.defaultChecked,
              u.type,
              u.name,
              !0,
            ));
          break;
        case "select":
          D("invalid", t);
          break;
        case "textarea":
          (D("invalid", t), P1(t, u.value, u.defaultValue, u.children));
      }
      ((a = u.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        t.textContent === "" + a ||
        u.suppressHydrationWarning === !0 ||
        em(t.textContent, a)
          ? (u.popover != null && (D("beforetoggle", t), D("toggle", t)),
            u.onScroll != null && D("scroll", t),
            u.onScrollEnd != null && D("scrollend", t),
            u.onClick != null && (t.onclick = mt),
            (t = !0))
          : (t = !1),
        t || wt(l, !0));
    }
    function H0(l) {
      for (ml = l.return; ml;)
        switch (ml.tag) {
          case 5:
          case 31:
          case 13:
            Vl = !1;
            return;
          case 27:
          case 3:
            Vl = !0;
            return;
          default:
            ml = ml.return;
        }
    }
    function Ea(l) {
      if (l !== ml) return !1;
      if (!B) return (H0(l), (B = !0), !1);
      var t = l.tag,
        a;
      if (
        ((a = t !== 3 && t !== 27) &&
          ((a = t === 5) &&
            ((a = l.type),
            (a =
              !(a !== "form" && a !== "button") ||
              _f(l.type, l.memoizedProps))),
          (a = !a)),
        a && J && wt(l),
        H0(l),
        t === 13)
      ) {
        if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
          throw Error(r(317));
        J = p1(l);
      } else if (t === 31) {
        if (((l = l.memoizedState), (l = l !== null ? l.dehydrated : null), !l))
          throw Error(r(317));
        J = p1(l);
      } else
        t === 27
          ? ((t = J), Ft(l.type) ? ((l = Hf), (Hf = null), (J = l)) : (J = t))
          : (J = ml ? Ll(l.stateNode.nextSibling) : null);
      return !0;
    }
    function ca() {
      ((J = ml = null), (B = !1));
    }
    function ri() {
      var l = Xt;
      return (
        l !== null &&
          (zl === null ? (zl = l) : zl.push.apply(zl, l), (Xt = null)),
        l
      );
    }
    function Ku(l) {
      Xt === null ? (Xt = [l]) : Xt.push(l);
    }
    var af = lt(null),
      ba = null,
      st = null;
    function Dt(l, t, a) {
      (R(af, t._currentValue), (t._currentValue = a));
    }
    function yt(l) {
      ((l._currentValue = af.current), cl(af));
    }
    function uf(l, t, a) {
      for (; l !== null;) {
        var u = l.alternate;
        if (
          ((l.childLanes & t) !== t
            ? ((l.childLanes |= t), u !== null && (u.childLanes |= t))
            : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t),
          l === a)
        )
          break;
        l = l.return;
      }
    }
    function ef(l, t, a, u) {
      var e = l.child;
      for (e !== null && (e.return = l); e !== null;) {
        var n = e.dependencies;
        if (n !== null) {
          var i = e.child;
          n = n.firstContext;
          l: for (; n !== null;) {
            var f = n;
            n = e;
            for (var c = 0; c < t.length; c++)
              if (f.context === t[c]) {
                ((n.lanes |= a),
                  (f = n.alternate),
                  f !== null && (f.lanes |= a),
                  uf(n.return, a, l),
                  u || (i = null));
                break l;
              }
            n = f.next;
          }
        } else if (e.tag === 18) {
          if (((i = e.return), i === null)) throw Error(r(341));
          ((i.lanes |= a),
            (n = i.alternate),
            n !== null && (n.lanes |= a),
            uf(i, a, l),
            (i = null));
        } else i = e.child;
        if (i !== null) i.return = e;
        else
          for (i = e; i !== null;) {
            if (i === l) {
              i = null;
              break;
            }
            if (((e = i.sibling), e !== null)) {
              ((e.return = i.return), (i = e));
              break;
            }
            i = i.return;
          }
        e = i;
      }
    }
    function nu(l, t, a, u) {
      l = null;
      for (var e = t, n = !1; e !== null;) {
        if (!n) {
          if ((e.flags & 524288) !== 0) n = !0;
          else if ((e.flags & 262144) !== 0) break;
        }
        if (e.tag === 10) {
          var i = e.alternate;
          if (i === null) throw Error(r(387));
          if (((i = i.memoizedProps), i !== null)) {
            var f = e.type;
            Yl(e.pendingProps.value, i.value) ||
              (l !== null ? l.push(f) : (l = [f]));
          }
        } else if (e === Fe.current) {
          if (((i = e.alternate), i === null)) throw Error(r(387));
          i.memoizedState.memoizedState !== e.memoizedState.memoizedState &&
            (l !== null ? l.push(Fu) : (l = [Fu]));
        }
        e = e.return;
      }
      (l !== null && ef(t, l, a, u), (t.flags |= 262144));
    }
    function nn(l) {
      for (l = l.firstContext; l !== null;) {
        if (!Yl(l.context._currentValue, l.memoizedValue)) return !0;
        l = l.next;
      }
      return !1;
    }
    function oa(l) {
      ((ba = l),
        (st = null),
        (l = l.dependencies),
        l !== null && (l.firstContext = null));
    }
    function sl(l) {
      return Eo(ba, l);
    }
    function Oe(l, t) {
      return (ba === null && oa(l), Eo(l, t));
    }
    function Eo(l, t) {
      var a = t._currentValue;
      if (((t = { context: t, memoizedValue: a, next: null }), st === null)) {
        if (l === null) throw Error(r(308));
        ((st = t),
          (l.dependencies = { lanes: 0, firstContext: t }),
          (l.flags |= 524288));
      } else st = st.next = t;
      return a;
    }
    var sh =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var l = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, u) {
                    l.push(u);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  l.forEach(function (a) {
                    return a();
                  }));
              };
            },
      hh = nl.unstable_scheduleCallback,
      yh = nl.unstable_NormalPriority,
      al = {
        $$typeof: dt,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Ff() {
      return { controller: new sh(), data: new Map(), refCount: 0 };
    }
    function ie(l) {
      (l.refCount--,
        l.refCount === 0 &&
          hh(yh, function () {
            l.controller.abort();
          }));
    }
    var Nu = null,
      nf = 0,
      Wa = 0,
      Va = null;
    function vh(l, t) {
      if (Nu === null) {
        var a = (Nu = []);
        ((nf = 0),
          (Wa = Tc()),
          (Va = {
            status: "pending",
            value: void 0,
            then: function (u) {
              a.push(u);
            },
          }));
      }
      return (nf++, t.then(B0, B0), t);
    }
    function B0() {
      if (--nf === 0 && Nu !== null) {
        Va !== null && (Va.status = "fulfilled");
        var l = Nu;
        ((Nu = null), (Wa = 0), (Va = null));
        for (var t = 0; t < l.length; t++) (0, l[t])();
      }
    }
    function gh(l, t) {
      var a = [],
        u = {
          status: "pending",
          value: null,
          reason: null,
          then: function (e) {
            a.push(e);
          },
        };
      return (
        l.then(
          function () {
            ((u.status = "fulfilled"), (u.value = t));
            for (var e = 0; e < a.length; e++) (0, a[e])(t);
          },
          function (e) {
            for (u.status = "rejected", u.reason = e, e = 0; e < a.length; e++)
              (0, a[e])(void 0);
          },
        ),
        u
      );
    }
    var Y0 = A.S;
    A.S = function (l, t) {
      ((Gd = Ul()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          vh(l, t),
        Y0 !== null && Y0(l, t));
    };
    var na = lt(null);
    function If() {
      var l = na.current;
      return l !== null ? l : V.pooledCache;
    }
    function Ze(l, t) {
      t === null ? R(na, na.current) : R(na, t.pool);
    }
    function Ao() {
      var l = If();
      return l === null ? null : { parent: al._currentValue, pool: l };
    }
    var iu = Error(r(460)),
      Pf = Error(r(474)),
      Yn = Error(r(542)),
      fn = { then: function () {} };
    function C0(l) {
      return ((l = l.status), l === "fulfilled" || l === "rejected");
    }
    function Mo(l, t, a) {
      switch (
        ((a = l[a]),
        a === void 0 ? l.push(t) : a !== t && (t.then(mt, mt), (t = a)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw ((l = t.reason), x0(l), l);
        default:
          if (typeof t.status == "string") t.then(mt, mt);
          else {
            if (((l = V), l !== null && 100 < l.shellSuspendCounter))
              throw Error(r(482));
            ((l = t),
              (l.status = "pending"),
              l.then(
                function (u) {
                  if (t.status === "pending") {
                    var e = t;
                    ((e.status = "fulfilled"), (e.value = u));
                  }
                },
                function (u) {
                  if (t.status === "pending") {
                    var e = t;
                    ((e.status = "rejected"), (e.reason = u));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((l = t.reason), x0(l), l);
          }
          throw ((ia = t), iu);
      }
    }
    function ta(l) {
      try {
        var t = l._init;
        return t(l._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((ia = a), iu)
          : a;
      }
    }
    var ia = null;
    function q0() {
      if (ia === null) throw Error(r(459));
      var l = ia;
      return ((ia = null), l);
    }
    function x0(l) {
      if (l === iu || l === Yn) throw Error(r(483));
    }
    var Ra = null,
      Ju = 0;
    function _e(l) {
      var t = Ju;
      return ((Ju += 1), Ra === null && (Ra = []), Mo(Ra, l, t));
    }
    function bu(l, t) {
      ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
    }
    function De(l, t) {
      throw t.$$typeof === as
        ? Error(r(525))
        : ((l = Object.prototype.toString.call(t)),
          Error(
            r(
              31,
              l === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : l,
            ),
          ));
    }
    function Oo(l) {
      function t(d, o) {
        if (l) {
          var s = d.deletions;
          s === null ? ((d.deletions = [o]), (d.flags |= 16)) : s.push(o);
        }
      }
      function a(d, o) {
        if (!l) return null;
        for (; o !== null;) (t(d, o), (o = o.sibling));
        return null;
      }
      function u(d) {
        for (var o = new Map(); d !== null;)
          (d.key !== null ? o.set(d.key, d) : o.set(d.index, d),
            (d = d.sibling));
        return o;
      }
      function e(d, o) {
        return ((d = ht(d, o)), (d.index = 0), (d.sibling = null), d);
      }
      function n(d, o, s) {
        return (
          (d.index = s),
          l
            ? ((s = d.alternate),
              s !== null
                ? ((s = s.index), s < o ? ((d.flags |= 67108866), o) : s)
                : ((d.flags |= 67108866), o))
            : ((d.flags |= 1048576), o)
        );
      }
      function i(d) {
        return (l && d.alternate === null && (d.flags |= 67108866), d);
      }
      function f(d, o, s, g) {
        return o === null || o.tag !== 6
          ? ((o = gi(s, d.mode, g)), (o.return = d), o)
          : ((o = e(o, s)), (o.return = d), o);
      }
      function c(d, o, s, g) {
        var T = s.type;
        return T === _a
          ? v(d, o, s.props.children, g, s.key)
          : o !== null &&
              (o.elementType === T ||
                (typeof T == "object" &&
                  T !== null &&
                  T.$$typeof === Ot &&
                  ta(T) === o.type))
            ? ((o = e(o, s.props)), bu(o, s), (o.return = d), o)
            : ((o = je(s.type, s.key, s.props, null, d.mode, g)),
              bu(o, s),
              (o.return = d),
              o);
      }
      function m(d, o, s, g) {
        return o === null ||
          o.tag !== 4 ||
          o.stateNode.containerInfo !== s.containerInfo ||
          o.stateNode.implementation !== s.implementation
          ? ((o = bi(s, d.mode, g)), (o.return = d), o)
          : ((o = e(o, s.children || [])), (o.return = d), o);
      }
      function v(d, o, s, g, T) {
        return o === null || o.tag !== 7
          ? ((o = ea(s, d.mode, g, T)), (o.return = d), o)
          : ((o = e(o, s)), (o.return = d), o);
      }
      function b(d, o, s) {
        if (
          (typeof o == "string" && o !== "") ||
          typeof o == "number" ||
          typeof o == "bigint"
        )
          return ((o = gi("" + o, d.mode, s)), (o.return = d), o);
        if (typeof o == "object" && o !== null) {
          switch (o.$$typeof) {
            case re:
              return (
                (s = je(o.type, o.key, o.props, null, d.mode, s)),
                bu(s, o),
                (s.return = d),
                s
              );
            case Tu:
              return ((o = bi(o, d.mode, s)), (o.return = d), o);
            case Ot:
              return ((o = ta(o)), b(d, o, s));
          }
          if (Eu(o) || vu(o))
            return ((o = ea(o, d.mode, s, null)), (o.return = d), o);
          if (typeof o.then == "function") return b(d, _e(o), s);
          if (o.$$typeof === dt) return b(d, Oe(d, o), s);
          De(d, o);
        }
        return null;
      }
      function h(d, o, s, g) {
        var T = o !== null ? o.key : null;
        if (
          (typeof s == "string" && s !== "") ||
          typeof s == "number" ||
          typeof s == "bigint"
        )
          return T !== null ? null : f(d, o, "" + s, g);
        if (typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case re:
              return s.key === T ? c(d, o, s, g) : null;
            case Tu:
              return s.key === T ? m(d, o, s, g) : null;
            case Ot:
              return ((s = ta(s)), h(d, o, s, g));
          }
          if (Eu(s) || vu(s)) return T !== null ? null : v(d, o, s, g, null);
          if (typeof s.then == "function") return h(d, o, _e(s), g);
          if (s.$$typeof === dt) return h(d, o, Oe(d, s), g);
          De(d, s);
        }
        return null;
      }
      function y(d, o, s, g, T) {
        if (
          (typeof g == "string" && g !== "") ||
          typeof g == "number" ||
          typeof g == "bigint"
        )
          return ((d = d.get(s) || null), f(o, d, "" + g, T));
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case re:
              return (
                (d = d.get(g.key === null ? s : g.key) || null),
                c(o, d, g, T)
              );
            case Tu:
              return (
                (d = d.get(g.key === null ? s : g.key) || null),
                m(o, d, g, T)
              );
            case Ot:
              return ((g = ta(g)), y(d, o, s, g, T));
          }
          if (Eu(g) || vu(g))
            return ((d = d.get(s) || null), v(o, d, g, T, null));
          if (typeof g.then == "function") return y(d, o, s, _e(g), T);
          if (g.$$typeof === dt) return y(d, o, s, Oe(o, g), T);
          De(o, g);
        }
        return null;
      }
      function S(d, o, s, g) {
        for (
          var T = null, Y = null, z = o, _ = (o = 0), N = null;
          z !== null && _ < s.length;
          _++
        ) {
          z.index > _ ? ((N = z), (z = null)) : (N = z.sibling);
          var C = h(d, z, s[_], g);
          if (C === null) {
            z === null && (z = N);
            break;
          }
          (l && z && C.alternate === null && t(d, z),
            (o = n(C, o, _)),
            Y === null ? (T = C) : (Y.sibling = C),
            (Y = C),
            (z = N));
        }
        if (_ === s.length) return (a(d, z), B && ct(d, _), T);
        if (z === null) {
          for (; _ < s.length; _++)
            ((z = b(d, s[_], g)),
              z !== null &&
                ((o = n(z, o, _)),
                Y === null ? (T = z) : (Y.sibling = z),
                (Y = z)));
          return (B && ct(d, _), T);
        }
        for (z = u(z); _ < s.length; _++)
          ((N = y(z, d, _, s[_], g)),
            N !== null &&
              (l &&
                N.alternate !== null &&
                z.delete(N.key === null ? _ : N.key),
              (o = n(N, o, _)),
              Y === null ? (T = N) : (Y.sibling = N),
              (Y = N)));
        return (
          l &&
            z.forEach(function (Tt) {
              return t(d, Tt);
            }),
          B && ct(d, _),
          T
        );
      }
      function E(d, o, s, g) {
        if (s == null) throw Error(r(151));
        for (
          var T = null, Y = null, z = o, _ = (o = 0), N = null, C = s.next();
          z !== null && !C.done;
          _++, C = s.next()
        ) {
          z.index > _ ? ((N = z), (z = null)) : (N = z.sibling);
          var Tt = h(d, z, C.value, g);
          if (Tt === null) {
            z === null && (z = N);
            break;
          }
          (l && z && Tt.alternate === null && t(d, z),
            (o = n(Tt, o, _)),
            Y === null ? (T = Tt) : (Y.sibling = Tt),
            (Y = Tt),
            (z = N));
        }
        if (C.done) return (a(d, z), B && ct(d, _), T);
        if (z === null) {
          for (; !C.done; _++, C = s.next())
            ((C = b(d, C.value, g)),
              C !== null &&
                ((o = n(C, o, _)),
                Y === null ? (T = C) : (Y.sibling = C),
                (Y = C)));
          return (B && ct(d, _), T);
        }
        for (z = u(z); !C.done; _++, C = s.next())
          ((C = y(z, d, _, C.value, g)),
            C !== null &&
              (l &&
                C.alternate !== null &&
                z.delete(C.key === null ? _ : C.key),
              (o = n(C, o, _)),
              Y === null ? (T = C) : (Y.sibling = C),
              (Y = C)));
        return (
          l &&
            z.forEach(function (_m) {
              return t(d, _m);
            }),
          B && ct(d, _),
          T
        );
      }
      function Q(d, o, s, g) {
        if (
          (typeof s == "object" &&
            s !== null &&
            s.type === _a &&
            s.key === null &&
            (s = s.props.children),
          typeof s == "object" && s !== null)
        ) {
          switch (s.$$typeof) {
            case re:
              l: {
                for (var T = s.key; o !== null;) {
                  if (o.key === T) {
                    if (((T = s.type), T === _a)) {
                      if (o.tag === 7) {
                        (a(d, o.sibling),
                          (g = e(o, s.props.children)),
                          (g.return = d),
                          (d = g));
                        break l;
                      }
                    } else if (
                      o.elementType === T ||
                      (typeof T == "object" &&
                        T !== null &&
                        T.$$typeof === Ot &&
                        ta(T) === o.type)
                    ) {
                      (a(d, o.sibling),
                        (g = e(o, s.props)),
                        bu(g, s),
                        (g.return = d),
                        (d = g));
                      break l;
                    }
                    a(d, o);
                    break;
                  } else t(d, o);
                  o = o.sibling;
                }
                s.type === _a
                  ? ((g = ea(s.props.children, d.mode, g, s.key)),
                    (g.return = d),
                    (d = g))
                  : ((g = je(s.type, s.key, s.props, null, d.mode, g)),
                    bu(g, s),
                    (g.return = d),
                    (d = g));
              }
              return i(d);
            case Tu:
              l: {
                for (T = s.key; o !== null;) {
                  if (o.key === T)
                    if (
                      o.tag === 4 &&
                      o.stateNode.containerInfo === s.containerInfo &&
                      o.stateNode.implementation === s.implementation
                    ) {
                      (a(d, o.sibling),
                        (g = e(o, s.children || [])),
                        (g.return = d),
                        (d = g));
                      break l;
                    } else {
                      a(d, o);
                      break;
                    }
                  else t(d, o);
                  o = o.sibling;
                }
                ((g = bi(s, d.mode, g)), (g.return = d), (d = g));
              }
              return i(d);
            case Ot:
              return ((s = ta(s)), Q(d, o, s, g));
          }
          if (Eu(s)) return S(d, o, s, g);
          if (vu(s)) {
            if (((T = vu(s)), typeof T != "function")) throw Error(r(150));
            return ((s = T.call(s)), E(d, o, s, g));
          }
          if (typeof s.then == "function") return Q(d, o, _e(s), g);
          if (s.$$typeof === dt) return Q(d, o, Oe(d, s), g);
          De(d, s);
        }
        return (typeof s == "string" && s !== "") ||
          typeof s == "number" ||
          typeof s == "bigint"
          ? ((s = "" + s),
            o !== null && o.tag === 6
              ? (a(d, o.sibling), (g = e(o, s)), (g.return = d), (d = g))
              : (a(d, o), (g = gi(s, d.mode, g)), (g.return = d), (d = g)),
            i(d))
          : a(d, o);
      }
      return function (d, o, s, g) {
        try {
          Ju = 0;
          var T = Q(d, o, s, g);
          return ((Ra = null), T);
        } catch (z) {
          if (z === iu || z === Yn) throw z;
          var Y = _l(29, z, null, d.mode);
          return ((Y.lanes = g), (Y.return = d), Y);
        } finally {
        }
      };
    }
    var da = Oo(!0),
      _o = Oo(!1),
      _t = !1;
    function lc(l) {
      l.updateQueue = {
        baseState: l.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function ff(l, t) {
      ((l = l.updateQueue),
        t.updateQueue === l &&
          (t.updateQueue = {
            baseState: l.baseState,
            firstBaseUpdate: l.firstBaseUpdate,
            lastBaseUpdate: l.lastBaseUpdate,
            shared: l.shared,
            callbacks: null,
          }));
    }
    function Qt(l) {
      return { lane: l, tag: 0, payload: null, callback: null, next: null };
    }
    function jt(l, t, a) {
      var u = l.updateQueue;
      if (u === null) return null;
      if (((u = u.shared), (q & 2) !== 0)) {
        var e = u.pending;
        return (
          e === null ? (t.next = t) : ((t.next = e.next), (e.next = t)),
          (u.pending = t),
          (t = un(l)),
          ro(l, null, a),
          t
        );
      }
      return (Bn(l, u, t, a), un(l));
    }
    function Hu(l, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194048) !== 0))
      ) {
        var u = t.lanes;
        ((u &= l.pendingLanes), (a |= u), (t.lanes = a), L1(l, a));
      }
    }
    function pi(l, t) {
      var a = l.updateQueue,
        u = l.alternate;
      if (u !== null && ((u = u.updateQueue), a === u)) {
        var e = null,
          n = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var i = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            (n === null ? (e = n = i) : (n = n.next = i), (a = a.next));
          } while (a !== null);
          n === null ? (e = n = t) : (n = n.next = t);
        } else e = n = t;
        ((a = {
          baseState: u.baseState,
          firstBaseUpdate: e,
          lastBaseUpdate: n,
          shared: u.shared,
          callbacks: u.callbacks,
        }),
          (l.updateQueue = a));
        return;
      }
      ((l = a.lastBaseUpdate),
        l === null ? (a.firstBaseUpdate = t) : (l.next = t),
        (a.lastBaseUpdate = t));
    }
    var cf = !1;
    function Bu() {
      if (cf) {
        var l = Va;
        if (l !== null) throw l;
      }
    }
    function Yu(l, t, a, u) {
      cf = !1;
      var e = l.updateQueue;
      _t = !1;
      var n = e.firstBaseUpdate,
        i = e.lastBaseUpdate,
        f = e.shared.pending;
      if (f !== null) {
        e.shared.pending = null;
        var c = f,
          m = c.next;
        ((c.next = null), i === null ? (n = m) : (i.next = m), (i = c));
        var v = l.alternate;
        v !== null &&
          ((v = v.updateQueue),
          (f = v.lastBaseUpdate),
          f !== i &&
            (f === null ? (v.firstBaseUpdate = m) : (f.next = m),
            (v.lastBaseUpdate = c)));
      }
      if (n !== null) {
        var b = e.baseState;
        ((i = 0), (v = m = c = null), (f = n));
        do {
          var h = f.lane & -536870913,
            y = h !== f.lane;
          if (y ? (H & h) === h : (u & h) === h) {
            (h !== 0 && h === Wa && (cf = !0),
              v !== null &&
                (v = v.next =
                  {
                    lane: 0,
                    tag: f.tag,
                    payload: f.payload,
                    callback: null,
                    next: null,
                  }));
            l: {
              var S = l,
                E = f;
              h = t;
              var Q = a;
              switch (E.tag) {
                case 1:
                  if (((S = E.payload), typeof S == "function")) {
                    b = S.call(Q, b, h);
                    break l;
                  }
                  b = S;
                  break l;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = E.payload),
                    (h = typeof S == "function" ? S.call(Q, b, h) : S),
                    h == null)
                  )
                    break l;
                  b = w({}, b, h);
                  break l;
                case 2:
                  _t = !0;
              }
            }
            ((h = f.callback),
              h !== null &&
                ((l.flags |= 64),
                y && (l.flags |= 8192),
                (y = e.callbacks),
                y === null ? (e.callbacks = [h]) : y.push(h)));
          } else
            ((y = {
              lane: h,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null,
            }),
              v === null ? ((m = v = y), (c = b)) : (v = v.next = y),
              (i |= h));
          if (((f = f.next), f === null)) {
            if (((f = e.shared.pending), f === null)) break;
            ((y = f),
              (f = y.next),
              (y.next = null),
              (e.lastBaseUpdate = y),
              (e.shared.pending = null));
          }
        } while (!0);
        (v === null && (c = b),
          (e.baseState = c),
          (e.firstBaseUpdate = m),
          (e.lastBaseUpdate = v),
          n === null && (e.shared.lanes = 0),
          (Wt |= i),
          (l.lanes = i),
          (l.memoizedState = b));
      }
    }
    function Do(l, t) {
      if (typeof l != "function") throw Error(r(191, l));
      l.call(t);
    }
    function Uo(l, t) {
      var a = l.callbacks;
      if (a !== null)
        for (l.callbacks = null, l = 0; l < a.length; l++) Do(a[l], t);
    }
    var $a = lt(null),
      cn = lt(0);
    function G0(l, t) {
      ((l = St), R(cn, l), R($a, t), (St = l | t.baseLanes));
    }
    function of() {
      (R(cn, St), R($a, $a.current));
    }
    function tc() {
      ((St = cn.current), cl($a), cl(cn));
    }
    var Cl = lt(null),
      Rl = null;
    function Ut(l) {
      var t = l.alternate;
      (R(I, I.current & 1),
        R(Cl, l),
        Rl === null &&
          (t === null || $a.current !== null || t.memoizedState !== null) &&
          (Rl = l));
    }
    function df(l) {
      (R(I, I.current), R(Cl, l), Rl === null && (Rl = l));
    }
    function No(l) {
      l.tag === 22
        ? (R(I, I.current), R(Cl, l), Rl === null && (Rl = l))
        : Nt(l);
    }
    function Nt() {
      (R(I, I.current), R(Cl, Cl.current));
    }
    function Ol(l) {
      (cl(Cl), Rl === l && (Rl = null), cl(I));
    }
    var I = lt(0);
    function on(l) {
      for (var t = l; t !== null;) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || Uf(a) || Nf(a)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === "forwards" ||
            t.memoizedProps.revealOrder === "backwards" ||
            t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            t.memoizedProps.revealOrder === "together")
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === l) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === l) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var bt = 0,
      O = null,
      Z = null,
      ll = null,
      dn = !1,
      La = !1,
      ma = !1,
      mn = 0,
      wu = 0,
      Ka = null,
      bh = 0;
    function $() {
      throw Error(r(321));
    }
    function ac(l, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < l.length; a++)
        if (!Yl(l[a], t[a])) return !1;
      return !0;
    }
    function uc(l, t, a, u, e, n) {
      return (
        (bt = n),
        (O = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (A.H = l === null || l.memoizedState === null ? fd : yc),
        (ma = !1),
        (n = a(u, e)),
        (ma = !1),
        La && (n = Bo(t, a, u, e)),
        Ho(l),
        n
      );
    }
    function Ho(l) {
      A.H = ku;
      var t = Z !== null && Z.next !== null;
      if (((bt = 0), (ll = Z = O = null), (dn = !1), (wu = 0), (Ka = null), t))
        throw Error(r(300));
      l === null ||
        ul ||
        ((l = l.dependencies), l !== null && nn(l) && (ul = !0));
    }
    function Bo(l, t, a, u) {
      O = l;
      var e = 0;
      do {
        if ((La && (Ka = null), (wu = 0), (La = !1), 25 <= e))
          throw Error(r(301));
        if (((e += 1), (ll = Z = null), l.updateQueue != null)) {
          var n = l.updateQueue;
          ((n.lastEffect = null),
            (n.events = null),
            (n.stores = null),
            n.memoCache != null && (n.memoCache.index = 0));
        }
        ((A.H = cd), (n = t(a, u)));
      } while (La);
      return n;
    }
    function rh() {
      var l = A.H,
        t = l.useState()[0];
      return (
        (t = typeof t.then == "function" ? fe(t) : t),
        (l = l.useState()[0]),
        (Z !== null ? Z.memoizedState : null) !== l && (O.flags |= 1024),
        t
      );
    }
    function ec() {
      var l = mn !== 0;
      return ((mn = 0), l);
    }
    function nc(l, t, a) {
      ((t.updateQueue = l.updateQueue), (t.flags &= -2053), (l.lanes &= ~a));
    }
    function ic(l) {
      if (dn) {
        for (l = l.memoizedState; l !== null;) {
          var t = l.queue;
          (t !== null && (t.pending = null), (l = l.next));
        }
        dn = !1;
      }
      ((bt = 0), (ll = Z = O = null), (La = !1), (wu = mn = 0), (Ka = null));
    }
    function bl() {
      var l = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        ll === null ? (O.memoizedState = ll = l) : (ll = ll.next = l),
        ll
      );
    }
    function P() {
      if (Z === null) {
        var l = O.alternate;
        l = l !== null ? l.memoizedState : null;
      } else l = Z.next;
      var t = ll === null ? O.memoizedState : ll.next;
      if (t !== null) ((ll = t), (Z = l));
      else {
        if (l === null)
          throw O.alternate === null ? Error(r(467)) : Error(r(310));
        ((Z = l),
          (l = {
            memoizedState: Z.memoizedState,
            baseState: Z.baseState,
            baseQueue: Z.baseQueue,
            queue: Z.queue,
            next: null,
          }),
          ll === null ? (O.memoizedState = ll = l) : (ll = ll.next = l));
      }
      return ll;
    }
    function Cn() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function fe(l) {
      var t = wu;
      return (
        (wu += 1),
        Ka === null && (Ka = []),
        (l = Mo(Ka, l, t)),
        (t = O),
        (ll === null ? t.memoizedState : ll.next) === null &&
          ((t = t.alternate),
          (A.H = t === null || t.memoizedState === null ? fd : yc)),
        l
      );
    }
    function qn(l) {
      if (l !== null && typeof l == "object") {
        if (typeof l.then == "function") return fe(l);
        if (l.$$typeof === dt) return sl(l);
      }
      throw Error(r(438, String(l)));
    }
    function fc(l) {
      var t = null,
        a = O.updateQueue;
      if ((a !== null && (t = a.memoCache), t == null)) {
        var u = O.alternate;
        u !== null &&
          ((u = u.updateQueue),
          u !== null &&
            ((u = u.memoCache),
            u != null &&
              (t = {
                data: u.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        a === null && ((a = Cn()), (O.updateQueue = a)),
        (a.memoCache = t),
        (a = t.data[t.index]),
        a === void 0)
      )
        for (a = t.data[t.index] = Array(l), u = 0; u < l; u++) a[u] = us;
      return (t.index++, a);
    }
    function rt(l, t) {
      return typeof t == "function" ? t(l) : t;
    }
    function Ve(l) {
      var t = P();
      return cc(t, Z, l);
    }
    function cc(l, t, a) {
      var u = l.queue;
      if (u === null) throw Error(r(311));
      u.lastRenderedReducer = a;
      var e = l.baseQueue,
        n = u.pending;
      if (n !== null) {
        if (e !== null) {
          var i = e.next;
          ((e.next = n.next), (n.next = i));
        }
        ((t.baseQueue = e = n), (u.pending = null));
      }
      if (((n = l.baseState), e === null)) l.memoizedState = n;
      else {
        t = e.next;
        var f = (i = null),
          c = null,
          m = t,
          v = !1;
        do {
          var b = m.lane & -536870913;
          if (b !== m.lane ? (H & b) === b : (bt & b) === b) {
            var h = m.revertLane;
            if (h === 0)
              (c !== null &&
                (c = c.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: m.action,
                    hasEagerState: m.hasEagerState,
                    eagerState: m.eagerState,
                    next: null,
                  }),
                b === Wa && (v = !0));
            else if ((bt & h) === h) {
              ((m = m.next), h === Wa && (v = !0));
              continue;
            } else
              ((b = {
                lane: 0,
                revertLane: m.revertLane,
                gesture: null,
                action: m.action,
                hasEagerState: m.hasEagerState,
                eagerState: m.eagerState,
                next: null,
              }),
                c === null ? ((f = c = b), (i = n)) : (c = c.next = b),
                (O.lanes |= h),
                (Wt |= h));
            ((b = m.action),
              ma && a(n, b),
              (n = m.hasEagerState ? m.eagerState : a(n, b)));
          } else
            ((h = {
              lane: b,
              revertLane: m.revertLane,
              gesture: m.gesture,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null,
            }),
              c === null ? ((f = c = h), (i = n)) : (c = c.next = h),
              (O.lanes |= b),
              (Wt |= b));
          m = m.next;
        } while (m !== null && m !== t);
        if (
          (c === null ? (i = n) : (c.next = f),
          !Yl(n, l.memoizedState) && ((ul = !0), v && ((a = Va), a !== null)))
        )
          throw a;
        ((l.memoizedState = n),
          (l.baseState = i),
          (l.baseQueue = c),
          (u.lastRenderedState = n));
      }
      return (e === null && (u.lanes = 0), [l.memoizedState, u.dispatch]);
    }
    function Si(l) {
      var t = P(),
        a = t.queue;
      if (a === null) throw Error(r(311));
      a.lastRenderedReducer = l;
      var u = a.dispatch,
        e = a.pending,
        n = t.memoizedState;
      if (e !== null) {
        a.pending = null;
        var i = (e = e.next);
        do ((n = l(n, i.action)), (i = i.next));
        while (i !== e);
        (Yl(n, t.memoizedState) || (ul = !0),
          (t.memoizedState = n),
          t.baseQueue === null && (t.baseState = n),
          (a.lastRenderedState = n));
      }
      return [n, u];
    }
    function Yo(l, t, a) {
      var u = O,
        e = P(),
        n = B;
      if (n) {
        if (a === void 0) throw Error(r(407));
        a = a();
      } else a = t();
      var i = !Yl((Z || e).memoizedState, a);
      if (
        (i && ((e.memoizedState = a), (ul = !0)),
        (e = e.queue),
        oc(xo.bind(null, u, e, l), [l]),
        e.getSnapshot !== t || i || (ll !== null && ll.memoizedState.tag & 1))
      ) {
        if (
          ((u.flags |= 2048),
          Fa(9, { destroy: void 0 }, qo.bind(null, u, e, a, t), null),
          V === null)
        )
          throw Error(r(349));
        n || (bt & 127) !== 0 || Co(u, t, a);
      }
      return a;
    }
    function Co(l, t, a) {
      ((l.flags |= 16384),
        (l = { getSnapshot: t, value: a }),
        (t = O.updateQueue),
        t === null
          ? ((t = Cn()), (O.updateQueue = t), (t.stores = [l]))
          : ((a = t.stores), a === null ? (t.stores = [l]) : a.push(l)));
    }
    function qo(l, t, a, u) {
      ((t.value = a), (t.getSnapshot = u), Go(t) && Xo(l));
    }
    function xo(l, t, a) {
      return a(function () {
        Go(t) && Xo(l);
      });
    }
    function Go(l) {
      var t = l.getSnapshot;
      l = l.value;
      try {
        var a = t();
        return !Yl(l, a);
      } catch {
        return !0;
      }
    }
    function Xo(l) {
      var t = ga(l, 2);
      t !== null && Tl(t, l, 2);
    }
    function mf(l) {
      var t = bl();
      if (typeof l == "function") {
        var a = l;
        if (((l = a()), ma)) {
          Bt(!0);
          try {
            a();
          } finally {
            Bt(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = l),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rt,
          lastRenderedState: l,
        }),
        t
      );
    }
    function Qo(l, t, a, u) {
      return ((l.baseState = a), cc(l, Z, typeof u == "function" ? u : rt));
    }
    function ph(l, t, a, u, e) {
      if (Gn(l)) throw Error(r(485));
      if (((l = t.action), l !== null)) {
        var n = {
          payload: e,
          action: l,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (i) {
            n.listeners.push(i);
          },
        };
        (A.T !== null ? a(!0) : (n.isTransition = !1),
          u(n),
          (a = t.pending),
          a === null
            ? ((n.next = t.pending = n), jo(t, n))
            : ((n.next = a.next), (t.pending = a.next = n)));
      }
    }
    function jo(l, t) {
      var a = t.action,
        u = t.payload,
        e = l.state;
      if (t.isTransition) {
        var n = A.T,
          i = {};
        A.T = i;
        try {
          var f = a(e, u),
            c = A.S;
          (c !== null && c(i, f), X0(l, t, f));
        } catch (m) {
          sf(l, t, m);
        } finally {
          (n !== null && i.types !== null && (n.types = i.types), (A.T = n));
        }
      } else
        try {
          ((n = a(e, u)), X0(l, t, n));
        } catch (m) {
          sf(l, t, m);
        }
    }
    function X0(l, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (u) {
              Q0(l, t, u);
            },
            function (u) {
              return sf(l, t, u);
            },
          )
        : Q0(l, t, a);
    }
    function Q0(l, t, a) {
      ((t.status = "fulfilled"),
        (t.value = a),
        Zo(t),
        (l.state = a),
        (t = l.pending),
        t !== null &&
          ((a = t.next),
          a === t
            ? (l.pending = null)
            : ((a = a.next), (t.next = a), jo(l, a))));
    }
    function sf(l, t, a) {
      var u = l.pending;
      if (((l.pending = null), u !== null)) {
        u = u.next;
        do ((t.status = "rejected"), (t.reason = a), Zo(t), (t = t.next));
        while (t !== u);
      }
      l.action = null;
    }
    function Zo(l) {
      l = l.listeners;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
    function Vo(l, t) {
      return t;
    }
    function j0(l, t) {
      if (B) {
        var a = V.formState;
        if (a !== null) {
          l: {
            var u = O;
            if (B) {
              if (J) {
                t: {
                  for (var e = J, n = Vl; e.nodeType !== 8;) {
                    if (!n) {
                      e = null;
                      break t;
                    }
                    if (((e = Ll(e.nextSibling)), e === null)) {
                      e = null;
                      break t;
                    }
                  }
                  ((n = e.data), (e = n === "F!" || n === "F" ? e : null));
                }
                if (e) {
                  ((J = Ll(e.nextSibling)), (u = e.data === "F!"));
                  break l;
                }
              }
              wt(u);
            }
            u = !1;
          }
          u && (t = a[0]);
        }
      }
      return (
        (a = bl()),
        (a.memoizedState = a.baseState = t),
        (u = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Vo,
          lastRenderedState: t,
        }),
        (a.queue = u),
        (a = ed.bind(null, O, u)),
        (u.dispatch = a),
        (u = mf(!1)),
        (n = hc.bind(null, O, !1, u.queue)),
        (u = bl()),
        (e = { state: t, dispatch: null, action: l, pending: null }),
        (u.queue = e),
        (a = ph.bind(null, O, e, n, a)),
        (e.dispatch = a),
        (u.memoizedState = l),
        [t, a, !1]
      );
    }
    function Z0(l) {
      var t = P();
      return Ro(t, Z, l);
    }
    function Ro(l, t, a) {
      if (
        ((t = cc(l, t, Vo)[0]),
        (l = Ve(rt)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var u = fe(t);
        } catch (i) {
          throw i === iu ? Yn : i;
        }
      else u = t;
      t = P();
      var e = t.queue,
        n = e.dispatch;
      return (
        a !== t.memoizedState &&
          ((O.flags |= 2048),
          Fa(9, { destroy: void 0 }, Sh.bind(null, e, a), null)),
        [u, n, l]
      );
    }
    function Sh(l, t) {
      l.action = t;
    }
    function V0(l) {
      var t = P(),
        a = Z;
      if (a !== null) return Ro(t, a, l);
      (P(), (t = t.memoizedState), (a = P()));
      var u = a.queue.dispatch;
      return ((a.memoizedState = l), [t, u, !1]);
    }
    function Fa(l, t, a, u) {
      return (
        (l = { tag: l, create: a, deps: u, inst: t, next: null }),
        (t = O.updateQueue),
        t === null && ((t = Cn()), (O.updateQueue = t)),
        (a = t.lastEffect),
        a === null
          ? (t.lastEffect = l.next = l)
          : ((u = a.next), (a.next = l), (l.next = u), (t.lastEffect = l)),
        l
      );
    }
    function Lo() {
      return P().memoizedState;
    }
    function Re(l, t, a, u) {
      var e = bl();
      ((O.flags |= l),
        (e.memoizedState = Fa(
          1 | t,
          { destroy: void 0 },
          a,
          u === void 0 ? null : u,
        )));
    }
    function xn(l, t, a, u) {
      var e = P();
      u = u === void 0 ? null : u;
      var n = e.memoizedState.inst;
      Z !== null && u !== null && ac(u, Z.memoizedState.deps)
        ? (e.memoizedState = Fa(t, n, a, u))
        : ((O.flags |= l), (e.memoizedState = Fa(1 | t, n, a, u)));
    }
    function R0(l, t) {
      Re(8390656, 8, l, t);
    }
    function oc(l, t) {
      xn(2048, 8, l, t);
    }
    function zh(l) {
      O.flags |= 4;
      var t = O.updateQueue;
      if (t === null) ((t = Cn()), (O.updateQueue = t), (t.events = [l]));
      else {
        var a = t.events;
        a === null ? (t.events = [l]) : a.push(l);
      }
    }
    function Ko(l) {
      var t = P().memoizedState;
      return (
        zh({ ref: t, nextImpl: l }),
        function () {
          if ((q & 2) !== 0) throw Error(r(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Jo(l, t) {
      return xn(4, 2, l, t);
    }
    function wo(l, t) {
      return xn(4, 4, l, t);
    }
    function ko(l, t) {
      if (typeof t == "function") {
        l = l();
        var a = t(l);
        return function () {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return (
          (l = l()),
          (t.current = l),
          function () {
            t.current = null;
          }
        );
    }
    function Wo(l, t, a) {
      ((a = a != null ? a.concat([l]) : null),
        xn(4, 4, ko.bind(null, t, l), a));
    }
    function dc() {}
    function $o(l, t) {
      var a = P();
      t = t === void 0 ? null : t;
      var u = a.memoizedState;
      return t !== null && ac(t, u[1]) ? u[0] : ((a.memoizedState = [l, t]), l);
    }
    function Fo(l, t) {
      var a = P();
      t = t === void 0 ? null : t;
      var u = a.memoizedState;
      if (t !== null && ac(t, u[1])) return u[0];
      if (((u = l()), ma)) {
        Bt(!0);
        try {
          l();
        } finally {
          Bt(!1);
        }
      }
      return ((a.memoizedState = [u, t]), u);
    }
    function mc(l, t, a) {
      return a === void 0 || ((bt & 1073741824) !== 0 && (H & 261930) === 0)
        ? (l.memoizedState = t)
        : ((l.memoizedState = a), (l = Qd()), (O.lanes |= l), (Wt |= l), a);
    }
    function Io(l, t, a, u) {
      return Yl(a, t)
        ? a
        : $a.current !== null
          ? ((l = mc(l, a, u)), Yl(l, t) || (ul = !0), l)
          : (bt & 42) === 0 || ((bt & 1073741824) !== 0 && (H & 261930) === 0)
            ? ((ul = !0), (l.memoizedState = a))
            : ((l = Qd()), (O.lanes |= l), (Wt |= l), t);
    }
    function Po(l, t, a, u, e) {
      var n = x.p;
      x.p = n !== 0 && 8 > n ? n : 8;
      var i = A.T,
        f = {};
      ((A.T = f), hc(l, !1, t, a));
      try {
        var c = e(),
          m = A.S;
        if (
          (m !== null && m(f, c),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var v = gh(c, u);
          Cu(l, t, v, Bl(l));
        } else Cu(l, t, u, Bl(l));
      } catch (b) {
        Cu(l, t, { then: function () {}, status: "rejected", reason: b }, Bl());
      } finally {
        ((x.p = n),
          i !== null && f.types !== null && (i.types = f.types),
          (A.T = i));
      }
    }
    function Th() {}
    function hf(l, t, a, u) {
      if (l.tag !== 5) throw Error(r(476));
      var e = ld(l).queue;
      Po(
        l,
        e,
        t,
        ua,
        a === null
          ? Th
          : function () {
              return (td(l), a(u));
            },
      );
    }
    function ld(l) {
      var t = l.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ua,
        baseState: ua,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rt,
          lastRenderedState: ua,
        },
        next: null,
      };
      var a = {};
      return (
        (t.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: rt,
            lastRenderedState: a,
          },
          next: null,
        }),
        (l.memoizedState = t),
        (l = l.alternate),
        l !== null && (l.memoizedState = t),
        t
      );
    }
    function td(l) {
      var t = ld(l);
      (t.next === null && (t = l.alternate.memoizedState),
        Cu(l, t.next.queue, {}, Bl()));
    }
    function sc() {
      return sl(Fu);
    }
    function ad() {
      return P().memoizedState;
    }
    function ud() {
      return P().memoizedState;
    }
    function Eh(l) {
      for (var t = l.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = Bl();
            l = Qt(a);
            var u = jt(t, l, a);
            (u !== null && (Tl(u, t, a), Hu(u, t, a)),
              (t = { cache: Ff() }),
              (l.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function Ah(l, t, a) {
      var u = Bl();
      ((a = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Gn(l)
          ? nd(t, a)
          : ((a = wf(l, t, a, u)), a !== null && (Tl(a, l, u), id(a, t, u))));
    }
    function ed(l, t, a) {
      var u = Bl();
      Cu(l, t, a, u);
    }
    function Cu(l, t, a, u) {
      var e = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Gn(l)) nd(t, e);
      else {
        var n = l.alternate;
        if (
          l.lanes === 0 &&
          (n === null || n.lanes === 0) &&
          ((n = t.lastRenderedReducer), n !== null)
        )
          try {
            var i = t.lastRenderedState,
              f = n(i, a);
            if (((e.hasEagerState = !0), (e.eagerState = f), Yl(f, i)))
              return (Bn(l, t, e, 0), V === null && Hn(), !1);
          } catch {
          } finally {
          }
        if (((a = wf(l, t, e, u)), a !== null))
          return (Tl(a, l, u), id(a, t, u), !0);
      }
      return !1;
    }
    function hc(l, t, a, u) {
      if (
        ((u = {
          lane: 2,
          revertLane: Tc(),
          gesture: null,
          action: u,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Gn(l))
      ) {
        if (t) throw Error(r(479));
      } else ((t = wf(l, a, u, 2)), t !== null && Tl(t, l, 2));
    }
    function Gn(l) {
      var t = l.alternate;
      return l === O || (t !== null && t === O);
    }
    function nd(l, t) {
      La = dn = !0;
      var a = l.pending;
      (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (l.pending = t));
    }
    function id(l, t, a) {
      if ((a & 4194048) !== 0) {
        var u = t.lanes;
        ((u &= l.pendingLanes), (a |= u), (t.lanes = a), L1(l, a));
      }
    }
    var ku = {
      readContext: sl,
      use: qn,
      useCallback: $,
      useContext: $,
      useEffect: $,
      useImperativeHandle: $,
      useLayoutEffect: $,
      useInsertionEffect: $,
      useMemo: $,
      useReducer: $,
      useRef: $,
      useState: $,
      useDebugValue: $,
      useDeferredValue: $,
      useTransition: $,
      useSyncExternalStore: $,
      useId: $,
      useHostTransitionStatus: $,
      useFormState: $,
      useActionState: $,
      useOptimistic: $,
      useMemoCache: $,
      useCacheRefresh: $,
    };
    ku.useEffectEvent = $;
    var fd = {
        readContext: sl,
        use: qn,
        useCallback: function (l, t) {
          return ((bl().memoizedState = [l, t === void 0 ? null : t]), l);
        },
        useContext: sl,
        useEffect: R0,
        useImperativeHandle: function (l, t, a) {
          ((a = a != null ? a.concat([l]) : null),
            Re(4194308, 4, ko.bind(null, t, l), a));
        },
        useLayoutEffect: function (l, t) {
          return Re(4194308, 4, l, t);
        },
        useInsertionEffect: function (l, t) {
          Re(4, 2, l, t);
        },
        useMemo: function (l, t) {
          var a = bl();
          t = t === void 0 ? null : t;
          var u = l();
          if (ma) {
            Bt(!0);
            try {
              l();
            } finally {
              Bt(!1);
            }
          }
          return ((a.memoizedState = [u, t]), u);
        },
        useReducer: function (l, t, a) {
          var u = bl();
          if (a !== void 0) {
            var e = a(t);
            if (ma) {
              Bt(!0);
              try {
                a(t);
              } finally {
                Bt(!1);
              }
            }
          } else e = t;
          return (
            (u.memoizedState = u.baseState = e),
            (l = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: l,
              lastRenderedState: e,
            }),
            (u.queue = l),
            (l = l.dispatch = Ah.bind(null, O, l)),
            [u.memoizedState, l]
          );
        },
        useRef: function (l) {
          var t = bl();
          return ((l = { current: l }), (t.memoizedState = l));
        },
        useState: function (l) {
          l = mf(l);
          var t = l.queue,
            a = ed.bind(null, O, t);
          return ((t.dispatch = a), [l.memoizedState, a]);
        },
        useDebugValue: dc,
        useDeferredValue: function (l, t) {
          var a = bl();
          return mc(a, l, t);
        },
        useTransition: function () {
          var l = mf(!1);
          return (
            (l = Po.bind(null, O, l.queue, !0, !1)),
            (bl().memoizedState = l),
            [!1, l]
          );
        },
        useSyncExternalStore: function (l, t, a) {
          var u = O,
            e = bl();
          if (B) {
            if (a === void 0) throw Error(r(407));
            a = a();
          } else {
            if (((a = t()), V === null)) throw Error(r(349));
            (H & 127) !== 0 || Co(u, t, a);
          }
          e.memoizedState = a;
          var n = { value: a, getSnapshot: t };
          return (
            (e.queue = n),
            R0(xo.bind(null, u, n, l), [l]),
            (u.flags |= 2048),
            Fa(9, { destroy: void 0 }, qo.bind(null, u, n, a, t), null),
            a
          );
        },
        useId: function () {
          var l = bl(),
            t = V.identifierPrefix;
          if (B) {
            var a = Fl,
              u = $l;
            ((a = (u & ~(1 << (32 - Hl(u) - 1))).toString(32) + a),
              (t = "_" + t + "R_" + a),
              (a = mn++),
              0 < a && (t += "H" + a.toString(32)),
              (t += "_"));
          } else ((a = bh++), (t = "_" + t + "r_" + a.toString(32) + "_"));
          return (l.memoizedState = t);
        },
        useHostTransitionStatus: sc,
        useFormState: j0,
        useActionState: j0,
        useOptimistic: function (l) {
          var t = bl();
          t.memoizedState = t.baseState = l;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = a),
            (t = hc.bind(null, O, !0, a)),
            (a.dispatch = t),
            [l, t]
          );
        },
        useMemoCache: fc,
        useCacheRefresh: function () {
          return (bl().memoizedState = Eh.bind(null, O));
        },
        useEffectEvent: function (l) {
          var t = bl(),
            a = { impl: l };
          return (
            (t.memoizedState = a),
            function () {
              if ((q & 2) !== 0) throw Error(r(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      yc = {
        readContext: sl,
        use: qn,
        useCallback: $o,
        useContext: sl,
        useEffect: oc,
        useImperativeHandle: Wo,
        useInsertionEffect: Jo,
        useLayoutEffect: wo,
        useMemo: Fo,
        useReducer: Ve,
        useRef: Lo,
        useState: function () {
          return Ve(rt);
        },
        useDebugValue: dc,
        useDeferredValue: function (l, t) {
          var a = P();
          return Io(a, Z.memoizedState, l, t);
        },
        useTransition: function () {
          var l = Ve(rt)[0],
            t = P().memoizedState;
          return [typeof l == "boolean" ? l : fe(l), t];
        },
        useSyncExternalStore: Yo,
        useId: ad,
        useHostTransitionStatus: sc,
        useFormState: Z0,
        useActionState: Z0,
        useOptimistic: function (l, t) {
          var a = P();
          return Qo(a, Z, l, t);
        },
        useMemoCache: fc,
        useCacheRefresh: ud,
      };
    yc.useEffectEvent = Ko;
    var cd = {
      readContext: sl,
      use: qn,
      useCallback: $o,
      useContext: sl,
      useEffect: oc,
      useImperativeHandle: Wo,
      useInsertionEffect: Jo,
      useLayoutEffect: wo,
      useMemo: Fo,
      useReducer: Si,
      useRef: Lo,
      useState: function () {
        return Si(rt);
      },
      useDebugValue: dc,
      useDeferredValue: function (l, t) {
        var a = P();
        return Z === null ? mc(a, l, t) : Io(a, Z.memoizedState, l, t);
      },
      useTransition: function () {
        var l = Si(rt)[0],
          t = P().memoizedState;
        return [typeof l == "boolean" ? l : fe(l), t];
      },
      useSyncExternalStore: Yo,
      useId: ad,
      useHostTransitionStatus: sc,
      useFormState: V0,
      useActionState: V0,
      useOptimistic: function (l, t) {
        var a = P();
        return Z !== null
          ? Qo(a, Z, l, t)
          : ((a.baseState = l), [l, a.queue.dispatch]);
      },
      useMemoCache: fc,
      useCacheRefresh: ud,
    };
    cd.useEffectEvent = Ko;
    function zi(l, t, a, u) {
      ((t = l.memoizedState),
        (a = a(u, t)),
        (a = a == null ? t : w({}, t, a)),
        (l.memoizedState = a),
        l.lanes === 0 && (l.updateQueue.baseState = a));
    }
    var yf = {
      enqueueSetState: function (l, t, a) {
        l = l._reactInternals;
        var u = Bl(),
          e = Qt(u);
        ((e.payload = t),
          a != null && (e.callback = a),
          (t = jt(l, e, u)),
          t !== null && (Tl(t, l, u), Hu(t, l, u)));
      },
      enqueueReplaceState: function (l, t, a) {
        l = l._reactInternals;
        var u = Bl(),
          e = Qt(u);
        ((e.tag = 1),
          (e.payload = t),
          a != null && (e.callback = a),
          (t = jt(l, e, u)),
          t !== null && (Tl(t, l, u), Hu(t, l, u)));
      },
      enqueueForceUpdate: function (l, t) {
        l = l._reactInternals;
        var a = Bl(),
          u = Qt(a);
        ((u.tag = 2),
          t != null && (u.callback = t),
          (t = jt(l, u, a)),
          t !== null && (Tl(t, l, a), Hu(t, l, a)));
      },
    };
    function L0(l, t, a, u, e, n, i) {
      return (
        (l = l.stateNode),
        typeof l.shouldComponentUpdate == "function"
          ? l.shouldComponentUpdate(u, n, i)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Ru(a, u) || !Ru(e, n)
            : !0
      );
    }
    function K0(l, t, a, u) {
      ((l = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, u),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, u),
        t.state !== l && yf.enqueueReplaceState(t, t.state, null));
    }
    function sa(l, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var u in t) u !== "ref" && (a[u] = t[u]);
      }
      if ((l = l.defaultProps)) {
        a === t && (a = w({}, a));
        for (var e in l) a[e] === void 0 && (a[e] = l[e]);
      }
      return a;
    }
    function od(l) {
      an(l);
    }
    function dd(l) {
      console.error(l);
    }
    function md(l) {
      an(l);
    }
    function sn(l, t) {
      try {
        var a = l.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (u) {
        setTimeout(function () {
          throw u;
        });
      }
    }
    function J0(l, t, a) {
      try {
        var u = l.onCaughtError;
        u(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function vf(l, t, a) {
      return (
        (a = Qt(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          sn(l, t);
        }),
        a
      );
    }
    function sd(l) {
      return ((l = Qt(l)), (l.tag = 3), l);
    }
    function hd(l, t, a, u) {
      var e = a.type.getDerivedStateFromError;
      if (typeof e == "function") {
        var n = u.value;
        ((l.payload = function () {
          return e(n);
        }),
          (l.callback = function () {
            J0(t, a, u);
          }));
      }
      var i = a.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (l.callback = function () {
          (J0(t, a, u),
            typeof e != "function" &&
              (Zt === null ? (Zt = new Set([this])) : Zt.add(this)));
          var f = u.stack;
          this.componentDidCatch(u.value, {
            componentStack: f !== null ? f : "",
          });
        });
    }
    function Mh(l, t, a, u, e) {
      if (
        ((a.flags |= 32768),
        u !== null && typeof u == "object" && typeof u.then == "function")
      ) {
        if (
          ((t = a.alternate),
          t !== null && nu(t, a, e, !0),
          (a = Cl.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                Rl === null ? bn() : a.alternate === null && F === 0 && (F = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = e),
                u === fn
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null ? (a.updateQueue = new Set([u])) : t.add(u),
                    Bi(l, u, e)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                u === fn
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([u]),
                        }),
                        (a.updateQueue = t))
                      : ((a = t.retryQueue),
                        a === null ? (t.retryQueue = new Set([u])) : a.add(u)),
                    Bi(l, u, e)),
                !1
              );
          }
          throw Error(r(435, a.tag));
        }
        return (Bi(l, u, e), bn(), !1);
      }
      if (B)
        return (
          (t = Cl.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = e),
              u !== tf && ((l = Error(r(422), { cause: u })), Ku(Zl(l, a))))
            : (u !== tf && ((t = Error(r(423), { cause: u })), Ku(Zl(t, a))),
              (l = l.current.alternate),
              (l.flags |= 65536),
              (e &= -e),
              (l.lanes |= e),
              (u = Zl(u, a)),
              (e = vf(l.stateNode, u, e)),
              pi(l, e),
              F !== 4 && (F = 2)),
          !1
        );
      var n = Error(r(520), { cause: u });
      if (
        ((n = Zl(n, a)),
        Gu === null ? (Gu = [n]) : Gu.push(n),
        F !== 4 && (F = 2),
        t === null)
      )
        return !0;
      ((u = Zl(u, a)), (a = t));
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (l = e & -e),
              (a.lanes |= l),
              (l = vf(a.stateNode, u, l)),
              pi(a, l),
              !1
            );
          case 1:
            if (
              ((t = a.type),
              (n = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (n !== null &&
                    typeof n.componentDidCatch == "function" &&
                    (Zt === null || !Zt.has(n)))))
            )
              return (
                (a.flags |= 65536),
                (e &= -e),
                (a.lanes |= e),
                (e = sd(e)),
                hd(e, l, a, u),
                pi(a, e),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var vc = Error(r(461)),
      ul = !1;
    function ol(l, t, a, u) {
      t.child = l === null ? _o(t, null, a, u) : da(t, l.child, a, u);
    }
    function w0(l, t, a, u, e) {
      a = a.render;
      var n = t.ref;
      if ("ref" in u) {
        var i = {};
        for (var f in u) f !== "ref" && (i[f] = u[f]);
      } else i = u;
      return (
        oa(t),
        (u = uc(l, t, a, i, n, e)),
        (f = ec()),
        l !== null && !ul
          ? (nc(l, t, e), pt(l, t, e))
          : (B && f && Wf(t), (t.flags |= 1), ol(l, t, u, e), t.child)
      );
    }
    function k0(l, t, a, u, e) {
      if (l === null) {
        var n = a.type;
        return typeof n == "function" &&
          !kf(n) &&
          n.defaultProps === void 0 &&
          a.compare === null
          ? ((t.tag = 15), (t.type = n), yd(l, t, n, u, e))
          : ((l = je(a.type, null, u, t, t.mode, e)),
            (l.ref = t.ref),
            (l.return = t),
            (t.child = l));
      }
      if (((n = l.child), !gc(l, e))) {
        var i = n.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Ru),
          a(i, u) && l.ref === t.ref)
        )
          return pt(l, t, e);
      }
      return (
        (t.flags |= 1),
        (l = ht(n, u)),
        (l.ref = t.ref),
        (l.return = t),
        (t.child = l)
      );
    }
    function yd(l, t, a, u, e) {
      if (l !== null) {
        var n = l.memoizedProps;
        if (Ru(n, u) && l.ref === t.ref)
          if (((ul = !1), (t.pendingProps = u = n), gc(l, e)))
            (l.flags & 131072) !== 0 && (ul = !0);
          else return ((t.lanes = l.lanes), pt(l, t, e));
      }
      return gf(l, t, a, u, e);
    }
    function vd(l, t, a, u) {
      var e = u.children,
        n = l !== null ? l.memoizedState : null;
      if (
        (l === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        u.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((n = n !== null ? n.baseLanes | a : a), l !== null)) {
            for (u = t.child = l.child, e = 0; u !== null;)
              ((e = e | u.lanes | u.childLanes), (u = u.sibling));
            u = e & ~n;
          } else ((u = 0), (t.child = null));
          return W0(l, t, n, a, u);
        }
        if ((a & 536870912) !== 0)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            l !== null && Ze(t, n !== null ? n.cachePool : null),
            n !== null ? G0(t, n) : of(),
            No(t));
        else
          return (
            (u = t.lanes = 536870912),
            W0(l, t, n !== null ? n.baseLanes | a : a, a, u)
          );
      } else
        n !== null
          ? (Ze(t, n.cachePool), G0(t, n), Nt(t), (t.memoizedState = null))
          : (l !== null && Ze(t, null), of(), Nt(t));
      return (ol(l, t, e, a), t.child);
    }
    function Mu(l, t) {
      return (
        (l !== null && l.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function W0(l, t, a, u, e) {
      var n = If();
      return (
        (n = n === null ? null : { parent: al._currentValue, pool: n }),
        (t.memoizedState = { baseLanes: a, cachePool: n }),
        l !== null && Ze(t, null),
        of(),
        No(t),
        l !== null && nu(l, t, u, !0),
        (t.childLanes = e),
        null
      );
    }
    function Le(l, t) {
      return (
        (t = hn({ mode: t.mode, children: t.children }, l.mode)),
        (t.ref = l.ref),
        (l.child = t),
        (t.return = l),
        t
      );
    }
    function $0(l, t, a) {
      return (
        da(t, l.child, null, a),
        (l = Le(t, t.pendingProps)),
        (l.flags |= 2),
        Ol(t),
        (t.memoizedState = null),
        l
      );
    }
    function Oh(l, t, a) {
      var u = t.pendingProps,
        e = (t.flags & 128) !== 0;
      if (((t.flags &= -129), l === null)) {
        if (B) {
          if (u.mode === "hidden")
            return ((l = Le(t, u)), (t.lanes = 536870912), Mu(null, l));
          if (
            (df(t),
            (l = J)
              ? ((l = fm(l, Vl)),
                (l = l !== null && l.data === "&" ? l : null),
                l !== null &&
                  ((t.memoizedState = {
                    dehydrated: l,
                    treeContext: Jt !== null ? { id: $l, overflow: Fl } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = So(l)),
                  (a.return = t),
                  (t.child = a),
                  (ml = t),
                  (J = null)))
              : (l = null),
            l === null)
          )
            throw wt(t);
          return ((t.lanes = 536870912), null);
        }
        return Le(t, u);
      }
      var n = l.memoizedState;
      if (n !== null) {
        var i = n.dehydrated;
        if ((df(t), e))
          if (t.flags & 256) ((t.flags &= -257), (t = $0(l, t, a)));
          else if (t.memoizedState !== null)
            ((t.child = l.child), (t.flags |= 128), (t = null));
          else throw Error(r(558));
        else if (
          (ul || nu(l, t, a, !1), (e = (a & l.childLanes) !== 0), ul || e)
        ) {
          if (
            ((u = V),
            u !== null && ((i = K1(u, a)), i !== 0 && i !== n.retryLane))
          )
            throw ((n.retryLane = i), ga(l, i), Tl(u, l, i), vc);
          (bn(), (t = $0(l, t, a)));
        } else
          ((l = n.treeContext),
            (J = Ll(i.nextSibling)),
            (ml = t),
            (B = !0),
            (Xt = null),
            (Vl = !1),
            l !== null && To(t, l),
            (t = Le(t, u)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (l = ht(l.child, { mode: u.mode, children: u.children })),
        (l.ref = t.ref),
        (t.child = l),
        (l.return = t),
        l
      );
    }
    function Ke(l, t) {
      var a = t.ref;
      if (a === null) l !== null && l.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(r(284));
        (l === null || l.ref !== a) && (t.flags |= 4194816);
      }
    }
    function gf(l, t, a, u, e) {
      return (
        oa(t),
        (a = uc(l, t, a, u, void 0, e)),
        (u = ec()),
        l !== null && !ul
          ? (nc(l, t, e), pt(l, t, e))
          : (B && u && Wf(t), (t.flags |= 1), ol(l, t, a, e), t.child)
      );
    }
    function F0(l, t, a, u, e, n) {
      return (
        oa(t),
        (t.updateQueue = null),
        (a = Bo(t, u, a, e)),
        Ho(l),
        (u = ec()),
        l !== null && !ul
          ? (nc(l, t, n), pt(l, t, n))
          : (B && u && Wf(t), (t.flags |= 1), ol(l, t, a, n), t.child)
      );
    }
    function I0(l, t, a, u, e) {
      if ((oa(t), t.stateNode === null)) {
        var n = qa,
          i = a.contextType;
        (typeof i == "object" && i !== null && (n = sl(i)),
          (n = new a(u, n)),
          (t.memoizedState =
            n.state !== null && n.state !== void 0 ? n.state : null),
          (n.updater = yf),
          (t.stateNode = n),
          (n._reactInternals = t),
          (n = t.stateNode),
          (n.props = u),
          (n.state = t.memoizedState),
          (n.refs = {}),
          lc(t),
          (i = a.contextType),
          (n.context = typeof i == "object" && i !== null ? sl(i) : qa),
          (n.state = t.memoizedState),
          (i = a.getDerivedStateFromProps),
          typeof i == "function" &&
            (zi(t, a, i, u), (n.state = t.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof n.getSnapshotBeforeUpdate == "function" ||
            (typeof n.UNSAFE_componentWillMount != "function" &&
              typeof n.componentWillMount != "function") ||
            ((i = n.state),
            typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" &&
              n.UNSAFE_componentWillMount(),
            i !== n.state && yf.enqueueReplaceState(n, n.state, null),
            Yu(t, u, n, e),
            Bu(),
            (n.state = t.memoizedState)),
          typeof n.componentDidMount == "function" && (t.flags |= 4194308),
          (u = !0));
      } else if (l === null) {
        n = t.stateNode;
        var f = t.memoizedProps,
          c = sa(a, f);
        n.props = c;
        var m = n.context,
          v = a.contextType;
        ((i = qa), typeof v == "object" && v !== null && (i = sl(v)));
        var b = a.getDerivedStateFromProps;
        ((v =
          typeof b == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function"),
          (f = t.pendingProps !== f),
          v ||
            (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
              typeof n.componentWillReceiveProps != "function") ||
            ((f || m !== i) && K0(t, n, u, i)),
          (_t = !1));
        var h = t.memoizedState;
        ((n.state = h),
          Yu(t, u, n, e),
          Bu(),
          (m = t.memoizedState),
          f || h !== m || _t
            ? (typeof b == "function" &&
                (zi(t, a, b, u), (m = t.memoizedState)),
              (c = _t || L0(t, a, c, u, h, m, i))
                ? (v ||
                    (typeof n.UNSAFE_componentWillMount != "function" &&
                      typeof n.componentWillMount != "function") ||
                    (typeof n.componentWillMount == "function" &&
                      n.componentWillMount(),
                    typeof n.UNSAFE_componentWillMount == "function" &&
                      n.UNSAFE_componentWillMount()),
                  typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = u),
                  (t.memoizedState = m)),
              (n.props = u),
              (n.state = m),
              (n.context = i),
              (u = c))
            : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
              (u = !1)));
      } else {
        ((n = t.stateNode),
          ff(l, t),
          (i = t.memoizedProps),
          (v = sa(a, i)),
          (n.props = v),
          (b = t.pendingProps),
          (h = n.context),
          (m = a.contextType),
          (c = qa),
          typeof m == "object" && m !== null && (c = sl(m)),
          (f = a.getDerivedStateFromProps),
          (m =
            typeof f == "function" ||
            typeof n.getSnapshotBeforeUpdate == "function") ||
            (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
              typeof n.componentWillReceiveProps != "function") ||
            ((i !== b || h !== c) && K0(t, n, u, c)),
          (_t = !1),
          (h = t.memoizedState),
          (n.state = h),
          Yu(t, u, n, e),
          Bu());
        var y = t.memoizedState;
        i !== b ||
        h !== y ||
        _t ||
        (l !== null && l.dependencies !== null && nn(l.dependencies))
          ? (typeof f == "function" && (zi(t, a, f, u), (y = t.memoizedState)),
            (v =
              _t ||
              L0(t, a, v, u, h, y, c) ||
              (l !== null && l.dependencies !== null && nn(l.dependencies)))
              ? (m ||
                  (typeof n.UNSAFE_componentWillUpdate != "function" &&
                    typeof n.componentWillUpdate != "function") ||
                  (typeof n.componentWillUpdate == "function" &&
                    n.componentWillUpdate(u, y, c),
                  typeof n.UNSAFE_componentWillUpdate == "function" &&
                    n.UNSAFE_componentWillUpdate(u, y, c)),
                typeof n.componentDidUpdate == "function" && (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof n.componentDidUpdate != "function" ||
                  (i === l.memoizedProps && h === l.memoizedState) ||
                  (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate != "function" ||
                  (i === l.memoizedProps && h === l.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = u),
                (t.memoizedState = y)),
            (n.props = u),
            (n.state = y),
            (n.context = c),
            (u = v))
          : (typeof n.componentDidUpdate != "function" ||
              (i === l.memoizedProps && h === l.memoizedState) ||
              (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" ||
              (i === l.memoizedProps && h === l.memoizedState) ||
              (t.flags |= 1024),
            (u = !1));
      }
      return (
        (n = u),
        Ke(l, t),
        (u = (t.flags & 128) !== 0),
        n || u
          ? ((n = t.stateNode),
            (a =
              u && typeof a.getDerivedStateFromError != "function"
                ? null
                : n.render()),
            (t.flags |= 1),
            l !== null && u
              ? ((t.child = da(t, l.child, null, e)),
                (t.child = da(t, null, a, e)))
              : ol(l, t, a, e),
            (t.memoizedState = n.state),
            (l = t.child))
          : (l = pt(l, t, e)),
        l
      );
    }
    function P0(l, t, a, u) {
      return (ca(), (t.flags |= 256), ol(l, t, a, u), t.child);
    }
    var Ti = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Ei(l) {
      return { baseLanes: l, cachePool: Ao() };
    }
    function Ai(l, t, a) {
      return ((l = l !== null ? l.childLanes & ~a : 0), t && (l |= Dl), l);
    }
    function gd(l, t, a) {
      var u = t.pendingProps,
        e = !1,
        n = (t.flags & 128) !== 0,
        i;
      if (
        ((i = n) ||
          (i =
            l !== null && l.memoizedState === null
              ? !1
              : (I.current & 2) !== 0),
        i && ((e = !0), (t.flags &= -129)),
        (i = (t.flags & 32) !== 0),
        (t.flags &= -33),
        l === null)
      ) {
        if (B) {
          if (
            (e ? Ut(t) : Nt(t),
            (l = J)
              ? ((l = fm(l, Vl)),
                (l = l !== null && l.data !== "&" ? l : null),
                l !== null &&
                  ((t.memoizedState = {
                    dehydrated: l,
                    treeContext: Jt !== null ? { id: $l, overflow: Fl } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = So(l)),
                  (a.return = t),
                  (t.child = a),
                  (ml = t),
                  (J = null)))
              : (l = null),
            l === null)
          )
            throw wt(t);
          return (Nf(l) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var f = u.children;
        return (
          (u = u.fallback),
          e
            ? (Nt(t),
              (e = t.mode),
              (f = hn({ mode: "hidden", children: f }, e)),
              (u = ea(u, e, a, null)),
              (f.return = t),
              (u.return = t),
              (f.sibling = u),
              (t.child = f),
              (u = t.child),
              (u.memoizedState = Ei(a)),
              (u.childLanes = Ai(l, i, a)),
              (t.memoizedState = Ti),
              Mu(null, u))
            : (Ut(t), bf(t, f))
        );
      }
      var c = l.memoizedState;
      if (c !== null && ((f = c.dehydrated), f !== null)) {
        if (n)
          t.flags & 256
            ? (Ut(t), (t.flags &= -257), (t = Mi(l, t, a)))
            : t.memoizedState !== null
              ? (Nt(t), (t.child = l.child), (t.flags |= 128), (t = null))
              : (Nt(t),
                (f = u.fallback),
                (e = t.mode),
                (u = hn({ mode: "visible", children: u.children }, e)),
                (f = ea(f, e, a, null)),
                (f.flags |= 2),
                (u.return = t),
                (f.return = t),
                (u.sibling = f),
                (t.child = u),
                da(t, l.child, null, a),
                (u = t.child),
                (u.memoizedState = Ei(a)),
                (u.childLanes = Ai(l, i, a)),
                (t.memoizedState = Ti),
                (t = Mu(null, u)));
        else if ((Ut(t), Nf(f))) {
          if (((i = f.nextSibling && f.nextSibling.dataset), i)) var m = i.dgst;
          ((i = m),
            (u = Error(r(419))),
            (u.stack = ""),
            (u.digest = i),
            Ku({ value: u, source: null, stack: null }),
            (t = Mi(l, t, a)));
        } else if (
          (ul || nu(l, t, a, !1), (i = (a & l.childLanes) !== 0), ul || i)
        ) {
          if (
            ((i = V),
            i !== null && ((u = K1(i, a)), u !== 0 && u !== c.retryLane))
          )
            throw ((c.retryLane = u), ga(l, u), Tl(i, l, u), vc);
          (Uf(f) || bn(), (t = Mi(l, t, a)));
        } else
          Uf(f)
            ? ((t.flags |= 192), (t.child = l.child), (t = null))
            : ((l = c.treeContext),
              (J = Ll(f.nextSibling)),
              (ml = t),
              (B = !0),
              (Xt = null),
              (Vl = !1),
              l !== null && To(t, l),
              (t = bf(t, u.children)),
              (t.flags |= 4096));
        return t;
      }
      return e
        ? (Nt(t),
          (f = u.fallback),
          (e = t.mode),
          (c = l.child),
          (m = c.sibling),
          (u = ht(c, { mode: "hidden", children: u.children })),
          (u.subtreeFlags = c.subtreeFlags & 65011712),
          m !== null
            ? (f = ht(m, f))
            : ((f = ea(f, e, a, null)), (f.flags |= 2)),
          (f.return = t),
          (u.return = t),
          (u.sibling = f),
          (t.child = u),
          Mu(null, u),
          (u = t.child),
          (f = l.child.memoizedState),
          f === null
            ? (f = Ei(a))
            : ((e = f.cachePool),
              e !== null
                ? ((c = al._currentValue),
                  (e = e.parent !== c ? { parent: c, pool: c } : e))
                : (e = Ao()),
              (f = { baseLanes: f.baseLanes | a, cachePool: e })),
          (u.memoizedState = f),
          (u.childLanes = Ai(l, i, a)),
          (t.memoizedState = Ti),
          Mu(l.child, u))
        : (Ut(t),
          (a = l.child),
          (l = a.sibling),
          (a = ht(a, { mode: "visible", children: u.children })),
          (a.return = t),
          (a.sibling = null),
          l !== null &&
            ((i = t.deletions),
            i === null ? ((t.deletions = [l]), (t.flags |= 16)) : i.push(l)),
          (t.child = a),
          (t.memoizedState = null),
          a);
    }
    function bf(l, t) {
      return (
        (t = hn({ mode: "visible", children: t }, l.mode)),
        (t.return = l),
        (l.child = t)
      );
    }
    function hn(l, t) {
      return ((l = _l(22, l, null, t)), (l.lanes = 0), l);
    }
    function Mi(l, t, a) {
      return (
        da(t, l.child, null, a),
        (l = bf(t, t.pendingProps.children)),
        (l.flags |= 2),
        (t.memoizedState = null),
        l
      );
    }
    function l1(l, t, a) {
      l.lanes |= t;
      var u = l.alternate;
      (u !== null && (u.lanes |= t), uf(l.return, t, a));
    }
    function Oi(l, t, a, u, e, n) {
      var i = l.memoizedState;
      i === null
        ? (l.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: u,
            tail: a,
            tailMode: e,
            treeForkCount: n,
          })
        : ((i.isBackwards = t),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = u),
          (i.tail = a),
          (i.tailMode = e),
          (i.treeForkCount = n));
    }
    function bd(l, t, a) {
      var u = t.pendingProps,
        e = u.revealOrder,
        n = u.tail;
      u = u.children;
      var i = I.current,
        f = (i & 2) !== 0;
      if (
        (f ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
        R(I, i),
        ol(l, t, u, a),
        (u = B ? Lu : 0),
        !f && l !== null && (l.flags & 128) !== 0)
      )
        l: for (l = t.child; l !== null;) {
          if (l.tag === 13) l.memoizedState !== null && l1(l, a, t);
          else if (l.tag === 19) l1(l, a, t);
          else if (l.child !== null) {
            ((l.child.return = l), (l = l.child));
            continue;
          }
          if (l === t) break l;
          for (; l.sibling === null;) {
            if (l.return === null || l.return === t) break l;
            l = l.return;
          }
          ((l.sibling.return = l.return), (l = l.sibling));
        }
      switch (e) {
        case "forwards":
          for (a = t.child, e = null; a !== null;)
            ((l = a.alternate),
              l !== null && on(l) === null && (e = a),
              (a = a.sibling));
          ((a = e),
            a === null
              ? ((e = t.child), (t.child = null))
              : ((e = a.sibling), (a.sibling = null)),
            Oi(t, !1, e, a, n, u));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, e = t.child, t.child = null; e !== null;) {
            if (((l = e.alternate), l !== null && on(l) === null)) {
              t.child = e;
              break;
            }
            ((l = e.sibling), (e.sibling = a), (a = e), (e = l));
          }
          Oi(t, !0, a, null, n, u);
          break;
        case "together":
          Oi(t, !1, null, null, void 0, u);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function pt(l, t, a) {
      if (
        (l !== null && (t.dependencies = l.dependencies),
        (Wt |= t.lanes),
        (a & t.childLanes) === 0)
      )
        if (l !== null) {
          if ((nu(l, t, a, !1), (a & t.childLanes) === 0)) return null;
        } else return null;
      if (l !== null && t.child !== l.child) throw Error(r(153));
      if (t.child !== null) {
        for (
          l = t.child, a = ht(l, l.pendingProps), t.child = a, a.return = t;
          l.sibling !== null;
        )
          ((l = l.sibling),
            (a = a.sibling = ht(l, l.pendingProps)),
            (a.return = t));
        a.sibling = null;
      }
      return t.child;
    }
    function gc(l, t) {
      return (l.lanes & t) !== 0
        ? !0
        : ((l = l.dependencies), !!(l !== null && nn(l)));
    }
    function _h(l, t, a) {
      switch (t.tag) {
        case 3:
          (Ie(t, t.stateNode.containerInfo),
            Dt(t, al, l.memoizedState.cache),
            ca());
          break;
        case 27:
        case 5:
          Li(t);
          break;
        case 4:
          Ie(t, t.stateNode.containerInfo);
          break;
        case 10:
          Dt(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), df(t), null);
          break;
        case 13:
          var u = t.memoizedState;
          if (u !== null)
            return u.dehydrated !== null
              ? (Ut(t), (t.flags |= 128), null)
              : (a & t.child.childLanes) !== 0
                ? gd(l, t, a)
                : (Ut(t), (l = pt(l, t, a)), l !== null ? l.sibling : null);
          Ut(t);
          break;
        case 19:
          var e = (l.flags & 128) !== 0;
          if (
            ((u = (a & t.childLanes) !== 0),
            u || (nu(l, t, a, !1), (u = (a & t.childLanes) !== 0)),
            e)
          ) {
            if (u) return bd(l, t, a);
            t.flags |= 128;
          }
          if (
            ((e = t.memoizedState),
            e !== null &&
              ((e.rendering = null), (e.tail = null), (e.lastEffect = null)),
            R(I, I.current),
            u)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), vd(l, t, a, t.pendingProps));
        case 24:
          Dt(t, al, l.memoizedState.cache);
      }
      return pt(l, t, a);
    }
    function rd(l, t, a) {
      if (l !== null)
        if (l.memoizedProps !== t.pendingProps) ul = !0;
        else {
          if (!gc(l, a) && (t.flags & 128) === 0)
            return ((ul = !1), _h(l, t, a));
          ul = (l.flags & 131072) !== 0;
        }
      else ((ul = !1), B && (t.flags & 1048576) !== 0 && zo(t, Lu, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          l: {
            var u = t.pendingProps;
            if (((l = ta(t.elementType)), (t.type = l), typeof l == "function"))
              kf(l)
                ? ((u = sa(l, u)), (t.tag = 1), (t = I0(null, t, l, u, a)))
                : ((t.tag = 0), (t = gf(null, t, l, u, a)));
            else {
              if (l != null) {
                var e = l.$$typeof;
                if (e === Cf) {
                  ((t.tag = 11), (t = w0(null, t, l, u, a)));
                  break l;
                } else if (e === qf) {
                  ((t.tag = 14), (t = k0(null, t, l, u, a)));
                  break l;
                }
              }
              throw ((t = Vi(l) || l), Error(r(306, t, "")));
            }
          }
          return t;
        case 0:
          return gf(l, t, t.type, t.pendingProps, a);
        case 1:
          return ((u = t.type), (e = sa(u, t.pendingProps)), I0(l, t, u, e, a));
        case 3:
          l: {
            if ((Ie(t, t.stateNode.containerInfo), l === null))
              throw Error(r(387));
            u = t.pendingProps;
            var n = t.memoizedState;
            ((e = n.element), ff(l, t), Yu(t, u, null, a));
            var i = t.memoizedState;
            if (
              ((u = i.cache),
              Dt(t, al, u),
              u !== n.cache && ef(t, [al], a, !0),
              Bu(),
              (u = i.element),
              n.isDehydrated)
            )
              if (
                ((n = { element: u, isDehydrated: !1, cache: i.cache }),
                (t.updateQueue.baseState = n),
                (t.memoizedState = n),
                t.flags & 256)
              ) {
                t = P0(l, t, u, a);
                break l;
              } else if (u !== e) {
                ((e = Zl(Error(r(424)), t)), Ku(e), (t = P0(l, t, u, a)));
                break l;
              } else {
                switch (((l = t.stateNode.containerInfo), l.nodeType)) {
                  case 9:
                    l = l.body;
                    break;
                  default:
                    l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
                }
                for (
                  J = Ll(l.firstChild),
                    ml = t,
                    B = !0,
                    Xt = null,
                    Vl = !0,
                    a = _o(t, null, u, a),
                    t.child = a;
                  a;
                )
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
              }
            else {
              if ((ca(), u === e)) {
                t = pt(l, t, a);
                break l;
              }
              ol(l, t, u, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Ke(l, t),
            l === null
              ? (a = T1(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = a)
                : B ||
                  ((a = t.type),
                  (l = t.pendingProps),
                  (u = zn(Gt.current).createElement(a)),
                  (u[dl] = t),
                  (u[El] = l),
                  hl(u, a, l),
                  fl(u),
                  (t.stateNode = u))
              : (t.memoizedState = T1(
                  t.type,
                  l.memoizedProps,
                  t.pendingProps,
                  l.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Li(t),
            l === null &&
              B &&
              ((u = t.stateNode = cm(t.type, t.pendingProps, Gt.current)),
              (ml = t),
              (Vl = !0),
              (e = J),
              Ft(t.type) ? ((Hf = e), (J = Ll(u.firstChild))) : (J = e)),
            ol(l, t, t.pendingProps.children, a),
            Ke(l, t),
            l === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            l === null &&
              B &&
              ((e = u = J) &&
                ((u = ty(u, t.type, t.pendingProps, Vl)),
                u !== null
                  ? ((t.stateNode = u),
                    (ml = t),
                    (J = Ll(u.firstChild)),
                    (Vl = !1),
                    (e = !0))
                  : (e = !1)),
              e || wt(t)),
            Li(t),
            (e = t.type),
            (n = t.pendingProps),
            (i = l !== null ? l.memoizedProps : null),
            (u = n.children),
            _f(e, n) ? (u = null) : i !== null && _f(e, i) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((e = uc(l, t, rh, null, null, a)), (Fu._currentValue = e)),
            Ke(l, t),
            ol(l, t, u, a),
            t.child
          );
        case 6:
          return (
            l === null &&
              B &&
              ((l = a = J) &&
                ((a = ay(a, t.pendingProps, Vl)),
                a !== null
                  ? ((t.stateNode = a), (ml = t), (J = null), (l = !0))
                  : (l = !1)),
              l || wt(t)),
            null
          );
        case 13:
          return gd(l, t, a);
        case 4:
          return (
            Ie(t, t.stateNode.containerInfo),
            (u = t.pendingProps),
            l === null ? (t.child = da(t, null, u, a)) : ol(l, t, u, a),
            t.child
          );
        case 11:
          return w0(l, t, t.type, t.pendingProps, a);
        case 7:
          return (ol(l, t, t.pendingProps, a), t.child);
        case 8:
          return (ol(l, t, t.pendingProps.children, a), t.child);
        case 12:
          return (ol(l, t, t.pendingProps.children, a), t.child);
        case 10:
          return (
            (u = t.pendingProps),
            Dt(t, t.type, u.value),
            ol(l, t, u.children, a),
            t.child
          );
        case 9:
          return (
            (e = t.type._context),
            (u = t.pendingProps.children),
            oa(t),
            (e = sl(e)),
            (u = u(e)),
            (t.flags |= 1),
            ol(l, t, u, a),
            t.child
          );
        case 14:
          return k0(l, t, t.type, t.pendingProps, a);
        case 15:
          return yd(l, t, t.type, t.pendingProps, a);
        case 19:
          return bd(l, t, a);
        case 31:
          return Oh(l, t, a);
        case 22:
          return vd(l, t, a, t.pendingProps);
        case 24:
          return (
            oa(t),
            (u = sl(al)),
            l === null
              ? ((e = If()),
                e === null &&
                  ((e = V),
                  (n = Ff()),
                  (e.pooledCache = n),
                  n.refCount++,
                  n !== null && (e.pooledCacheLanes |= a),
                  (e = n)),
                (t.memoizedState = { parent: u, cache: e }),
                lc(t),
                Dt(t, al, e))
              : ((l.lanes & a) !== 0 && (ff(l, t), Yu(t, null, null, a), Bu()),
                (e = l.memoizedState),
                (n = t.memoizedState),
                e.parent !== u
                  ? ((e = { parent: u, cache: u }),
                    (t.memoizedState = e),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = e),
                    Dt(t, al, u))
                  : ((u = n.cache),
                    Dt(t, al, u),
                    u !== e.cache && ef(t, [al], a, !0))),
            ol(l, t, t.pendingProps.children, a),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(r(156, t.tag));
    }
    function et(l) {
      l.flags |= 4;
    }
    function _i(l, t, a, u, e) {
      if (((t = (l.mode & 32) !== 0) && (t = !1), t)) {
        if (((l.flags |= 16777216), (e & 335544128) === e))
          if (l.stateNode.complete) l.flags |= 8192;
          else if (Vd()) l.flags |= 8192;
          else throw ((ia = fn), Pf);
      } else l.flags &= -16777217;
    }
    function t1(l, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        l.flags &= -16777217;
      else if (((l.flags |= 16777216), !mm(t)))
        if (Vd()) l.flags |= 8192;
        else throw ((ia = fn), Pf);
    }
    function Ue(l, t) {
      (t !== null && (l.flags |= 4),
        l.flags & 16384 &&
          ((t = l.tag !== 22 ? V1() : 536870912), (l.lanes |= t), (Ia |= t)));
    }
    function ru(l, t) {
      if (!B)
        switch (l.tailMode) {
          case "hidden":
            t = l.tail;
            for (var a = null; t !== null;)
              (t.alternate !== null && (a = t), (t = t.sibling));
            a === null ? (l.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = l.tail;
            for (var u = null; a !== null;)
              (a.alternate !== null && (u = a), (a = a.sibling));
            u === null
              ? t || l.tail === null
                ? (l.tail = null)
                : (l.tail.sibling = null)
              : (u.sibling = null);
        }
    }
    function K(l) {
      var t = l.alternate !== null && l.alternate.child === l.child,
        a = 0,
        u = 0;
      if (t)
        for (var e = l.child; e !== null;)
          ((a |= e.lanes | e.childLanes),
            (u |= e.subtreeFlags & 65011712),
            (u |= e.flags & 65011712),
            (e.return = l),
            (e = e.sibling));
      else
        for (e = l.child; e !== null;)
          ((a |= e.lanes | e.childLanes),
            (u |= e.subtreeFlags),
            (u |= e.flags),
            (e.return = l),
            (e = e.sibling));
      return ((l.subtreeFlags |= u), (l.childLanes = a), t);
    }
    function Dh(l, t, a) {
      var u = t.pendingProps;
      switch (($f(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (K(t), null);
        case 1:
          return (K(t), null);
        case 3:
          return (
            (a = t.stateNode),
            (u = null),
            l !== null && (u = l.memoizedState.cache),
            t.memoizedState.cache !== u && (t.flags |= 2048),
            yt(al),
            Ja(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (l === null || l.child === null) &&
              (Ea(t)
                ? et(t)
                : l === null ||
                  (l.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), ri())),
            K(t),
            null
          );
        case 26:
          var e = t.type,
            n = t.memoizedState;
          return (
            l === null
              ? (et(t),
                n !== null ? (K(t), t1(t, n)) : (K(t), _i(t, e, null, u, a)))
              : n
                ? n !== l.memoizedState
                  ? (et(t), K(t), t1(t, n))
                  : (K(t), (t.flags &= -16777217))
                : ((l = l.memoizedProps),
                  l !== u && et(t),
                  K(t),
                  _i(t, e, l, u, a)),
            null
          );
        case 27:
          if (
            (Pe(t),
            (a = Gt.current),
            (e = t.type),
            l !== null && t.stateNode != null)
          )
            l.memoizedProps !== u && et(t);
          else {
            if (!u) {
              if (t.stateNode === null) throw Error(r(166));
              return (K(t), null);
            }
            ((l = Pl.current),
              Ea(t) ? N0(t, l) : ((l = cm(e, u, a)), (t.stateNode = l), et(t)));
          }
          return (K(t), null);
        case 5:
          if ((Pe(t), (e = t.type), l !== null && t.stateNode != null))
            l.memoizedProps !== u && et(t);
          else {
            if (!u) {
              if (t.stateNode === null) throw Error(r(166));
              return (K(t), null);
            }
            if (((n = Pl.current), Ea(t))) N0(t, n);
            else {
              var i = zn(Gt.current);
              switch (n) {
                case 1:
                  n = i.createElementNS("http://www.w3.org/2000/svg", e);
                  break;
                case 2:
                  n = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    e,
                  );
                  break;
                default:
                  switch (e) {
                    case "svg":
                      n = i.createElementNS("http://www.w3.org/2000/svg", e);
                      break;
                    case "math":
                      n = i.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        e,
                      );
                      break;
                    case "script":
                      ((n = i.createElement("div")),
                        (n.innerHTML = "<script><\/script>"),
                        (n = n.removeChild(n.firstChild)));
                      break;
                    case "select":
                      ((n =
                        typeof u.is == "string"
                          ? i.createElement("select", { is: u.is })
                          : i.createElement("select")),
                        u.multiple
                          ? (n.multiple = !0)
                          : u.size && (n.size = u.size));
                      break;
                    default:
                      n =
                        typeof u.is == "string"
                          ? i.createElement(e, { is: u.is })
                          : i.createElement(e);
                  }
              }
              ((n[dl] = t), (n[El] = u));
              l: for (i = t.child; i !== null;) {
                if (i.tag === 5 || i.tag === 6) n.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === t) break l;
                for (; i.sibling === null;) {
                  if (i.return === null || i.return === t) break l;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              t.stateNode = n;
              l: switch ((hl(n, e, u), e)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break l;
                case "img":
                  u = !0;
                  break l;
                default:
                  u = !1;
              }
              u && et(t);
            }
          }
          return (
            K(t),
            _i(
              t,
              t.type,
              l === null ? null : l.memoizedProps,
              t.pendingProps,
              a,
            ),
            null
          );
        case 6:
          if (l && t.stateNode != null) l.memoizedProps !== u && et(t);
          else {
            if (typeof u != "string" && t.stateNode === null)
              throw Error(r(166));
            if (((l = Gt.current), Ea(t))) {
              if (
                ((l = t.stateNode),
                (a = t.memoizedProps),
                (u = null),
                (e = ml),
                e !== null)
              )
                switch (e.tag) {
                  case 27:
                  case 5:
                    u = e.memoizedProps;
                }
              ((l[dl] = t),
                (l = !!(
                  l.nodeValue === a ||
                  (u !== null && u.suppressHydrationWarning === !0) ||
                  em(l.nodeValue, a)
                )),
                l || wt(t, !0));
            } else
              ((l = zn(l).createTextNode(u)), (l[dl] = t), (t.stateNode = l));
          }
          return (K(t), null);
        case 31:
          if (((a = t.memoizedState), l === null || l.memoizedState !== null)) {
            if (((u = Ea(t)), a !== null)) {
              if (l === null) {
                if (!u) throw Error(r(318));
                if (
                  ((l = t.memoizedState),
                  (l = l !== null ? l.dehydrated : null),
                  !l)
                )
                  throw Error(r(557));
                l[dl] = t;
              } else
                (ca(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (K(t), (l = !1));
            } else
              ((a = ri()),
                l !== null &&
                  l.memoizedState !== null &&
                  (l.memoizedState.hydrationErrors = a),
                (l = !0));
            if (!l) return t.flags & 256 ? (Ol(t), t) : (Ol(t), null);
            if ((t.flags & 128) !== 0) throw Error(r(558));
          }
          return (K(t), null);
        case 13:
          if (
            ((u = t.memoizedState),
            l === null ||
              (l.memoizedState !== null && l.memoizedState.dehydrated !== null))
          ) {
            if (((e = Ea(t)), u !== null && u.dehydrated !== null)) {
              if (l === null) {
                if (!e) throw Error(r(318));
                if (
                  ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
                )
                  throw Error(r(317));
                e[dl] = t;
              } else
                (ca(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (K(t), (e = !1));
            } else
              ((e = ri()),
                l !== null &&
                  l.memoizedState !== null &&
                  (l.memoizedState.hydrationErrors = e),
                (e = !0));
            if (!e) return t.flags & 256 ? (Ol(t), t) : (Ol(t), null);
          }
          return (
            Ol(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = a), t)
              : ((a = u !== null),
                (l = l !== null && l.memoizedState !== null),
                a &&
                  ((u = t.child),
                  (e = null),
                  u.alternate !== null &&
                    u.alternate.memoizedState !== null &&
                    u.alternate.memoizedState.cachePool !== null &&
                    (e = u.alternate.memoizedState.cachePool.pool),
                  (n = null),
                  u.memoizedState !== null &&
                    u.memoizedState.cachePool !== null &&
                    (n = u.memoizedState.cachePool.pool),
                  n !== e && (u.flags |= 2048)),
                a !== l && a && (t.child.flags |= 8192),
                Ue(t, t.updateQueue),
                K(t),
                null)
          );
        case 4:
          return (
            Ja(),
            l === null && Ec(t.stateNode.containerInfo),
            K(t),
            null
          );
        case 10:
          return (yt(t.type), K(t), null);
        case 19:
          if ((cl(I), (u = t.memoizedState), u === null)) return (K(t), null);
          if (((e = (t.flags & 128) !== 0), (n = u.rendering), n === null))
            if (e) ru(u, !1);
            else {
              if (F !== 0 || (l !== null && (l.flags & 128) !== 0))
                for (l = t.child; l !== null;) {
                  if (((n = on(l)), n !== null)) {
                    for (
                      t.flags |= 128,
                        ru(u, !1),
                        l = n.updateQueue,
                        t.updateQueue = l,
                        Ue(t, l),
                        t.subtreeFlags = 0,
                        l = a,
                        a = t.child;
                      a !== null;
                    )
                      (po(a, l), (a = a.sibling));
                    return (
                      R(I, (I.current & 1) | 2),
                      B && ct(t, u.treeForkCount),
                      t.child
                    );
                  }
                  l = l.sibling;
                }
              u.tail !== null &&
                Ul() > vn &&
                ((t.flags |= 128), (e = !0), ru(u, !1), (t.lanes = 4194304));
            }
          else {
            if (!e)
              if (((l = on(n)), l !== null)) {
                if (
                  ((t.flags |= 128),
                  (e = !0),
                  (l = l.updateQueue),
                  (t.updateQueue = l),
                  Ue(t, l),
                  ru(u, !0),
                  u.tail === null &&
                    u.tailMode === "hidden" &&
                    !n.alternate &&
                    !B)
                )
                  return (K(t), null);
              } else
                2 * Ul() - u.renderingStartTime > vn &&
                  a !== 536870912 &&
                  ((t.flags |= 128), (e = !0), ru(u, !1), (t.lanes = 4194304));
            u.isBackwards
              ? ((n.sibling = t.child), (t.child = n))
              : ((l = u.last),
                l !== null ? (l.sibling = n) : (t.child = n),
                (u.last = n));
          }
          return u.tail !== null
            ? ((l = u.tail),
              (u.rendering = l),
              (u.tail = l.sibling),
              (u.renderingStartTime = Ul()),
              (l.sibling = null),
              (a = I.current),
              R(I, e ? (a & 1) | 2 : a & 1),
              B && ct(t, u.treeForkCount),
              l)
            : (K(t), null);
        case 22:
        case 23:
          return (
            Ol(t),
            tc(),
            (u = t.memoizedState !== null),
            l !== null
              ? (l.memoizedState !== null) !== u && (t.flags |= 8192)
              : u && (t.flags |= 8192),
            u
              ? (a & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (K(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : K(t),
            (a = t.updateQueue),
            a !== null && Ue(t, a.retryQueue),
            (a = null),
            l !== null &&
              l.memoizedState !== null &&
              l.memoizedState.cachePool !== null &&
              (a = l.memoizedState.cachePool.pool),
            (u = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (u = t.memoizedState.cachePool.pool),
            u !== a && (t.flags |= 2048),
            l !== null && cl(na),
            null
          );
        case 24:
          return (
            (a = null),
            l !== null && (a = l.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            yt(al),
            K(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(r(156, t.tag));
    }
    function Uh(l, t) {
      switch (($f(t), t.tag)) {
        case 1:
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 3:
          return (
            yt(al),
            Ja(),
            (l = t.flags),
            (l & 65536) !== 0 && (l & 128) === 0
              ? ((t.flags = (l & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Pe(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Ol(t), t.alternate === null)) throw Error(r(340));
            ca();
          }
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Ol(t), (l = t.memoizedState), l !== null && l.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(r(340));
            ca();
          }
          return (
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 19:
          return (cl(I), null);
        case 4:
          return (Ja(), null);
        case 10:
          return (yt(t.type), null);
        case 22:
        case 23:
          return (
            Ol(t),
            tc(),
            l !== null && cl(na),
            (l = t.flags),
            l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
          );
        case 24:
          return (yt(al), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function pd(l, t) {
      switch (($f(t), t.tag)) {
        case 3:
          (yt(al), Ja());
          break;
        case 26:
        case 27:
        case 5:
          Pe(t);
          break;
        case 4:
          Ja();
          break;
        case 31:
          t.memoizedState !== null && Ol(t);
          break;
        case 13:
          Ol(t);
          break;
        case 19:
          cl(I);
          break;
        case 10:
          yt(t.type);
          break;
        case 22:
        case 23:
          (Ol(t), tc(), l !== null && cl(na));
          break;
        case 24:
          yt(al);
      }
    }
    function ce(l, t) {
      try {
        var a = t.updateQueue,
          u = a !== null ? a.lastEffect : null;
        if (u !== null) {
          var e = u.next;
          a = e;
          do {
            if ((a.tag & l) === l) {
              u = void 0;
              var n = a.create,
                i = a.inst;
              ((u = n()), (i.destroy = u));
            }
            a = a.next;
          } while (a !== e);
        }
      } catch (f) {
        X(t, t.return, f);
      }
    }
    function kt(l, t, a) {
      try {
        var u = t.updateQueue,
          e = u !== null ? u.lastEffect : null;
        if (e !== null) {
          var n = e.next;
          u = n;
          do {
            if ((u.tag & l) === l) {
              var i = u.inst,
                f = i.destroy;
              if (f !== void 0) {
                ((i.destroy = void 0), (e = t));
                var c = a,
                  m = f;
                try {
                  m();
                } catch (v) {
                  X(e, c, v);
                }
              }
            }
            u = u.next;
          } while (u !== n);
        }
      } catch (v) {
        X(t, t.return, v);
      }
    }
    function Sd(l) {
      var t = l.updateQueue;
      if (t !== null) {
        var a = l.stateNode;
        try {
          Uo(t, a);
        } catch (u) {
          X(l, l.return, u);
        }
      }
    }
    function zd(l, t, a) {
      ((a.props = sa(l.type, l.memoizedProps)), (a.state = l.memoizedState));
      try {
        a.componentWillUnmount();
      } catch (u) {
        X(l, t, u);
      }
    }
    function qu(l, t) {
      try {
        var a = l.ref;
        if (a !== null) {
          switch (l.tag) {
            case 26:
            case 27:
            case 5:
              var u = l.stateNode;
              break;
            case 30:
              u = l.stateNode;
              break;
            default:
              u = l.stateNode;
          }
          typeof a == "function" ? (l.refCleanup = a(u)) : (a.current = u);
        }
      } catch (e) {
        X(l, t, e);
      }
    }
    function Il(l, t) {
      var a = l.ref,
        u = l.refCleanup;
      if (a !== null)
        if (typeof u == "function")
          try {
            u();
          } catch (e) {
            X(l, t, e);
          } finally {
            ((l.refCleanup = null),
              (l = l.alternate),
              l != null && (l.refCleanup = null));
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (e) {
            X(l, t, e);
          }
        else a.current = null;
    }
    function Td(l) {
      var t = l.type,
        a = l.memoizedProps,
        u = l.stateNode;
      try {
        l: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && u.focus();
            break l;
          case "img":
            a.src ? (u.src = a.src) : a.srcSet && (u.srcset = a.srcSet);
        }
      } catch (e) {
        X(l, l.return, e);
      }
    }
    function Di(l, t, a) {
      try {
        var u = l.stateNode;
        (Wh(u, l.type, a, t), (u[El] = t));
      } catch (e) {
        X(l, l.return, e);
      }
    }
    function Ed(l) {
      return (
        l.tag === 5 ||
        l.tag === 3 ||
        l.tag === 26 ||
        (l.tag === 27 && Ft(l.type)) ||
        l.tag === 4
      );
    }
    function Ui(l) {
      l: for (;;) {
        for (; l.sibling === null;) {
          if (l.return === null || Ed(l.return)) return null;
          l = l.return;
        }
        for (
          l.sibling.return = l.return, l = l.sibling;
          l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
        ) {
          if (
            (l.tag === 27 && Ft(l.type)) ||
            l.flags & 2 ||
            l.child === null ||
            l.tag === 4
          )
            continue l;
          ((l.child.return = l), (l = l.child));
        }
        if (!(l.flags & 2)) return l.stateNode;
      }
    }
    function rf(l, t, a) {
      var u = l.tag;
      if (u === 5 || u === 6)
        ((l = l.stateNode),
          t
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a
              ).insertBefore(l, t)
            : ((t =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              t.appendChild(l),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = mt)));
      else if (
        u !== 4 &&
        (u === 27 && Ft(l.type) && ((a = l.stateNode), (t = null)),
        (l = l.child),
        l !== null)
      )
        for (rf(l, t, a), l = l.sibling; l !== null;)
          (rf(l, t, a), (l = l.sibling));
    }
    function yn(l, t, a) {
      var u = l.tag;
      if (u === 5 || u === 6)
        ((l = l.stateNode), t ? a.insertBefore(l, t) : a.appendChild(l));
      else if (
        u !== 4 &&
        (u === 27 && Ft(l.type) && (a = l.stateNode), (l = l.child), l !== null)
      )
        for (yn(l, t, a), l = l.sibling; l !== null;)
          (yn(l, t, a), (l = l.sibling));
    }
    function Ad(l) {
      var t = l.stateNode,
        a = l.memoizedProps;
      try {
        for (var u = l.type, e = t.attributes; e.length;)
          t.removeAttributeNode(e[0]);
        (hl(t, u, a), (t[dl] = l), (t[El] = a));
      } catch (n) {
        X(l, l.return, n);
      }
    }
    var ot = !1,
      tl = !1,
      Ni = !1,
      a1 = typeof WeakSet == "function" ? WeakSet : Set,
      il = null;
    function Nh(l, t) {
      if (((l = l.containerInfo), (Mf = Mn), (l = mo(l)), Kf(l))) {
        if ("selectionStart" in l)
          var a = { start: l.selectionStart, end: l.selectionEnd };
        else
          l: {
            a = ((a = l.ownerDocument) && a.defaultView) || window;
            var u = a.getSelection && a.getSelection();
            if (u && u.rangeCount !== 0) {
              a = u.anchorNode;
              var e = u.anchorOffset,
                n = u.focusNode;
              u = u.focusOffset;
              try {
                (a.nodeType, n.nodeType);
              } catch {
                a = null;
                break l;
              }
              var i = 0,
                f = -1,
                c = -1,
                m = 0,
                v = 0,
                b = l,
                h = null;
              t: for (;;) {
                for (
                  var y;
                  b !== a || (e !== 0 && b.nodeType !== 3) || (f = i + e),
                    b !== n || (u !== 0 && b.nodeType !== 3) || (c = i + u),
                    b.nodeType === 3 && (i += b.nodeValue.length),
                    (y = b.firstChild) !== null;
                )
                  ((h = b), (b = y));
                for (;;) {
                  if (b === l) break t;
                  if (
                    (h === a && ++m === e && (f = i),
                    h === n && ++v === u && (c = i),
                    (y = b.nextSibling) !== null)
                  )
                    break;
                  ((b = h), (h = b.parentNode));
                }
                b = y;
              }
              a = f === -1 || c === -1 ? null : { start: f, end: c };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        Of = { focusedElem: l, selectionRange: a }, Mn = !1, il = t;
        il !== null;
      )
        if (
          ((t = il), (l = t.child), (t.subtreeFlags & 1028) !== 0 && l !== null)
        )
          ((l.return = t), (il = l));
        else
          for (; il !== null;) {
            switch (((t = il), (n = t.alternate), (l = t.flags), t.tag)) {
              case 0:
                if (
                  (l & 4) !== 0 &&
                  ((l = t.updateQueue),
                  (l = l !== null ? l.events : null),
                  l !== null)
                )
                  for (a = 0; a < l.length; a++)
                    ((e = l[a]), (e.ref.impl = e.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((l & 1024) !== 0 && n !== null) {
                  ((l = void 0),
                    (a = t),
                    (e = n.memoizedProps),
                    (n = n.memoizedState),
                    (u = a.stateNode));
                  try {
                    var S = sa(a.type, e);
                    ((l = u.getSnapshotBeforeUpdate(S, n)),
                      (u.__reactInternalSnapshotBeforeUpdate = l));
                  } catch (E) {
                    X(a, a.return, E);
                  }
                }
                break;
              case 3:
                if ((l & 1024) !== 0) {
                  if (
                    ((l = t.stateNode.containerInfo), (a = l.nodeType), a === 9)
                  )
                    Df(l);
                  else if (a === 1)
                    switch (l.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Df(l);
                        break;
                      default:
                        l.textContent = "";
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
                if ((l & 1024) !== 0) throw Error(r(163));
            }
            if (((l = t.sibling), l !== null)) {
              ((l.return = t.return), (il = l));
              break;
            }
            il = t.return;
          }
    }
    function Md(l, t, a) {
      var u = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (it(l, a), u & 4 && ce(5, a));
          break;
        case 1:
          if ((it(l, a), u & 4))
            if (((l = a.stateNode), t === null))
              try {
                l.componentDidMount();
              } catch (i) {
                X(a, a.return, i);
              }
            else {
              var e = sa(a.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                l.componentDidUpdate(
                  e,
                  t,
                  l.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                X(a, a.return, i);
              }
            }
          (u & 64 && Sd(a), u & 512 && qu(a, a.return));
          break;
        case 3:
          if ((it(l, a), u & 64 && ((l = a.updateQueue), l !== null))) {
            if (((t = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  t = a.child.stateNode;
                  break;
                case 1:
                  t = a.child.stateNode;
              }
            try {
              Uo(l, t);
            } catch (i) {
              X(a, a.return, i);
            }
          }
          break;
        case 27:
          t === null && u & 4 && Ad(a);
        case 26:
        case 5:
          (it(l, a), t === null && u & 4 && Td(a), u & 512 && qu(a, a.return));
          break;
        case 12:
          it(l, a);
          break;
        case 31:
          (it(l, a), u & 4 && Dd(l, a));
          break;
        case 13:
          (it(l, a),
            u & 4 && Ud(l, a),
            u & 64 &&
              ((l = a.memoizedState),
              l !== null &&
                ((l = l.dehydrated),
                l !== null && ((a = Qh.bind(null, a)), uy(l, a)))));
          break;
        case 22:
          if (((u = a.memoizedState !== null || ot), !u)) {
            ((t = (t !== null && t.memoizedState !== null) || tl), (e = ot));
            var n = tl;
            ((ot = u),
              (tl = t) && !n
                ? ft(l, a, (a.subtreeFlags & 8772) !== 0)
                : it(l, a),
              (ot = e),
              (tl = n));
          }
          break;
        case 30:
          break;
        default:
          it(l, a);
      }
    }
    function Od(l) {
      var t = l.alternate;
      (t !== null && ((l.alternate = null), Od(t)),
        (l.child = null),
        (l.deletions = null),
        (l.sibling = null),
        l.tag === 5 && ((t = l.stateNode), t !== null && Qf(t)),
        (l.stateNode = null),
        (l.return = null),
        (l.dependencies = null),
        (l.memoizedProps = null),
        (l.memoizedState = null),
        (l.pendingProps = null),
        (l.stateNode = null),
        (l.updateQueue = null));
    }
    var W = null,
      Sl = !1;
    function nt(l, t, a) {
      for (a = a.child; a !== null;) (_d(l, t, a), (a = a.sibling));
    }
    function _d(l, t, a) {
      if (Nl && typeof Nl.onCommitFiberUnmount == "function")
        try {
          Nl.onCommitFiberUnmount(te, a);
        } catch {}
      switch (a.tag) {
        case 26:
          (tl || Il(a, t),
            nt(l, t, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                ((a = a.stateNode), a.parentNode.removeChild(a)));
          break;
        case 27:
          tl || Il(a, t);
          var u = W,
            e = Sl;
          (Ft(a.type) && ((W = a.stateNode), (Sl = !1)),
            nt(l, t, a),
            Qu(a.stateNode),
            (W = u),
            (Sl = e));
          break;
        case 5:
          tl || Il(a, t);
        case 6:
          if (
            ((u = W),
            (e = Sl),
            (W = null),
            nt(l, t, a),
            (W = u),
            (Sl = e),
            W !== null)
          )
            if (Sl)
              try {
                (W.nodeType === 9
                  ? W.body
                  : W.nodeName === "HTML"
                    ? W.ownerDocument.body
                    : W
                ).removeChild(a.stateNode);
              } catch (n) {
                X(a, t, n);
              }
            else
              try {
                W.removeChild(a.stateNode);
              } catch (n) {
                X(a, t, n);
              }
          break;
        case 18:
          W !== null &&
            (Sl
              ? ((l = W),
                b1(
                  l.nodeType === 9
                    ? l.body
                    : l.nodeName === "HTML"
                      ? l.ownerDocument.body
                      : l,
                  a.stateNode,
                ),
                au(l))
              : b1(W, a.stateNode));
          break;
        case 4:
          ((u = W),
            (e = Sl),
            (W = a.stateNode.containerInfo),
            (Sl = !0),
            nt(l, t, a),
            (W = u),
            (Sl = e));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (kt(2, a, t), tl || kt(4, a, t), nt(l, t, a));
          break;
        case 1:
          (tl ||
            (Il(a, t),
            (u = a.stateNode),
            typeof u.componentWillUnmount == "function" && zd(a, t, u)),
            nt(l, t, a));
          break;
        case 21:
          nt(l, t, a);
          break;
        case 22:
          ((tl = (u = tl) || a.memoizedState !== null), nt(l, t, a), (tl = u));
          break;
        default:
          nt(l, t, a);
      }
    }
    function Dd(l, t) {
      if (
        t.memoizedState === null &&
        ((l = t.alternate), l !== null && ((l = l.memoizedState), l !== null))
      ) {
        l = l.dehydrated;
        try {
          au(l);
        } catch (a) {
          X(t, t.return, a);
        }
      }
    }
    function Ud(l, t) {
      if (
        t.memoizedState === null &&
        ((l = t.alternate),
        l !== null &&
          ((l = l.memoizedState),
          l !== null && ((l = l.dehydrated), l !== null)))
      )
        try {
          au(l);
        } catch (a) {
          X(t, t.return, a);
        }
    }
    function Hh(l) {
      switch (l.tag) {
        case 31:
        case 13:
        case 19:
          var t = l.stateNode;
          return (t === null && (t = l.stateNode = new a1()), t);
        case 22:
          return (
            (l = l.stateNode),
            (t = l._retryCache),
            t === null && (t = l._retryCache = new a1()),
            t
          );
        default:
          throw Error(r(435, l.tag));
      }
    }
    function Ne(l, t) {
      var a = Hh(l);
      t.forEach(function (u) {
        if (!a.has(u)) {
          a.add(u);
          var e = jh.bind(null, l, u);
          u.then(e, e);
        }
      });
    }
    function rl(l, t) {
      var a = t.deletions;
      if (a !== null)
        for (var u = 0; u < a.length; u++) {
          var e = a[u],
            n = l,
            i = t,
            f = i;
          l: for (; f !== null;) {
            switch (f.tag) {
              case 27:
                if (Ft(f.type)) {
                  ((W = f.stateNode), (Sl = !1));
                  break l;
                }
                break;
              case 5:
                ((W = f.stateNode), (Sl = !1));
                break l;
              case 3:
              case 4:
                ((W = f.stateNode.containerInfo), (Sl = !0));
                break l;
            }
            f = f.return;
          }
          if (W === null) throw Error(r(160));
          (_d(n, i, e),
            (W = null),
            (Sl = !1),
            (n = e.alternate),
            n !== null && (n.return = null),
            (e.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (Nd(t, l), (t = t.sibling));
    }
    var wl = null;
    function Nd(l, t) {
      var a = l.alternate,
        u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (rl(t, l),
            pl(l),
            u & 4 && (kt(3, l, l.return), ce(3, l), kt(5, l, l.return)));
          break;
        case 1:
          (rl(t, l),
            pl(l),
            u & 512 && (tl || a === null || Il(a, a.return)),
            u & 64 &&
              ot &&
              ((l = l.updateQueue),
              l !== null &&
                ((u = l.callbacks),
                u !== null &&
                  ((a = l.shared.hiddenCallbacks),
                  (l.shared.hiddenCallbacks = a === null ? u : a.concat(u))))));
          break;
        case 26:
          var e = wl;
          if (
            (rl(t, l),
            pl(l),
            u & 512 && (tl || a === null || Il(a, a.return)),
            u & 4)
          ) {
            var n = a !== null ? a.memoizedState : null;
            if (((u = l.memoizedState), a === null))
              if (u === null)
                if (l.stateNode === null) {
                  l: {
                    ((u = l.type),
                      (a = l.memoizedProps),
                      (e = e.ownerDocument || e));
                    t: switch (u) {
                      case "title":
                        ((n = e.getElementsByTagName("title")[0]),
                          (!n ||
                            n[ee] ||
                            n[dl] ||
                            n.namespaceURI === "http://www.w3.org/2000/svg" ||
                            n.hasAttribute("itemprop")) &&
                            ((n = e.createElement(u)),
                            e.head.insertBefore(
                              n,
                              e.querySelector("head > title"),
                            )),
                          hl(n, u, a),
                          (n[dl] = l),
                          fl(n),
                          (u = n));
                        break l;
                      case "link":
                        var i = A1("link", "href", e).get(u + (a.href || ""));
                        if (i) {
                          for (var f = 0; f < i.length; f++)
                            if (
                              ((n = i[f]),
                              n.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                n.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                n.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                n.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        ((n = e.createElement(u)),
                          hl(n, u, a),
                          e.head.appendChild(n));
                        break;
                      case "meta":
                        if (
                          (i = A1("meta", "content", e).get(
                            u + (a.content || ""),
                          ))
                        ) {
                          for (f = 0; f < i.length; f++)
                            if (
                              ((n = i[f]),
                              n.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                n.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                n.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                n.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                n.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        ((n = e.createElement(u)),
                          hl(n, u, a),
                          e.head.appendChild(n));
                        break;
                      default:
                        throw Error(r(468, u));
                    }
                    ((n[dl] = l), fl(n), (u = n));
                  }
                  l.stateNode = u;
                } else M1(e, l.type, l.stateNode);
              else l.stateNode = E1(e, u, l.memoizedProps);
            else
              n !== u
                ? (n === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : n.count--,
                  u === null
                    ? M1(e, l.type, l.stateNode)
                    : E1(e, u, l.memoizedProps))
                : u === null &&
                  l.stateNode !== null &&
                  Di(l, l.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          (rl(t, l),
            pl(l),
            u & 512 && (tl || a === null || Il(a, a.return)),
            a !== null && u & 4 && Di(l, l.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            (rl(t, l),
            pl(l),
            u & 512 && (tl || a === null || Il(a, a.return)),
            l.flags & 32)
          ) {
            e = l.stateNode;
            try {
              ka(e, "");
            } catch (S) {
              X(l, l.return, S);
            }
          }
          (u & 4 &&
            l.stateNode != null &&
            ((e = l.memoizedProps), Di(l, e, a !== null ? a.memoizedProps : e)),
            u & 1024 && (Ni = !0));
          break;
        case 6:
          if ((rl(t, l), pl(l), u & 4)) {
            if (l.stateNode === null) throw Error(r(162));
            ((u = l.memoizedProps), (a = l.stateNode));
            try {
              a.nodeValue = u;
            } catch (S) {
              X(l, l.return, S);
            }
          }
          break;
        case 3:
          if (
            ((ke = null),
            (e = wl),
            (wl = Tn(t.containerInfo)),
            rl(t, l),
            (wl = e),
            pl(l),
            u & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              au(t.containerInfo);
            } catch (S) {
              X(l, l.return, S);
            }
          Ni && ((Ni = !1), Hd(l));
          break;
        case 4:
          ((u = wl),
            (wl = Tn(l.stateNode.containerInfo)),
            rl(t, l),
            pl(l),
            (wl = u));
          break;
        case 12:
          (rl(t, l), pl(l));
          break;
        case 31:
          (rl(t, l),
            pl(l),
            u & 4 &&
              ((u = l.updateQueue),
              u !== null && ((l.updateQueue = null), Ne(l, u))));
          break;
        case 13:
          (rl(t, l),
            pl(l),
            l.child.flags & 8192 &&
              (l.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Xn = Ul()),
            u & 4 &&
              ((u = l.updateQueue),
              u !== null && ((l.updateQueue = null), Ne(l, u))));
          break;
        case 22:
          e = l.memoizedState !== null;
          var c = a !== null && a.memoizedState !== null,
            m = ot,
            v = tl;
          if (
            ((ot = m || e),
            (tl = v || c),
            rl(t, l),
            (tl = v),
            (ot = m),
            pl(l),
            u & 8192)
          )
            l: for (
              t = l.stateNode,
                t._visibility = e ? t._visibility & -2 : t._visibility | 1,
                e && (a === null || c || ot || tl || aa(l)),
                a = null,
                t = l;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (a === null) {
                  c = a = t;
                  try {
                    if (((n = c.stateNode), e))
                      ((i = n.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"));
                    else {
                      f = c.stateNode;
                      var b = c.memoizedProps.style,
                        h =
                          b != null && b.hasOwnProperty("display")
                            ? b.display
                            : null;
                      f.style.display =
                        h == null || typeof h == "boolean"
                          ? ""
                          : ("" + h).trim();
                    }
                  } catch (S) {
                    X(c, c.return, S);
                  }
                }
              } else if (t.tag === 6) {
                if (a === null) {
                  c = t;
                  try {
                    c.stateNode.nodeValue = e ? "" : c.memoizedProps;
                  } catch (S) {
                    X(c, c.return, S);
                  }
                }
              } else if (t.tag === 18) {
                if (a === null) {
                  c = t;
                  try {
                    var y = c.stateNode;
                    e ? r1(y, !0) : r1(c.stateNode, !1);
                  } catch (S) {
                    X(c, c.return, S);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === l) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === l) break l;
              for (; t.sibling === null;) {
                if (t.return === null || t.return === l) break l;
                (a === t && (a = null), (t = t.return));
              }
              (a === t && (a = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          u & 4 &&
            ((u = l.updateQueue),
            u !== null &&
              ((a = u.retryQueue),
              a !== null && ((u.retryQueue = null), Ne(l, a))));
          break;
        case 19:
          (rl(t, l),
            pl(l),
            u & 4 &&
              ((u = l.updateQueue),
              u !== null && ((l.updateQueue = null), Ne(l, u))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (rl(t, l), pl(l));
      }
    }
    function pl(l) {
      var t = l.flags;
      if (t & 2) {
        try {
          for (var a, u = l.return; u !== null;) {
            if (Ed(u)) {
              a = u;
              break;
            }
            u = u.return;
          }
          if (a == null) throw Error(r(160));
          switch (a.tag) {
            case 27:
              var e = a.stateNode,
                n = Ui(l);
              yn(l, n, e);
              break;
            case 5:
              var i = a.stateNode;
              a.flags & 32 && (ka(i, ""), (a.flags &= -33));
              var f = Ui(l);
              yn(l, f, i);
              break;
            case 3:
            case 4:
              var c = a.stateNode.containerInfo,
                m = Ui(l);
              rf(l, m, c);
              break;
            default:
              throw Error(r(161));
          }
        } catch (v) {
          X(l, l.return, v);
        }
        l.flags &= -3;
      }
      t & 4096 && (l.flags &= -4097);
    }
    function Hd(l) {
      if (l.subtreeFlags & 1024)
        for (l = l.child; l !== null;) {
          var t = l;
          (Hd(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (l = l.sibling));
        }
    }
    function it(l, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (Md(l, t.alternate, t), (t = t.sibling));
    }
    function aa(l) {
      for (l = l.child; l !== null;) {
        var t = l;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (kt(4, t, t.return), aa(t));
            break;
          case 1:
            Il(t, t.return);
            var a = t.stateNode;
            (typeof a.componentWillUnmount == "function" && zd(t, t.return, a),
              aa(t));
            break;
          case 27:
            Qu(t.stateNode);
          case 26:
          case 5:
            (Il(t, t.return), aa(t));
            break;
          case 22:
            t.memoizedState === null && aa(t);
            break;
          case 30:
            aa(t);
            break;
          default:
            aa(t);
        }
        l = l.sibling;
      }
    }
    function ft(l, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
        var u = t.alternate,
          e = l,
          n = t,
          i = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            (ft(e, n, a), ce(4, n));
            break;
          case 1:
            if (
              (ft(e, n, a),
              (u = n),
              (e = u.stateNode),
              typeof e.componentDidMount == "function")
            )
              try {
                e.componentDidMount();
              } catch (m) {
                X(u, u.return, m);
              }
            if (((u = n), (e = u.updateQueue), e !== null)) {
              var f = u.stateNode;
              try {
                var c = e.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    e.shared.hiddenCallbacks = null, e = 0;
                    e < c.length;
                    e++
                  )
                    Do(c[e], f);
              } catch (m) {
                X(u, u.return, m);
              }
            }
            (a && i & 64 && Sd(n), qu(n, n.return));
            break;
          case 27:
            Ad(n);
          case 26:
          case 5:
            (ft(e, n, a), a && u === null && i & 4 && Td(n), qu(n, n.return));
            break;
          case 12:
            ft(e, n, a);
            break;
          case 31:
            (ft(e, n, a), a && i & 4 && Dd(e, n));
            break;
          case 13:
            (ft(e, n, a), a && i & 4 && Ud(e, n));
            break;
          case 22:
            (n.memoizedState === null && ft(e, n, a), qu(n, n.return));
            break;
          case 30:
            break;
          default:
            ft(e, n, a);
        }
        t = t.sibling;
      }
    }
    function bc(l, t) {
      var a = null;
      (l !== null &&
        l.memoizedState !== null &&
        l.memoizedState.cachePool !== null &&
        (a = l.memoizedState.cachePool.pool),
        (l = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (l = t.memoizedState.cachePool.pool),
        l !== a && (l != null && l.refCount++, a != null && ie(a)));
    }
    function rc(l, t) {
      ((l = null),
        t.alternate !== null && (l = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== l && (t.refCount++, l != null && ie(l)));
    }
    function Jl(l, t, a, u) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (Bd(l, t, a, u), (t = t.sibling));
    }
    function Bd(l, t, a, u) {
      var e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Jl(l, t, a, u), e & 2048 && ce(9, t));
          break;
        case 1:
          Jl(l, t, a, u);
          break;
        case 3:
          (Jl(l, t, a, u),
            e & 2048 &&
              ((l = null),
              t.alternate !== null && (l = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== l && (t.refCount++, l != null && ie(l))));
          break;
        case 12:
          if (e & 2048) {
            (Jl(l, t, a, u), (l = t.stateNode));
            try {
              var n = t.memoizedProps,
                i = n.id,
                f = n.onPostCommit;
              typeof f == "function" &&
                f(
                  i,
                  t.alternate === null ? "mount" : "update",
                  l.passiveEffectDuration,
                  -0,
                );
            } catch (c) {
              X(t, t.return, c);
            }
          } else Jl(l, t, a, u);
          break;
        case 31:
          Jl(l, t, a, u);
          break;
        case 13:
          Jl(l, t, a, u);
          break;
        case 23:
          break;
        case 22:
          ((n = t.stateNode),
            (i = t.alternate),
            t.memoizedState !== null
              ? n._visibility & 2
                ? Jl(l, t, a, u)
                : xu(l, t)
              : n._visibility & 2
                ? Jl(l, t, a, u)
                : ((n._visibility |= 2),
                  Ma(l, t, a, u, (t.subtreeFlags & 10256) !== 0 || !1)),
            e & 2048 && bc(i, t));
          break;
        case 24:
          (Jl(l, t, a, u), e & 2048 && rc(t.alternate, t));
          break;
        default:
          Jl(l, t, a, u);
      }
    }
    function Ma(l, t, a, u, e) {
      for (
        e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;
      ) {
        var n = l,
          i = t,
          f = a,
          c = u,
          m = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Ma(n, i, f, c, e), ce(8, i));
            break;
          case 23:
            break;
          case 22:
            var v = i.stateNode;
            (i.memoizedState !== null
              ? v._visibility & 2
                ? Ma(n, i, f, c, e)
                : xu(n, i)
              : ((v._visibility |= 2), Ma(n, i, f, c, e)),
              e && m & 2048 && bc(i.alternate, i));
            break;
          case 24:
            (Ma(n, i, f, c, e), e && m & 2048 && rc(i.alternate, i));
            break;
          default:
            Ma(n, i, f, c, e);
        }
        t = t.sibling;
      }
    }
    function xu(l, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var a = l,
            u = t,
            e = u.flags;
          switch (u.tag) {
            case 22:
              (xu(a, u), e & 2048 && bc(u.alternate, u));
              break;
            case 24:
              (xu(a, u), e & 2048 && rc(u.alternate, u));
              break;
            default:
              xu(a, u);
          }
          t = t.sibling;
        }
    }
    var Ou = 8192;
    function Aa(l, t, a) {
      if (l.subtreeFlags & Ou)
        for (l = l.child; l !== null;) (Yd(l, t, a), (l = l.sibling));
    }
    function Yd(l, t, a) {
      switch (l.tag) {
        case 26:
          (Aa(l, t, a),
            l.flags & Ou &&
              l.memoizedState !== null &&
              vy(a, wl, l.memoizedState, l.memoizedProps));
          break;
        case 5:
          Aa(l, t, a);
          break;
        case 3:
        case 4:
          var u = wl;
          ((wl = Tn(l.stateNode.containerInfo)), Aa(l, t, a), (wl = u));
          break;
        case 22:
          l.memoizedState === null &&
            ((u = l.alternate),
            u !== null && u.memoizedState !== null
              ? ((u = Ou), (Ou = 16777216), Aa(l, t, a), (Ou = u))
              : Aa(l, t, a));
          break;
        default:
          Aa(l, t, a);
      }
    }
    function Cd(l) {
      var t = l.alternate;
      if (t !== null && ((l = t.child), l !== null)) {
        t.child = null;
        do ((t = l.sibling), (l.sibling = null), (l = t));
        while (l !== null);
      }
    }
    function pu(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var u = t[a];
            ((il = u), xd(u, l));
          }
        Cd(l);
      }
      if (l.subtreeFlags & 10256)
        for (l = l.child; l !== null;) (qd(l), (l = l.sibling));
    }
    function qd(l) {
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (pu(l), l.flags & 2048 && kt(9, l, l.return));
          break;
        case 3:
          pu(l);
          break;
        case 12:
          pu(l);
          break;
        case 22:
          var t = l.stateNode;
          l.memoizedState !== null &&
          t._visibility & 2 &&
          (l.return === null || l.return.tag !== 13)
            ? ((t._visibility &= -3), Je(l))
            : pu(l);
          break;
        default:
          pu(l);
      }
    }
    function Je(l) {
      var t = l.deletions;
      if ((l.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var u = t[a];
            ((il = u), xd(u, l));
          }
        Cd(l);
      }
      for (l = l.child; l !== null;) {
        switch (((t = l), t.tag)) {
          case 0:
          case 11:
          case 15:
            (kt(8, t, t.return), Je(t));
            break;
          case 22:
            ((a = t.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), Je(t)));
            break;
          default:
            Je(t);
        }
        l = l.sibling;
      }
    }
    function xd(l, t) {
      for (; il !== null;) {
        var a = il;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            kt(8, a, t);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var u = a.memoizedState.cachePool.pool;
              u != null && u.refCount++;
            }
            break;
          case 24:
            ie(a.memoizedState.cache);
        }
        if (((u = a.child), u !== null)) ((u.return = a), (il = u));
        else
          l: for (a = l; il !== null;) {
            u = il;
            var e = u.sibling,
              n = u.return;
            if ((Od(u), u === a)) {
              il = null;
              break l;
            }
            if (e !== null) {
              ((e.return = n), (il = e));
              break l;
            }
            il = n;
          }
      }
    }
    var Bh = {
        getCacheForType: function (l) {
          var t = sl(al),
            a = t.data.get(l);
          return (a === void 0 && ((a = l()), t.data.set(l, a)), a);
        },
        cacheSignal: function () {
          return sl(al).controller.signal;
        },
      },
      Yh = typeof WeakMap == "function" ? WeakMap : Map,
      q = 0,
      V = null,
      U = null,
      H = 0,
      G = 0,
      Ml = null,
      Ct = !1,
      fu = !1,
      pc = !1,
      St = 0,
      F = 0,
      Wt = 0,
      fa = 0,
      Sc = 0,
      Dl = 0,
      Ia = 0,
      Gu = null,
      zl = null,
      pf = !1,
      Xn = 0,
      Gd = 0,
      vn = 1 / 0,
      gn = null,
      Zt = null,
      el = 0,
      Vt = null,
      Pa = null,
      vt = 0,
      Sf = 0,
      zf = null,
      Xd = null,
      Xu = 0,
      Tf = null;
    function Bl() {
      return (q & 2) !== 0 && H !== 0 ? H & -H : A.T !== null ? Tc() : J1();
    }
    function Qd() {
      if (Dl === 0)
        if ((H & 536870912) === 0 || B) {
          var l = Se;
          ((Se <<= 1), (Se & 3932160) === 0 && (Se = 262144), (Dl = l));
        } else Dl = 536870912;
      return ((l = Cl.current), l !== null && (l.flags |= 32), Dl);
    }
    function Tl(l, t, a) {
      (((l === V && (G === 2 || G === 9)) || l.cancelPendingCommit !== null) &&
        (lu(l, 0), qt(l, H, Dl, !1)),
        ue(l, a),
        ((q & 2) === 0 || l !== V) &&
          (l === V && ((q & 2) === 0 && (fa |= a), F === 4 && qt(l, H, Dl, !1)),
          tt(l)));
    }
    function jd(l, t, a) {
      if ((q & 6) !== 0) throw Error(r(327));
      var u = (!a && (t & 127) === 0 && (t & l.expiredLanes) === 0) || ae(l, t),
        e = u ? xh(l, t) : Hi(l, t, !0),
        n = u;
      do {
        if (e === 0) {
          fu && !u && qt(l, t, 0, !1);
          break;
        } else {
          if (((a = l.current.alternate), n && !Ch(a))) {
            ((e = Hi(l, t, !1)), (n = !1));
            continue;
          }
          if (e === 2) {
            if (((n = t), l.errorRecoveryDisabledLanes & n)) var i = 0;
            else
              ((i = l.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              t = i;
              l: {
                var f = l;
                e = Gu;
                var c = f.current.memoizedState.isDehydrated;
                if (
                  (c && (lu(f, i).flags |= 256), (i = Hi(f, i, !1)), i !== 2)
                ) {
                  if (pc && !c) {
                    ((f.errorRecoveryDisabledLanes |= n), (fa |= n), (e = 4));
                    break l;
                  }
                  ((n = zl),
                    (zl = e),
                    n !== null &&
                      (zl === null ? (zl = n) : zl.push.apply(zl, n)));
                }
                e = i;
              }
              if (((n = !1), e !== 2)) continue;
            }
          }
          if (e === 1) {
            (lu(l, 0), qt(l, t, 0, !0));
            break;
          }
          l: {
            switch (((u = l), (n = e), n)) {
              case 0:
              case 1:
                throw Error(r(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                qt(u, t, Dl, !Ct);
                break l;
              case 2:
                zl = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(r(329));
            }
            if ((t & 62914560) === t && ((e = Xn + 300 - Ul()), 10 < e)) {
              if ((qt(u, t, Dl, !Ct), _n(u, 0, !0) !== 0)) break l;
              ((vt = t),
                (u.timeoutHandle = im(
                  u1.bind(
                    null,
                    u,
                    a,
                    zl,
                    gn,
                    pf,
                    t,
                    Dl,
                    fa,
                    Ia,
                    Ct,
                    n,
                    "Throttled",
                    -0,
                    0,
                  ),
                  e,
                )));
              break l;
            }
            u1(u, a, zl, gn, pf, t, Dl, fa, Ia, Ct, n, null, -0, 0);
          }
        }
        break;
      } while (!0);
      tt(l);
    }
    function u1(l, t, a, u, e, n, i, f, c, m, v, b, h, y) {
      if (
        ((l.timeoutHandle = -1),
        (b = t.subtreeFlags),
        b & 8192 || (b & 16785408) === 16785408)
      ) {
        ((b = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: mt,
        }),
          Yd(t, n, b));
        var S =
          (n & 62914560) === n
            ? Xn - Ul()
            : (n & 4194048) === n
              ? Gd - Ul()
              : 0;
        if (((S = gy(b, S)), S !== null)) {
          ((vt = n),
            (l.cancelPendingCommit = S(
              n1.bind(null, l, t, n, a, u, e, i, f, c, v, b, null, h, y),
            )),
            qt(l, n, i, !m));
          return;
        }
      }
      n1(l, t, n, a, u, e, i, f, c);
    }
    function Ch(l) {
      for (var t = l; ;) {
        var a = t.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          t.flags & 16384 &&
          ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var u = 0; u < a.length; u++) {
            var e = a[u],
              n = e.getSnapshot;
            e = e.value;
            try {
              if (!Yl(n(), e)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          ((a.return = t), (t = a));
        else {
          if (t === l) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === l) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function qt(l, t, a, u) {
      ((t &= ~Sc),
        (t &= ~fa),
        (l.suspendedLanes |= t),
        (l.pingedLanes &= ~t),
        u && (l.warmLanes |= t),
        (u = l.expirationTimes));
      for (var e = t; 0 < e;) {
        var n = 31 - Hl(e),
          i = 1 << n;
        ((u[n] = -1), (e &= ~i));
      }
      a !== 0 && R1(l, a, t);
    }
    function Qn() {
      return (q & 6) === 0 ? (oe(0, !1), !1) : !0;
    }
    function zc() {
      if (U !== null) {
        if (G === 0) var l = U.return;
        else ((l = U), (st = ba = null), ic(l), (Ra = null), (Ju = 0), (l = U));
        for (; l !== null;) (pd(l.alternate, l), (l = l.return));
        U = null;
      }
    }
    function lu(l, t) {
      var a = l.timeoutHandle;
      (a !== -1 && ((l.timeoutHandle = -1), Ih(a)),
        (a = l.cancelPendingCommit),
        a !== null && ((l.cancelPendingCommit = null), a()),
        (vt = 0),
        zc(),
        (V = l),
        (U = a = ht(l.current, null)),
        (H = t),
        (G = 0),
        (Ml = null),
        (Ct = !1),
        (fu = ae(l, t)),
        (pc = !1),
        (Ia = Dl = Sc = fa = Wt = F = 0),
        (zl = Gu = null),
        (pf = !1),
        (t & 8) !== 0 && (t |= t & 32));
      var u = l.entangledLanes;
      if (u !== 0)
        for (l = l.entanglements, u &= t; 0 < u;) {
          var e = 31 - Hl(u),
            n = 1 << e;
          ((t |= l[e]), (u &= ~n));
        }
      return ((St = t), Hn(), a);
    }
    function Zd(l, t) {
      ((O = null),
        (A.H = ku),
        t === iu || t === Yn
          ? ((t = q0()), (G = 3))
          : t === Pf
            ? ((t = q0()), (G = 4))
            : (G =
                t === vc
                  ? 8
                  : t !== null &&
                      typeof t == "object" &&
                      typeof t.then == "function"
                    ? 6
                    : 1),
        (Ml = t),
        U === null && ((F = 1), sn(l, Zl(t, l.current))));
    }
    function Vd() {
      var l = Cl.current;
      return l === null
        ? !0
        : (H & 4194048) === H
          ? Rl === null
          : (H & 62914560) === H || (H & 536870912) !== 0
            ? l === Rl
            : !1;
    }
    function Rd() {
      var l = A.H;
      return ((A.H = ku), l === null ? ku : l);
    }
    function Ld() {
      var l = A.A;
      return ((A.A = Bh), l);
    }
    function bn() {
      ((F = 4),
        Ct || ((H & 4194048) !== H && Cl.current !== null) || (fu = !0),
        ((Wt & 134217727) === 0 && (fa & 134217727) === 0) ||
          V === null ||
          qt(V, H, Dl, !1));
    }
    function Hi(l, t, a) {
      var u = q;
      q |= 2;
      var e = Rd(),
        n = Ld();
      ((V !== l || H !== t) && ((gn = null), lu(l, t)), (t = !1));
      var i = F;
      l: do
        try {
          if (G !== 0 && U !== null) {
            var f = U,
              c = Ml;
            switch (G) {
              case 8:
                (zc(), (i = 6));
                break l;
              case 3:
              case 2:
              case 9:
              case 6:
                Cl.current === null && (t = !0);
                var m = G;
                if (((G = 0), (Ml = null), Xa(l, f, c, m), a && fu)) {
                  i = 0;
                  break l;
                }
                break;
              default:
                ((m = G), (G = 0), (Ml = null), Xa(l, f, c, m));
            }
          }
          (qh(), (i = F));
          break;
        } catch (v) {
          Zd(l, v);
        }
      while (!0);
      return (
        t && l.shellSuspendCounter++,
        (st = ba = null),
        (q = u),
        (A.H = e),
        (A.A = n),
        U === null && ((V = null), (H = 0), Hn()),
        i
      );
    }
    function qh() {
      for (; U !== null;) Kd(U);
    }
    function xh(l, t) {
      var a = q;
      q |= 2;
      var u = Rd(),
        e = Ld();
      V !== l || H !== t
        ? ((gn = null), (vn = Ul() + 500), lu(l, t))
        : (fu = ae(l, t));
      l: do
        try {
          if (G !== 0 && U !== null) {
            t = U;
            var n = Ml;
            t: switch (G) {
              case 1:
                ((G = 0), (Ml = null), Xa(l, t, n, 1));
                break;
              case 2:
              case 9:
                if (C0(n)) {
                  ((G = 0), (Ml = null), e1(t));
                  break;
                }
                ((t = function () {
                  ((G !== 2 && G !== 9) || V !== l || (G = 7), tt(l));
                }),
                  n.then(t, t));
                break l;
              case 3:
                G = 7;
                break l;
              case 4:
                G = 5;
                break l;
              case 7:
                C0(n)
                  ? ((G = 0), (Ml = null), e1(t))
                  : ((G = 0), (Ml = null), Xa(l, t, n, 7));
                break;
              case 5:
                var i = null;
                switch (U.tag) {
                  case 26:
                    i = U.memoizedState;
                  case 5:
                  case 27:
                    var f = U;
                    if (i ? mm(i) : f.stateNode.complete) {
                      ((G = 0), (Ml = null));
                      var c = f.sibling;
                      if (c !== null) U = c;
                      else {
                        var m = f.return;
                        m !== null ? ((U = m), jn(m)) : (U = null);
                      }
                      break t;
                    }
                }
                ((G = 0), (Ml = null), Xa(l, t, n, 5));
                break;
              case 6:
                ((G = 0), (Ml = null), Xa(l, t, n, 6));
                break;
              case 8:
                (zc(), (F = 6));
                break l;
              default:
                throw Error(r(462));
            }
          }
          Gh();
          break;
        } catch (v) {
          Zd(l, v);
        }
      while (!0);
      return (
        (st = ba = null),
        (A.H = u),
        (A.A = e),
        (q = a),
        U !== null ? 0 : ((V = null), (H = 0), Hn(), F)
      );
    }
    function Gh() {
      for (; U !== null && !is();) Kd(U);
    }
    function Kd(l) {
      var t = rd(l.alternate, l, St);
      ((l.memoizedProps = l.pendingProps), t === null ? jn(l) : (U = t));
    }
    function e1(l) {
      var t = l,
        a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = F0(a, t, t.pendingProps, t.type, void 0, H);
          break;
        case 11:
          t = F0(a, t, t.pendingProps, t.type.render, t.ref, H);
          break;
        case 5:
          ic(t);
        default:
          (pd(a, t), (t = U = po(t, St)), (t = rd(a, t, St)));
      }
      ((l.memoizedProps = l.pendingProps), t === null ? jn(l) : (U = t));
    }
    function Xa(l, t, a, u) {
      ((st = ba = null), ic(t), (Ra = null), (Ju = 0));
      var e = t.return;
      try {
        if (Mh(l, e, t, a, H)) {
          ((F = 1), sn(l, Zl(a, l.current)), (U = null));
          return;
        }
      } catch (n) {
        if (e !== null) throw ((U = e), n);
        ((F = 1), sn(l, Zl(a, l.current)), (U = null));
        return;
      }
      t.flags & 32768
        ? (B || u === 1
            ? (l = !0)
            : fu || (H & 536870912) !== 0
              ? (l = !1)
              : ((Ct = l = !0),
                (u === 2 || u === 9 || u === 3 || u === 6) &&
                  ((u = Cl.current),
                  u !== null && u.tag === 13 && (u.flags |= 16384))),
          Jd(t, l))
        : jn(t);
    }
    function jn(l) {
      var t = l;
      do {
        if ((t.flags & 32768) !== 0) {
          Jd(t, Ct);
          return;
        }
        l = t.return;
        var a = Dh(t.alternate, t, St);
        if (a !== null) {
          U = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          U = t;
          return;
        }
        U = t = l;
      } while (t !== null);
      F === 0 && (F = 5);
    }
    function Jd(l, t) {
      do {
        var a = Uh(l.alternate, l);
        if (a !== null) {
          ((a.flags &= 32767), (U = a));
          return;
        }
        if (
          ((a = l.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !t && ((l = l.sibling), l !== null))
        ) {
          U = l;
          return;
        }
        U = l = a;
      } while (l !== null);
      ((F = 6), (U = null));
    }
    function n1(l, t, a, u, e, n, i, f, c) {
      l.cancelPendingCommit = null;
      do Zn();
      while (el !== 0);
      if ((q & 6) !== 0) throw Error(r(327));
      if (t !== null) {
        if (t === l.current) throw Error(r(177));
        if (
          ((n = t.lanes | t.childLanes),
          (n |= Jf),
          gs(l, a, n, i, f, c),
          l === V && ((U = V = null), (H = 0)),
          (Pa = t),
          (Vt = l),
          (vt = a),
          (Sf = n),
          (zf = e),
          (Xd = u),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((l.callbackNode = null),
              (l.callbackPriority = 0),
              Zh(ln, function () {
                return (Fd(), null);
              }))
            : ((l.callbackNode = null), (l.callbackPriority = 0)),
          (u = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || u)
        ) {
          ((u = A.T), (A.T = null), (e = x.p), (x.p = 2), (i = q), (q |= 4));
          try {
            Nh(l, t, a);
          } finally {
            ((q = i), (x.p = e), (A.T = u));
          }
        }
        ((el = 1), wd(), kd(), Wd());
      }
    }
    function wd() {
      if (el === 1) {
        el = 0;
        var l = Vt,
          t = Pa,
          a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          ((a = A.T), (A.T = null));
          var u = x.p;
          x.p = 2;
          var e = q;
          q |= 4;
          try {
            Nd(t, l);
            var n = Of,
              i = mo(l.containerInfo),
              f = n.focusedElem,
              c = n.selectionRange;
            if (
              i !== f &&
              f &&
              f.ownerDocument &&
              oo(f.ownerDocument.documentElement, f)
            ) {
              if (c !== null && Kf(f)) {
                var m = c.start,
                  v = c.end;
                if ((v === void 0 && (v = m), "selectionStart" in f))
                  ((f.selectionStart = m),
                    (f.selectionEnd = Math.min(v, f.value.length)));
                else {
                  var b = f.ownerDocument || document,
                    h = (b && b.defaultView) || window;
                  if (h.getSelection) {
                    var y = h.getSelection(),
                      S = f.textContent.length,
                      E = Math.min(c.start, S),
                      Q = c.end === void 0 ? E : Math.min(c.end, S);
                    !y.extend && E > Q && ((i = Q), (Q = E), (E = i));
                    var d = _0(f, E),
                      o = _0(f, Q);
                    if (
                      d &&
                      o &&
                      (y.rangeCount !== 1 ||
                        y.anchorNode !== d.node ||
                        y.anchorOffset !== d.offset ||
                        y.focusNode !== o.node ||
                        y.focusOffset !== o.offset)
                    ) {
                      var s = b.createRange();
                      (s.setStart(d.node, d.offset),
                        y.removeAllRanges(),
                        E > Q
                          ? (y.addRange(s), y.extend(o.node, o.offset))
                          : (s.setEnd(o.node, o.offset), y.addRange(s)));
                    }
                  }
                }
              }
              for (b = [], y = f; (y = y.parentNode);)
                y.nodeType === 1 &&
                  b.push({ element: y, left: y.scrollLeft, top: y.scrollTop });
              for (
                typeof f.focus == "function" && f.focus(), f = 0;
                f < b.length;
                f++
              ) {
                var g = b[f];
                ((g.element.scrollLeft = g.left),
                  (g.element.scrollTop = g.top));
              }
            }
            ((Mn = !!Mf), (Of = Mf = null));
          } finally {
            ((q = e), (x.p = u), (A.T = a));
          }
        }
        ((l.current = t), (el = 2));
      }
    }
    function kd() {
      if (el === 2) {
        el = 0;
        var l = Vt,
          t = Pa,
          a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          ((a = A.T), (A.T = null));
          var u = x.p;
          x.p = 2;
          var e = q;
          q |= 4;
          try {
            Md(l, t.alternate, t);
          } finally {
            ((q = e), (x.p = u), (A.T = a));
          }
        }
        el = 3;
      }
    }
    function Wd() {
      if (el === 4 || el === 3) {
        ((el = 0), fs());
        var l = Vt,
          t = Pa,
          a = vt,
          u = Xd;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? (el = 5)
          : ((el = 0), (Pa = Vt = null), $d(l, l.pendingLanes));
        var e = l.pendingLanes;
        if (
          (e === 0 && (Zt = null),
          Xf(a),
          (t = t.stateNode),
          Nl && typeof Nl.onCommitFiberRoot == "function")
        )
          try {
            Nl.onCommitFiberRoot(
              te,
              t,
              void 0,
              (t.current.flags & 128) === 128,
            );
          } catch {}
        if (u !== null) {
          ((t = A.T), (e = x.p), (x.p = 2), (A.T = null));
          try {
            for (var n = l.onRecoverableError, i = 0; i < u.length; i++) {
              var f = u[i];
              n(f.value, { componentStack: f.stack });
            }
          } finally {
            ((A.T = t), (x.p = e));
          }
        }
        ((vt & 3) !== 0 && Zn(),
          tt(l),
          (e = l.pendingLanes),
          (a & 261930) !== 0 && (e & 42) !== 0
            ? l === Tf
              ? Xu++
              : ((Xu = 0), (Tf = l))
            : (Xu = 0),
          oe(0, !1));
      }
    }
    function $d(l, t) {
      (l.pooledCacheLanes &= t) === 0 &&
        ((t = l.pooledCache), t != null && ((l.pooledCache = null), ie(t)));
    }
    function Zn() {
      return (wd(), kd(), Wd(), Fd());
    }
    function Fd() {
      if (el !== 5) return !1;
      var l = Vt,
        t = Sf;
      Sf = 0;
      var a = Xf(vt),
        u = A.T,
        e = x.p;
      try {
        ((x.p = 32 > a ? 32 : a), (A.T = null), (a = zf), (zf = null));
        var n = Vt,
          i = vt;
        if (((el = 0), (Pa = Vt = null), (vt = 0), (q & 6) !== 0))
          throw Error(r(331));
        var f = q;
        if (
          ((q |= 4),
          qd(n.current),
          Bd(n, n.current, i, a),
          (q = f),
          oe(0, !1),
          Nl && typeof Nl.onPostCommitFiberRoot == "function")
        )
          try {
            Nl.onPostCommitFiberRoot(te, n);
          } catch {}
        return !0;
      } finally {
        ((x.p = e), (A.T = u), $d(l, t));
      }
    }
    function i1(l, t, a) {
      ((t = Zl(a, t)),
        (t = vf(l.stateNode, t, 2)),
        (l = jt(l, t, 2)),
        l !== null && (ue(l, 2), tt(l)));
    }
    function X(l, t, a) {
      if (l.tag === 3) i1(l, l, a);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            i1(t, l, a);
            break;
          } else if (t.tag === 1) {
            var u = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof u.componentDidCatch == "function" &&
                (Zt === null || !Zt.has(u)))
            ) {
              ((l = Zl(a, l)),
                (a = sd(2)),
                (u = jt(t, a, 2)),
                u !== null && (hd(a, u, t, l), ue(u, 2), tt(u)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Bi(l, t, a) {
      var u = l.pingCache;
      if (u === null) {
        u = l.pingCache = new Yh();
        var e = new Set();
        u.set(t, e);
      } else ((e = u.get(t)), e === void 0 && ((e = new Set()), u.set(t, e)));
      e.has(a) ||
        ((pc = !0), e.add(a), (l = Xh.bind(null, l, t, a)), t.then(l, l));
    }
    function Xh(l, t, a) {
      var u = l.pingCache;
      (u !== null && u.delete(t),
        (l.pingedLanes |= l.suspendedLanes & a),
        (l.warmLanes &= ~a),
        V === l &&
          (H & a) === a &&
          (F === 4 || (F === 3 && (H & 62914560) === H && 300 > Ul() - Xn)
            ? (q & 2) === 0 && lu(l, 0)
            : (Sc |= a),
          Ia === H && (Ia = 0)),
        tt(l));
    }
    function Id(l, t) {
      (t === 0 && (t = V1()), (l = ga(l, t)), l !== null && (ue(l, t), tt(l)));
    }
    function Qh(l) {
      var t = l.memoizedState,
        a = 0;
      (t !== null && (a = t.retryLane), Id(l, a));
    }
    function jh(l, t) {
      var a = 0;
      switch (l.tag) {
        case 31:
        case 13:
          var u = l.stateNode,
            e = l.memoizedState;
          e !== null && (a = e.retryLane);
          break;
        case 19:
          u = l.stateNode;
          break;
        case 22:
          u = l.stateNode._retryCache;
          break;
        default:
          throw Error(r(314));
      }
      (u !== null && u.delete(t), Id(l, a));
    }
    function Zh(l, t) {
      return xf(l, t);
    }
    var rn = null,
      Oa = null,
      Ef = !1,
      pn = !1,
      Yi = !1,
      xt = 0;
    function tt(l) {
      (l !== Oa &&
        l.next === null &&
        (Oa === null ? (rn = Oa = l) : (Oa = Oa.next = l)),
        (pn = !0),
        Ef || ((Ef = !0), Rh()));
    }
    function oe(l, t) {
      if (!Yi && pn) {
        Yi = !0;
        do
          for (var a = !1, u = rn; u !== null;) {
            if (!t)
              if (l !== 0) {
                var e = u.pendingLanes;
                if (e === 0) var n = 0;
                else {
                  var i = u.suspendedLanes,
                    f = u.pingedLanes;
                  ((n = (1 << (31 - Hl(42 | l) + 1)) - 1),
                    (n &= e & ~(i & ~f)),
                    (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
                }
                n !== 0 && ((a = !0), f1(u, n));
              } else
                ((n = H),
                  (n = _n(
                    u,
                    u === V ? n : 0,
                    u.cancelPendingCommit !== null || u.timeoutHandle !== -1,
                  )),
                  (n & 3) === 0 || ae(u, n) || ((a = !0), f1(u, n)));
            u = u.next;
          }
        while (a);
        Yi = !1;
      }
    }
    function Vh() {
      Pd();
    }
    function Pd() {
      pn = Ef = !1;
      var l = 0;
      xt !== 0 && Fh() && (l = xt);
      for (var t = Ul(), a = null, u = rn; u !== null;) {
        var e = u.next,
          n = lm(u, t);
        (n === 0
          ? ((u.next = null),
            a === null ? (rn = e) : (a.next = e),
            e === null && (Oa = a))
          : ((a = u), (l !== 0 || (n & 3) !== 0) && (pn = !0)),
          (u = e));
      }
      ((el !== 0 && el !== 5) || oe(l, !1), xt !== 0 && (xt = 0));
    }
    function lm(l, t) {
      for (
        var a = l.suspendedLanes,
          u = l.pingedLanes,
          e = l.expirationTimes,
          n = l.pendingLanes & -62914561;
        0 < n;
      ) {
        var i = 31 - Hl(n),
          f = 1 << i,
          c = e[i];
        (c === -1
          ? ((f & a) === 0 || (f & u) !== 0) && (e[i] = vs(f, t))
          : c <= t && (l.expiredLanes |= f),
          (n &= ~f));
      }
      if (
        ((t = V),
        (a = H),
        (a = _n(
          l,
          l === t ? a : 0,
          l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
        )),
        (u = l.callbackNode),
        a === 0 ||
          (l === t && (G === 2 || G === 9)) ||
          l.cancelPendingCommit !== null)
      )
        return (
          u !== null && u !== null && ci(u),
          (l.callbackNode = null),
          (l.callbackPriority = 0)
        );
      if ((a & 3) === 0 || ae(l, a)) {
        if (((t = a & -a), t === l.callbackPriority)) return t;
        switch ((u !== null && ci(u), Xf(a))) {
          case 2:
          case 8:
            a = j1;
            break;
          case 32:
            a = ln;
            break;
          case 268435456:
            a = Z1;
            break;
          default:
            a = ln;
        }
        return (
          (u = tm.bind(null, l)),
          (a = xf(a, u)),
          (l.callbackPriority = t),
          (l.callbackNode = a),
          t
        );
      }
      return (
        u !== null && u !== null && ci(u),
        (l.callbackPriority = 2),
        (l.callbackNode = null),
        2
      );
    }
    function tm(l, t) {
      if (el !== 0 && el !== 5)
        return ((l.callbackNode = null), (l.callbackPriority = 0), null);
      var a = l.callbackNode;
      if (Zn() && l.callbackNode !== a) return null;
      var u = H;
      return (
        (u = _n(
          l,
          l === V ? u : 0,
          l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
        )),
        u === 0
          ? null
          : (jd(l, u, t),
            lm(l, Ul()),
            l.callbackNode != null && l.callbackNode === a
              ? tm.bind(null, l)
              : null)
      );
    }
    function f1(l, t) {
      if (Zn()) return null;
      jd(l, t, !0);
    }
    function Rh() {
      Ph(function () {
        (q & 6) !== 0 ? xf(Q1, Vh) : Pd();
      });
    }
    function Tc() {
      if (xt === 0) {
        var l = Wa;
        (l === 0 && ((l = pe), (pe <<= 1), (pe & 261888) === 0 && (pe = 256)),
          (xt = l));
      }
      return xt;
    }
    function c1(l) {
      return l == null || typeof l == "symbol" || typeof l == "boolean"
        ? null
        : typeof l == "function"
          ? l
          : Ge("" + l);
    }
    function o1(l, t) {
      var a = t.ownerDocument.createElement("input");
      return (
        (a.name = t.name),
        (a.value = t.value),
        l.id && a.setAttribute("form", l.id),
        t.parentNode.insertBefore(a, t),
        (l = new FormData(l)),
        a.parentNode.removeChild(a),
        l
      );
    }
    function Lh(l, t, a, u, e) {
      if (t === "submit" && a && a.stateNode === e) {
        var n = c1((e[El] || null).action),
          i = u.submitter;
        i &&
          ((t = (t = i[El] || null)
            ? c1(t.formAction)
            : i.getAttribute("formAction")),
          t !== null && ((n = t), (i = null)));
        var f = new Dn("action", "action", null, u, e);
        l.push({
          event: f,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (u.defaultPrevented) {
                  if (xt !== 0) {
                    var c = i ? o1(e, i) : new FormData(e);
                    hf(
                      a,
                      { pending: !0, data: c, method: e.method, action: n },
                      null,
                      c,
                    );
                  }
                } else
                  typeof n == "function" &&
                    (f.preventDefault(),
                    (c = i ? o1(e, i) : new FormData(e)),
                    hf(
                      a,
                      { pending: !0, data: c, method: e.method, action: n },
                      n,
                      c,
                    ));
              },
              currentTarget: e,
            },
          ],
        });
      }
    }
    for (He = 0; He < lf.length; He++)
      ((Be = lf[He]),
        (d1 = Be.toLowerCase()),
        (m1 = Be[0].toUpperCase() + Be.slice(1)),
        kl(d1, "on" + m1));
    var Be, d1, m1, He;
    kl(ho, "onAnimationEnd");
    kl(yo, "onAnimationIteration");
    kl(vo, "onAnimationStart");
    kl("dblclick", "onDoubleClick");
    kl("focusin", "onFocus");
    kl("focusout", "onBlur");
    kl(ch, "onTransitionRun");
    kl(oh, "onTransitionStart");
    kl(dh, "onTransitionCancel");
    kl(go, "onTransitionEnd");
    wa("onMouseEnter", ["mouseout", "mouseover"]);
    wa("onMouseLeave", ["mouseout", "mouseover"]);
    wa("onPointerEnter", ["pointerout", "pointerover"]);
    wa("onPointerLeave", ["pointerout", "pointerover"]);
    ha(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    ha(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    ha("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    ha(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    ha(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    ha(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Wu =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Kh = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Wu),
      );
    function am(l, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < l.length; a++) {
        var u = l[a],
          e = u.event;
        u = u.listeners;
        l: {
          var n = void 0;
          if (t)
            for (var i = u.length - 1; 0 <= i; i--) {
              var f = u[i],
                c = f.instance,
                m = f.currentTarget;
              if (((f = f.listener), c !== n && e.isPropagationStopped()))
                break l;
              ((n = f), (e.currentTarget = m));
              try {
                n(e);
              } catch (v) {
                an(v);
              }
              ((e.currentTarget = null), (n = c));
            }
          else
            for (i = 0; i < u.length; i++) {
              if (
                ((f = u[i]),
                (c = f.instance),
                (m = f.currentTarget),
                (f = f.listener),
                c !== n && e.isPropagationStopped())
              )
                break l;
              ((n = f), (e.currentTarget = m));
              try {
                n(e);
              } catch (v) {
                an(v);
              }
              ((e.currentTarget = null), (n = c));
            }
        }
      }
    }
    function D(l, t) {
      var a = t[Ji];
      a === void 0 && (a = t[Ji] = new Set());
      var u = l + "__bubble";
      a.has(u) || (um(t, l, 2, !1), a.add(u));
    }
    function Ci(l, t, a) {
      var u = 0;
      (t && (u |= 4), um(a, l, u, t));
    }
    var Ye = "_reactListening" + Math.random().toString(36).slice(2);
    function Ec(l) {
      if (!l[Ye]) {
        ((l[Ye] = !0),
          w1.forEach(function (a) {
            a !== "selectionchange" &&
              (Kh.has(a) || Ci(a, !1, l), Ci(a, !0, l));
          }));
        var t = l.nodeType === 9 ? l : l.ownerDocument;
        t === null || t[Ye] || ((t[Ye] = !0), Ci("selectionchange", !1, t));
      }
    }
    function um(l, t, a, u) {
      switch (gm(t)) {
        case 2:
          var e = py;
          break;
        case 8:
          e = Sy;
          break;
        default:
          e = _c;
      }
      ((a = e.bind(null, t, a, l)),
        (e = void 0),
        !Fi ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (e = !0),
        u
          ? e !== void 0
            ? l.addEventListener(t, a, { capture: !0, passive: e })
            : l.addEventListener(t, a, !0)
          : e !== void 0
            ? l.addEventListener(t, a, { passive: e })
            : l.addEventListener(t, a, !1));
    }
    function qi(l, t, a, u, e) {
      var n = u;
      if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
        l: for (;;) {
          if (u === null) return;
          var i = u.tag;
          if (i === 3 || i === 4) {
            var f = u.stateNode.containerInfo;
            if (f === e) break;
            if (i === 4)
              for (i = u.return; i !== null;) {
                var c = i.tag;
                if ((c === 3 || c === 4) && i.stateNode.containerInfo === e)
                  return;
                i = i.return;
              }
            for (; f !== null;) {
              if (((i = Ua(f)), i === null)) return;
              if (((c = i.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
                u = n = i;
                continue l;
              }
              f = f.parentNode;
            }
          }
          u = u.return;
        }
      to(function () {
        var m = n,
          v = Zf(a),
          b = [];
        l: {
          var h = bo.get(l);
          if (h !== void 0) {
            var y = Dn,
              S = l;
            switch (l) {
              case "keypress":
                if (Qe(a) === 0) break l;
              case "keydown":
              case "keyup":
                y = js;
                break;
              case "focusin":
                ((S = "focus"), (y = hi));
                break;
              case "focusout":
                ((S = "blur"), (y = hi));
                break;
              case "beforeblur":
              case "afterblur":
                y = hi;
                break;
              case "click":
                if (a.button === 2) break l;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                y = r0;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                y = Ds;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                y = Rs;
                break;
              case ho:
              case yo:
              case vo:
                y = Hs;
                break;
              case go:
                y = Ks;
                break;
              case "scroll":
              case "scrollend":
                y = Os;
                break;
              case "wheel":
                y = ws;
                break;
              case "copy":
              case "cut":
              case "paste":
                y = Ys;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                y = S0;
                break;
              case "toggle":
              case "beforetoggle":
                y = Ws;
            }
            var E = (t & 4) !== 0,
              Q = !E && (l === "scroll" || l === "scrollend"),
              d = E ? (h !== null ? h + "Capture" : null) : h;
            E = [];
            for (var o = m, s; o !== null;) {
              var g = o;
              if (
                ((s = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  s === null ||
                  d === null ||
                  ((g = Zu(o, d)), g != null && E.push($u(o, g, s))),
                Q)
              )
                break;
              o = o.return;
            }
            0 < E.length &&
              ((h = new y(h, S, null, a, v)),
              b.push({ event: h, listeners: E }));
          }
        }
        if ((t & 7) === 0) {
          l: {
            if (
              ((h = l === "mouseover" || l === "pointerover"),
              (y = l === "mouseout" || l === "pointerout"),
              h &&
                a !== $i &&
                (S = a.relatedTarget || a.fromElement) &&
                (Ua(S) || S[uu]))
            )
              break l;
            if (
              (y || h) &&
              ((h =
                v.window === v
                  ? v
                  : (h = v.ownerDocument)
                    ? h.defaultView || h.parentWindow
                    : window),
              y
                ? ((S = a.relatedTarget || a.toElement),
                  (y = m),
                  (S = S ? Ua(S) : null),
                  S !== null &&
                    ((Q = le(S)),
                    (E = S.tag),
                    S !== Q || (E !== 5 && E !== 27 && E !== 6)) &&
                    (S = null))
                : ((y = null), (S = m)),
              y !== S)
            ) {
              if (
                ((E = r0),
                (g = "onMouseLeave"),
                (d = "onMouseEnter"),
                (o = "mouse"),
                (l === "pointerout" || l === "pointerover") &&
                  ((E = S0),
                  (g = "onPointerLeave"),
                  (d = "onPointerEnter"),
                  (o = "pointer")),
                (Q = y == null ? h : Au(y)),
                (s = S == null ? h : Au(S)),
                (h = new E(g, o + "leave", y, a, v)),
                (h.target = Q),
                (h.relatedTarget = s),
                (g = null),
                Ua(v) === m &&
                  ((E = new E(d, o + "enter", S, a, v)),
                  (E.target = s),
                  (E.relatedTarget = Q),
                  (g = E)),
                (Q = g),
                y && S)
              )
                t: {
                  for (E = Jh, d = y, o = S, s = 0, g = d; g; g = E(g)) s++;
                  g = 0;
                  for (var T = o; T; T = E(T)) g++;
                  for (; 0 < s - g;) ((d = E(d)), s--);
                  for (; 0 < g - s;) ((o = E(o)), g--);
                  for (; s--;) {
                    if (d === o || (o !== null && d === o.alternate)) {
                      E = d;
                      break t;
                    }
                    ((d = E(d)), (o = E(o)));
                  }
                  E = null;
                }
              else E = null;
              (y !== null && s1(b, h, y, E, !1),
                S !== null && Q !== null && s1(b, Q, S, E, !0));
            }
          }
          l: {
            if (
              ((h = m ? Au(m) : window),
              (y = h.nodeName && h.nodeName.toLowerCase()),
              y === "select" || (y === "input" && h.type === "file"))
            )
              var Y = A0;
            else if (E0(h))
              if (fo) Y = nh;
              else {
                Y = uh;
                var z = ah;
              }
            else
              ((y = h.nodeName),
                !y ||
                y.toLowerCase() !== "input" ||
                (h.type !== "checkbox" && h.type !== "radio")
                  ? m && jf(m.elementType) && (Y = A0)
                  : (Y = eh));
            if (Y && (Y = Y(l, m))) {
              io(b, Y, a, v);
              break l;
            }
            (z && z(l, h, m),
              l === "focusout" &&
                m &&
                h.type === "number" &&
                m.memoizedProps.value != null &&
                Wi(h, "number", h.value));
          }
          switch (((z = m ? Au(m) : window), l)) {
            case "focusin":
              (E0(z) || z.contentEditable === "true") &&
                ((Ba = z), (Ii = m), (Uu = null));
              break;
            case "focusout":
              Uu = Ii = Ba = null;
              break;
            case "mousedown":
              Pi = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Pi = !1), D0(b, a, v));
              break;
            case "selectionchange":
              if (fh) break;
            case "keydown":
            case "keyup":
              D0(b, a, v);
          }
          var _;
          if (Lf)
            l: {
              switch (l) {
                case "compositionstart":
                  var N = "onCompositionStart";
                  break l;
                case "compositionend":
                  N = "onCompositionEnd";
                  break l;
                case "compositionupdate":
                  N = "onCompositionUpdate";
                  break l;
              }
              N = void 0;
            }
          else
            Ha
              ? eo(l, a) && (N = "onCompositionEnd")
              : l === "keydown" &&
                a.keyCode === 229 &&
                (N = "onCompositionStart");
          (N &&
            (uo &&
              a.locale !== "ko" &&
              (Ha || N !== "onCompositionStart"
                ? N === "onCompositionEnd" && Ha && (_ = ao())
                : ((Yt = v),
                  (Vf = "value" in Yt ? Yt.value : Yt.textContent),
                  (Ha = !0))),
            (z = Sn(m, N)),
            0 < z.length &&
              ((N = new p0(N, l, null, a, v)),
              b.push({ event: N, listeners: z }),
              _ ? (N.data = _) : ((_ = no(a)), _ !== null && (N.data = _)))),
            (_ = Fs ? Is(l, a) : Ps(l, a)) &&
              ((N = Sn(m, "onBeforeInput")),
              0 < N.length &&
                ((z = new p0("onBeforeInput", "beforeinput", null, a, v)),
                b.push({ event: z, listeners: N }),
                (z.data = _))),
            Lh(b, l, m, a, v));
        }
        am(b, t);
      });
    }
    function $u(l, t, a) {
      return { instance: l, listener: t, currentTarget: a };
    }
    function Sn(l, t) {
      for (var a = t + "Capture", u = []; l !== null;) {
        var e = l,
          n = e.stateNode;
        if (
          ((e = e.tag),
          (e !== 5 && e !== 26 && e !== 27) ||
            n === null ||
            ((e = Zu(l, a)),
            e != null && u.unshift($u(l, e, n)),
            (e = Zu(l, t)),
            e != null && u.push($u(l, e, n))),
          l.tag === 3)
        )
          return u;
        l = l.return;
      }
      return [];
    }
    function Jh(l) {
      if (l === null) return null;
      do l = l.return;
      while (l && l.tag !== 5 && l.tag !== 27);
      return l || null;
    }
    function s1(l, t, a, u, e) {
      for (var n = t._reactName, i = []; a !== null && a !== u;) {
        var f = a,
          c = f.alternate,
          m = f.stateNode;
        if (((f = f.tag), c !== null && c === u)) break;
        ((f !== 5 && f !== 26 && f !== 27) ||
          m === null ||
          ((c = m),
          e
            ? ((m = Zu(a, n)), m != null && i.unshift($u(a, m, c)))
            : e || ((m = Zu(a, n)), m != null && i.push($u(a, m, c)))),
          (a = a.return));
      }
      i.length !== 0 && l.push({ event: t, listeners: i });
    }
    var wh = /\r\n?/g,
      kh = /\u0000|\uFFFD/g;
    function h1(l) {
      return (typeof l == "string" ? l : "" + l)
        .replace(
          wh,
          `
`,
        )
        .replace(kh, "");
    }
    function em(l, t) {
      return ((t = h1(t)), h1(l) === t);
    }
    function j(l, t, a, u, e, n) {
      switch (a) {
        case "children":
          typeof u == "string"
            ? t === "body" || (t === "textarea" && u === "") || ka(l, u)
            : (typeof u == "number" || typeof u == "bigint") &&
              t !== "body" &&
              ka(l, "" + u);
          break;
        case "className":
          Te(l, "class", u);
          break;
        case "tabIndex":
          Te(l, "tabindex", u);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Te(l, a, u);
          break;
        case "style":
          lo(l, u, n);
          break;
        case "data":
          if (t !== "object") {
            Te(l, "data", u);
            break;
          }
        case "src":
        case "href":
          if (u === "" && (t !== "a" || a !== "href")) {
            l.removeAttribute(a);
            break;
          }
          if (
            u == null ||
            typeof u == "function" ||
            typeof u == "symbol" ||
            typeof u == "boolean"
          ) {
            l.removeAttribute(a);
            break;
          }
          ((u = Ge("" + u)), l.setAttribute(a, u));
          break;
        case "action":
        case "formAction":
          if (typeof u == "function") {
            l.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof n == "function" &&
              (a === "formAction"
                ? (t !== "input" && j(l, t, "name", e.name, e, null),
                  j(l, t, "formEncType", e.formEncType, e, null),
                  j(l, t, "formMethod", e.formMethod, e, null),
                  j(l, t, "formTarget", e.formTarget, e, null))
                : (j(l, t, "encType", e.encType, e, null),
                  j(l, t, "method", e.method, e, null),
                  j(l, t, "target", e.target, e, null)));
          if (u == null || typeof u == "symbol" || typeof u == "boolean") {
            l.removeAttribute(a);
            break;
          }
          ((u = Ge("" + u)), l.setAttribute(a, u));
          break;
        case "onClick":
          u != null && (l.onclick = mt);
          break;
        case "onScroll":
          u != null && D("scroll", l);
          break;
        case "onScrollEnd":
          u != null && D("scrollend", l);
          break;
        case "dangerouslySetInnerHTML":
          if (u != null) {
            if (typeof u != "object" || !("__html" in u)) throw Error(r(61));
            if (((a = u.__html), a != null)) {
              if (e.children != null) throw Error(r(60));
              l.innerHTML = a;
            }
          }
          break;
        case "multiple":
          l.multiple = u && typeof u != "function" && typeof u != "symbol";
          break;
        case "muted":
          l.muted = u && typeof u != "function" && typeof u != "symbol";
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
            u == null ||
            typeof u == "function" ||
            typeof u == "boolean" ||
            typeof u == "symbol"
          ) {
            l.removeAttribute("xlink:href");
            break;
          }
          ((a = Ge("" + u)),
            l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          u != null && typeof u != "function" && typeof u != "symbol"
            ? l.setAttribute(a, "" + u)
            : l.removeAttribute(a);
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
          u && typeof u != "function" && typeof u != "symbol"
            ? l.setAttribute(a, "")
            : l.removeAttribute(a);
          break;
        case "capture":
        case "download":
          u === !0
            ? l.setAttribute(a, "")
            : u !== !1 &&
                u != null &&
                typeof u != "function" &&
                typeof u != "symbol"
              ? l.setAttribute(a, u)
              : l.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          !isNaN(u) &&
          1 <= u
            ? l.setAttribute(a, u)
            : l.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          u == null ||
          typeof u == "function" ||
          typeof u == "symbol" ||
          isNaN(u)
            ? l.removeAttribute(a)
            : l.setAttribute(a, u);
          break;
        case "popover":
          (D("beforetoggle", l), D("toggle", l), xe(l, "popover", u));
          break;
        case "xlinkActuate":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:actuate", u);
          break;
        case "xlinkArcrole":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", u);
          break;
        case "xlinkRole":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:role", u);
          break;
        case "xlinkShow":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:show", u);
          break;
        case "xlinkTitle":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:title", u);
          break;
        case "xlinkType":
          ut(l, "http://www.w3.org/1999/xlink", "xlink:type", u);
          break;
        case "xmlBase":
          ut(l, "http://www.w3.org/XML/1998/namespace", "xml:base", u);
          break;
        case "xmlLang":
          ut(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", u);
          break;
        case "xmlSpace":
          ut(l, "http://www.w3.org/XML/1998/namespace", "xml:space", u);
          break;
        case "is":
          xe(l, "is", u);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")) &&
            ((a = As.get(a) || a), xe(l, a, u));
      }
    }
    function Af(l, t, a, u, e, n) {
      switch (a) {
        case "style":
          lo(l, u, n);
          break;
        case "dangerouslySetInnerHTML":
          if (u != null) {
            if (typeof u != "object" || !("__html" in u)) throw Error(r(61));
            if (((a = u.__html), a != null)) {
              if (e.children != null) throw Error(r(60));
              l.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof u == "string"
            ? ka(l, u)
            : (typeof u == "number" || typeof u == "bigint") && ka(l, "" + u);
          break;
        case "onScroll":
          u != null && D("scroll", l);
          break;
        case "onScrollEnd":
          u != null && D("scrollend", l);
          break;
        case "onClick":
          u != null && (l.onclick = mt);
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
          if (!k1.hasOwnProperty(a))
            l: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((e = a.endsWith("Capture")),
                (t = a.slice(2, e ? a.length - 7 : void 0)),
                (n = l[El] || null),
                (n = n != null ? n[a] : null),
                typeof n == "function" && l.removeEventListener(t, n, e),
                typeof u == "function")
              ) {
                (typeof n != "function" &&
                  n !== null &&
                  (a in l
                    ? (l[a] = null)
                    : l.hasAttribute(a) && l.removeAttribute(a)),
                  l.addEventListener(t, u, e));
                break l;
              }
              a in l
                ? (l[a] = u)
                : u === !0
                  ? l.setAttribute(a, "")
                  : xe(l, a, u);
            }
      }
    }
    function hl(l, t, a) {
      switch (t) {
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
          (D("error", l), D("load", l));
          var u = !1,
            e = !1,
            n;
          for (n in a)
            if (a.hasOwnProperty(n)) {
              var i = a[n];
              if (i != null)
                switch (n) {
                  case "src":
                    u = !0;
                    break;
                  case "srcSet":
                    e = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(r(137, t));
                  default:
                    j(l, t, n, i, a, null);
                }
            }
          (e && j(l, t, "srcSet", a.srcSet, a, null),
            u && j(l, t, "src", a.src, a, null));
          return;
        case "input":
          D("invalid", l);
          var f = (n = i = e = null),
            c = null,
            m = null;
          for (u in a)
            if (a.hasOwnProperty(u)) {
              var v = a[u];
              if (v != null)
                switch (u) {
                  case "name":
                    e = v;
                    break;
                  case "type":
                    i = v;
                    break;
                  case "checked":
                    c = v;
                    break;
                  case "defaultChecked":
                    m = v;
                    break;
                  case "value":
                    n = v;
                    break;
                  case "defaultValue":
                    f = v;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (v != null) throw Error(r(137, t));
                    break;
                  default:
                    j(l, t, u, v, a, null);
                }
            }
          F1(l, n, f, c, m, i, e, !1);
          return;
        case "select":
          (D("invalid", l), (u = i = n = null));
          for (e in a)
            if (a.hasOwnProperty(e) && ((f = a[e]), f != null))
              switch (e) {
                case "value":
                  n = f;
                  break;
                case "defaultValue":
                  i = f;
                  break;
                case "multiple":
                  u = f;
                default:
                  j(l, t, e, f, a, null);
              }
          ((t = n),
            (a = i),
            (l.multiple = !!u),
            t != null ? ja(l, !!u, t, !1) : a != null && ja(l, !!u, a, !0));
          return;
        case "textarea":
          (D("invalid", l), (n = e = u = null));
          for (i in a)
            if (a.hasOwnProperty(i) && ((f = a[i]), f != null))
              switch (i) {
                case "value":
                  u = f;
                  break;
                case "defaultValue":
                  e = f;
                  break;
                case "children":
                  n = f;
                  break;
                case "dangerouslySetInnerHTML":
                  if (f != null) throw Error(r(91));
                  break;
                default:
                  j(l, t, i, f, a, null);
              }
          P1(l, u, e, n);
          return;
        case "option":
          for (c in a)
            if (a.hasOwnProperty(c) && ((u = a[c]), u != null))
              switch (c) {
                case "selected":
                  l.selected =
                    u && typeof u != "function" && typeof u != "symbol";
                  break;
                default:
                  j(l, t, c, u, a, null);
              }
          return;
        case "dialog":
          (D("beforetoggle", l), D("toggle", l), D("cancel", l), D("close", l));
          break;
        case "iframe":
        case "object":
          D("load", l);
          break;
        case "video":
        case "audio":
          for (u = 0; u < Wu.length; u++) D(Wu[u], l);
          break;
        case "image":
          (D("error", l), D("load", l));
          break;
        case "details":
          D("toggle", l);
          break;
        case "embed":
        case "source":
        case "link":
          (D("error", l), D("load", l));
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
          for (m in a)
            if (a.hasOwnProperty(m) && ((u = a[m]), u != null))
              switch (m) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  j(l, t, m, u, a, null);
              }
          return;
        default:
          if (jf(t)) {
            for (v in a)
              a.hasOwnProperty(v) &&
                ((u = a[v]), u !== void 0 && Af(l, t, v, u, a, void 0));
            return;
          }
      }
      for (f in a)
        a.hasOwnProperty(f) &&
          ((u = a[f]), u != null && j(l, t, f, u, a, null));
    }
    function Wh(l, t, a, u) {
      switch (t) {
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
          var e = null,
            n = null,
            i = null,
            f = null,
            c = null,
            m = null,
            v = null;
          for (y in a) {
            var b = a[y];
            if (a.hasOwnProperty(y) && b != null)
              switch (y) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  c = b;
                default:
                  u.hasOwnProperty(y) || j(l, t, y, null, u, b);
              }
          }
          for (var h in u) {
            var y = u[h];
            if (((b = a[h]), u.hasOwnProperty(h) && (y != null || b != null)))
              switch (h) {
                case "type":
                  n = y;
                  break;
                case "name":
                  e = y;
                  break;
                case "checked":
                  m = y;
                  break;
                case "defaultChecked":
                  v = y;
                  break;
                case "value":
                  i = y;
                  break;
                case "defaultValue":
                  f = y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (y != null) throw Error(r(137, t));
                  break;
                default:
                  y !== b && j(l, t, h, y, u, b);
              }
          }
          ki(l, i, f, c, m, v, n, e);
          return;
        case "select":
          y = i = f = h = null;
          for (n in a)
            if (((c = a[n]), a.hasOwnProperty(n) && c != null))
              switch (n) {
                case "value":
                  break;
                case "multiple":
                  y = c;
                default:
                  u.hasOwnProperty(n) || j(l, t, n, null, u, c);
              }
          for (e in u)
            if (
              ((n = u[e]),
              (c = a[e]),
              u.hasOwnProperty(e) && (n != null || c != null))
            )
              switch (e) {
                case "value":
                  h = n;
                  break;
                case "defaultValue":
                  f = n;
                  break;
                case "multiple":
                  i = n;
                default:
                  n !== c && j(l, t, e, n, u, c);
              }
          ((t = f),
            (a = i),
            (u = y),
            h != null
              ? ja(l, !!a, h, !1)
              : !!u != !!a &&
                (t != null ? ja(l, !!a, t, !0) : ja(l, !!a, a ? [] : "", !1)));
          return;
        case "textarea":
          y = h = null;
          for (f in a)
            if (
              ((e = a[f]),
              a.hasOwnProperty(f) && e != null && !u.hasOwnProperty(f))
            )
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  j(l, t, f, null, u, e);
              }
          for (i in u)
            if (
              ((e = u[i]),
              (n = a[i]),
              u.hasOwnProperty(i) && (e != null || n != null))
            )
              switch (i) {
                case "value":
                  h = e;
                  break;
                case "defaultValue":
                  y = e;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (e != null) throw Error(r(91));
                  break;
                default:
                  e !== n && j(l, t, i, e, u, n);
              }
          I1(l, h, y);
          return;
        case "option":
          for (var S in a)
            if (
              ((h = a[S]),
              a.hasOwnProperty(S) && h != null && !u.hasOwnProperty(S))
            )
              switch (S) {
                case "selected":
                  l.selected = !1;
                  break;
                default:
                  j(l, t, S, null, u, h);
              }
          for (c in u)
            if (
              ((h = u[c]),
              (y = a[c]),
              u.hasOwnProperty(c) && h !== y && (h != null || y != null))
            )
              switch (c) {
                case "selected":
                  l.selected =
                    h && typeof h != "function" && typeof h != "symbol";
                  break;
                default:
                  j(l, t, c, h, u, y);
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
          for (var E in a)
            ((h = a[E]),
              a.hasOwnProperty(E) &&
                h != null &&
                !u.hasOwnProperty(E) &&
                j(l, t, E, null, u, h));
          for (m in u)
            if (
              ((h = u[m]),
              (y = a[m]),
              u.hasOwnProperty(m) && h !== y && (h != null || y != null))
            )
              switch (m) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(r(137, t));
                  break;
                default:
                  j(l, t, m, h, u, y);
              }
          return;
        default:
          if (jf(t)) {
            for (var Q in a)
              ((h = a[Q]),
                a.hasOwnProperty(Q) &&
                  h !== void 0 &&
                  !u.hasOwnProperty(Q) &&
                  Af(l, t, Q, void 0, u, h));
            for (v in u)
              ((h = u[v]),
                (y = a[v]),
                !u.hasOwnProperty(v) ||
                  h === y ||
                  (h === void 0 && y === void 0) ||
                  Af(l, t, v, h, u, y));
            return;
          }
      }
      for (var d in a)
        ((h = a[d]),
          a.hasOwnProperty(d) &&
            h != null &&
            !u.hasOwnProperty(d) &&
            j(l, t, d, null, u, h));
      for (b in u)
        ((h = u[b]),
          (y = a[b]),
          !u.hasOwnProperty(b) ||
            h === y ||
            (h == null && y == null) ||
            j(l, t, b, h, u, y));
    }
    function y1(l) {
      switch (l) {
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
    function $h() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var l = 0, t = 0, a = performance.getEntriesByType("resource"), u = 0;
          u < a.length;
          u++
        ) {
          var e = a[u],
            n = e.transferSize,
            i = e.initiatorType,
            f = e.duration;
          if (n && f && y1(i)) {
            for (i = 0, f = e.responseEnd, u += 1; u < a.length; u++) {
              var c = a[u],
                m = c.startTime;
              if (m > f) break;
              var v = c.transferSize,
                b = c.initiatorType;
              v &&
                y1(b) &&
                ((c = c.responseEnd),
                (i += v * (c < f ? 1 : (f - m) / (c - m))));
            }
            if ((--u, (t += (8 * (n + i)) / (e.duration / 1e3)), l++, 10 < l))
              break;
          }
        }
        if (0 < l) return t / l / 1e6;
      }
      return navigator.connection &&
        ((l = navigator.connection.downlink), typeof l == "number")
        ? l
        : 5;
    }
    var Mf = null,
      Of = null;
    function zn(l) {
      return l.nodeType === 9 ? l : l.ownerDocument;
    }
    function v1(l) {
      switch (l) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function nm(l, t) {
      if (l === 0)
        switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return l === 1 && t === "foreignObject" ? 0 : l;
    }
    function _f(l, t) {
      return (
        l === "textarea" ||
        l === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var xi = null;
    function Fh() {
      var l = window.event;
      return l && l.type === "popstate"
        ? l === xi
          ? !1
          : ((xi = l), !0)
        : ((xi = null), !1);
    }
    var im = typeof setTimeout == "function" ? setTimeout : void 0,
      Ih = typeof clearTimeout == "function" ? clearTimeout : void 0,
      g1 = typeof Promise == "function" ? Promise : void 0,
      Ph =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof g1 < "u"
            ? function (l) {
                return g1.resolve(null).then(l).catch(ly);
              }
            : im;
    function ly(l) {
      setTimeout(function () {
        throw l;
      });
    }
    function Ft(l) {
      return l === "head";
    }
    function b1(l, t) {
      var a = t,
        u = 0;
      do {
        var e = a.nextSibling;
        if ((l.removeChild(a), e && e.nodeType === 8))
          if (((a = e.data), a === "/$" || a === "/&")) {
            if (u === 0) {
              (l.removeChild(e), au(t));
              return;
            }
            u--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            u++;
          else if (a === "html") Qu(l.ownerDocument.documentElement);
          else if (a === "head") {
            ((a = l.ownerDocument.head), Qu(a));
            for (var n = a.firstChild; n;) {
              var i = n.nextSibling,
                f = n.nodeName;
              (n[ee] ||
                f === "SCRIPT" ||
                f === "STYLE" ||
                (f === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(n),
                (n = i));
            }
          } else a === "body" && Qu(l.ownerDocument.body);
        a = e;
      } while (a);
      au(t);
    }
    function r1(l, t) {
      var a = l;
      l = 0;
      do {
        var u = a.nextSibling;
        if (
          (a.nodeType === 1
            ? t
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (t
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          u && u.nodeType === 8)
        )
          if (((a = u.data), a === "/$")) {
            if (l === 0) break;
            l--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || l++;
        a = u;
      } while (a);
    }
    function Df(l) {
      var t = l.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var a = t;
        switch (((t = t.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Df(a), Qf(a));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        l.removeChild(a);
      }
    }
    function ty(l, t, a, u) {
      for (; l.nodeType === 1;) {
        var e = a;
        if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden")) break;
        } else if (u) {
          if (!l[ee])
            switch (t) {
              case "meta":
                if (!l.hasAttribute("itemprop")) break;
                return l;
              case "link":
                if (
                  ((n = l.getAttribute("rel")),
                  n === "stylesheet" && l.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  n !== e.rel ||
                  l.getAttribute("href") !==
                    (e.href == null || e.href === "" ? null : e.href) ||
                  l.getAttribute("crossorigin") !==
                    (e.crossOrigin == null ? null : e.crossOrigin) ||
                  l.getAttribute("title") !== (e.title == null ? null : e.title)
                )
                  break;
                return l;
              case "style":
                if (l.hasAttribute("data-precedence")) break;
                return l;
              case "script":
                if (
                  ((n = l.getAttribute("src")),
                  (n !== (e.src == null ? null : e.src) ||
                    l.getAttribute("type") !==
                      (e.type == null ? null : e.type) ||
                    l.getAttribute("crossorigin") !==
                      (e.crossOrigin == null ? null : e.crossOrigin)) &&
                    n &&
                    l.hasAttribute("async") &&
                    !l.hasAttribute("itemprop"))
                )
                  break;
                return l;
              default:
                return l;
            }
        } else if (t === "input" && l.type === "hidden") {
          var n = e.name == null ? null : "" + e.name;
          if (e.type === "hidden" && l.getAttribute("name") === n) return l;
        } else return l;
        if (((l = Ll(l.nextSibling)), l === null)) break;
      }
      return null;
    }
    function ay(l, t, a) {
      if (t === "") return null;
      for (; l.nodeType !== 3;)
        if (
          ((l.nodeType !== 1 ||
            l.nodeName !== "INPUT" ||
            l.type !== "hidden") &&
            !a) ||
          ((l = Ll(l.nextSibling)), l === null)
        )
          return null;
      return l;
    }
    function fm(l, t) {
      for (; l.nodeType !== 8;)
        if (
          ((l.nodeType !== 1 ||
            l.nodeName !== "INPUT" ||
            l.type !== "hidden") &&
            !t) ||
          ((l = Ll(l.nextSibling)), l === null)
        )
          return null;
      return l;
    }
    function Uf(l) {
      return l.data === "$?" || l.data === "$~";
    }
    function Nf(l) {
      return (
        l.data === "$!" ||
        (l.data === "$?" && l.ownerDocument.readyState !== "loading")
      );
    }
    function uy(l, t) {
      var a = l.ownerDocument;
      if (l.data === "$~") l._reactRetry = t;
      else if (l.data !== "$?" || a.readyState !== "loading") t();
      else {
        var u = function () {
          (t(), a.removeEventListener("DOMContentLoaded", u));
        };
        (a.addEventListener("DOMContentLoaded", u), (l._reactRetry = u));
      }
    }
    function Ll(l) {
      for (; l != null; l = l.nextSibling) {
        var t = l.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = l.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return l;
    }
    var Hf = null;
    function p1(l) {
      l = l.nextSibling;
      for (var t = 0; l;) {
        if (l.nodeType === 8) {
          var a = l.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return Ll(l.nextSibling);
            t--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              t++;
        }
        l = l.nextSibling;
      }
      return null;
    }
    function S1(l) {
      l = l.previousSibling;
      for (var t = 0; l;) {
        if (l.nodeType === 8) {
          var a = l.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (t === 0) return l;
            t--;
          } else (a !== "/$" && a !== "/&") || t++;
        }
        l = l.previousSibling;
      }
      return null;
    }
    function cm(l, t, a) {
      switch (((t = zn(a)), l)) {
        case "html":
          if (((l = t.documentElement), !l)) throw Error(r(452));
          return l;
        case "head":
          if (((l = t.head), !l)) throw Error(r(453));
          return l;
        case "body":
          if (((l = t.body), !l)) throw Error(r(454));
          return l;
        default:
          throw Error(r(451));
      }
    }
    function Qu(l) {
      for (var t = l.attributes; t.length;) l.removeAttributeNode(t[0]);
      Qf(l);
    }
    var Kl = new Map(),
      z1 = new Set();
    function Tn(l) {
      return typeof l.getRootNode == "function"
        ? l.getRootNode()
        : l.nodeType === 9
          ? l
          : l.ownerDocument;
    }
    var zt = x.d;
    x.d = { f: ey, r: ny, D: iy, C: fy, L: cy, m: oy, X: my, S: dy, M: sy };
    function ey() {
      var l = zt.f(),
        t = Qn();
      return l || t;
    }
    function ny(l) {
      var t = eu(l);
      t !== null && t.tag === 5 && t.type === "form" ? td(t) : zt.r(l);
    }
    var cu = typeof document > "u" ? null : document;
    function om(l, t, a) {
      var u = cu;
      if (u && typeof t == "string" && t) {
        var e = jl(t);
        ((e = 'link[rel="' + l + '"][href="' + e + '"]'),
          typeof a == "string" && (e += '[crossorigin="' + a + '"]'),
          z1.has(e) ||
            (z1.add(e),
            (l = { rel: l, crossOrigin: a, href: t }),
            u.querySelector(e) === null &&
              ((t = u.createElement("link")),
              hl(t, "link", l),
              fl(t),
              u.head.appendChild(t))));
      }
    }
    function iy(l) {
      (zt.D(l), om("dns-prefetch", l, null));
    }
    function fy(l, t) {
      (zt.C(l, t), om("preconnect", l, t));
    }
    function cy(l, t, a) {
      zt.L(l, t, a);
      var u = cu;
      if (u && l && t) {
        var e = 'link[rel="preload"][as="' + jl(t) + '"]';
        t === "image" && a && a.imageSrcSet
          ? ((e += '[imagesrcset="' + jl(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (e += '[imagesizes="' + jl(a.imageSizes) + '"]'))
          : (e += '[href="' + jl(l) + '"]');
        var n = e;
        switch (t) {
          case "style":
            n = tu(l);
            break;
          case "script":
            n = ou(l);
        }
        Kl.has(n) ||
          ((l = w(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : l,
              as: t,
            },
            a,
          )),
          Kl.set(n, l),
          u.querySelector(e) !== null ||
            (t === "style" && u.querySelector(de(n))) ||
            (t === "script" && u.querySelector(me(n))) ||
            ((t = u.createElement("link")),
            hl(t, "link", l),
            fl(t),
            u.head.appendChild(t)));
      }
    }
    function oy(l, t) {
      zt.m(l, t);
      var a = cu;
      if (a && l) {
        var u = t && typeof t.as == "string" ? t.as : "script",
          e =
            'link[rel="modulepreload"][as="' +
            jl(u) +
            '"][href="' +
            jl(l) +
            '"]',
          n = e;
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            n = ou(l);
        }
        if (
          !Kl.has(n) &&
          ((l = w({ rel: "modulepreload", href: l }, t)),
          Kl.set(n, l),
          a.querySelector(e) === null)
        ) {
          switch (u) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(me(n))) return;
          }
          ((u = a.createElement("link")),
            hl(u, "link", l),
            fl(u),
            a.head.appendChild(u));
        }
      }
    }
    function dy(l, t, a) {
      zt.S(l, t, a);
      var u = cu;
      if (u && l) {
        var e = Qa(u).hoistableStyles,
          n = tu(l);
        t = t || "default";
        var i = e.get(n);
        if (!i) {
          var f = { loading: 0, preload: null };
          if ((i = u.querySelector(de(n)))) f.loading = 5;
          else {
            ((l = w({ rel: "stylesheet", href: l, "data-precedence": t }, a)),
              (a = Kl.get(n)) && Ac(l, a));
            var c = (i = u.createElement("link"));
            (fl(c),
              hl(c, "link", l),
              (c._p = new Promise(function (m, v) {
                ((c.onload = m), (c.onerror = v));
              })),
              c.addEventListener("load", function () {
                f.loading |= 1;
              }),
              c.addEventListener("error", function () {
                f.loading |= 2;
              }),
              (f.loading |= 4),
              we(i, t, u));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: f }),
            e.set(n, i));
        }
      }
    }
    function my(l, t) {
      zt.X(l, t);
      var a = cu;
      if (a && l) {
        var u = Qa(a).hoistableScripts,
          e = ou(l),
          n = u.get(e);
        n ||
          ((n = a.querySelector(me(e))),
          n ||
            ((l = w({ src: l, async: !0 }, t)),
            (t = Kl.get(e)) && Mc(l, t),
            (n = a.createElement("script")),
            fl(n),
            hl(n, "link", l),
            a.head.appendChild(n)),
          (n = { type: "script", instance: n, count: 1, state: null }),
          u.set(e, n));
      }
    }
    function sy(l, t) {
      zt.M(l, t);
      var a = cu;
      if (a && l) {
        var u = Qa(a).hoistableScripts,
          e = ou(l),
          n = u.get(e);
        n ||
          ((n = a.querySelector(me(e))),
          n ||
            ((l = w({ src: l, async: !0, type: "module" }, t)),
            (t = Kl.get(e)) && Mc(l, t),
            (n = a.createElement("script")),
            fl(n),
            hl(n, "link", l),
            a.head.appendChild(n)),
          (n = { type: "script", instance: n, count: 1, state: null }),
          u.set(e, n));
      }
    }
    function T1(l, t, a, u) {
      var e = (e = Gt.current) ? Tn(e) : null;
      if (!e) throw Error(r(446));
      switch (l) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((t = tu(a.href)),
              (a = Qa(e).hoistableStyles),
              (u = a.get(t)),
              u ||
                ((u = { type: "style", instance: null, count: 0, state: null }),
                a.set(t, u)),
              u)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            l = tu(a.href);
            var n = Qa(e).hoistableStyles,
              i = n.get(l);
            if (
              (i ||
                ((e = e.ownerDocument || e),
                (i = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                n.set(l, i),
                (n = e.querySelector(de(l))) &&
                  !n._p &&
                  ((i.instance = n), (i.state.loading = 5)),
                Kl.has(l) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  Kl.set(l, a),
                  n || hy(e, l, a, i.state))),
              t && u === null)
            )
              throw Error(r(528, ""));
            return i;
          }
          if (t && u !== null) throw Error(r(529, ""));
          return null;
        case "script":
          return (
            (t = a.async),
            (a = a.src),
            typeof a == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((t = ou(a)),
                (a = Qa(e).hoistableScripts),
                (u = a.get(t)),
                u ||
                  ((u = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(t, u)),
                u)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(r(444, l));
      }
    }
    function tu(l) {
      return 'href="' + jl(l) + '"';
    }
    function de(l) {
      return 'link[rel="stylesheet"][' + l + "]";
    }
    function dm(l) {
      return w({}, l, { "data-precedence": l.precedence, precedence: null });
    }
    function hy(l, t, a, u) {
      l.querySelector('link[rel="preload"][as="style"][' + t + "]")
        ? (u.loading = 1)
        : ((t = l.createElement("link")),
          (u.preload = t),
          t.addEventListener("load", function () {
            return (u.loading |= 1);
          }),
          t.addEventListener("error", function () {
            return (u.loading |= 2);
          }),
          hl(t, "link", a),
          fl(t),
          l.head.appendChild(t));
    }
    function ou(l) {
      return '[src="' + jl(l) + '"]';
    }
    function me(l) {
      return "script[async]" + l;
    }
    function E1(l, t, a) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var u = l.querySelector('style[data-href~="' + jl(a.href) + '"]');
            if (u) return ((t.instance = u), fl(u), u);
            var e = w({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (u = (l.ownerDocument || l).createElement("style")),
              fl(u),
              hl(u, "style", e),
              we(u, a.precedence, l),
              (t.instance = u)
            );
          case "stylesheet":
            e = tu(a.href);
            var n = l.querySelector(de(e));
            if (n) return ((t.state.loading |= 4), (t.instance = n), fl(n), n);
            ((u = dm(a)),
              (e = Kl.get(e)) && Ac(u, e),
              (n = (l.ownerDocument || l).createElement("link")),
              fl(n));
            var i = n;
            return (
              (i._p = new Promise(function (f, c) {
                ((i.onload = f), (i.onerror = c));
              })),
              hl(n, "link", u),
              (t.state.loading |= 4),
              we(n, a.precedence, l),
              (t.instance = n)
            );
          case "script":
            return (
              (n = ou(a.src)),
              (e = l.querySelector(me(n)))
                ? ((t.instance = e), fl(e), e)
                : ((u = a),
                  (e = Kl.get(n)) && ((u = w({}, a)), Mc(u, e)),
                  (l = l.ownerDocument || l),
                  (e = l.createElement("script")),
                  fl(e),
                  hl(e, "link", u),
                  l.head.appendChild(e),
                  (t.instance = e))
            );
          case "void":
            return null;
          default:
            throw Error(r(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((u = t.instance), (t.state.loading |= 4), we(u, a.precedence, l));
      return t.instance;
    }
    function we(l, t, a) {
      for (
        var u = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          e = u.length ? u[u.length - 1] : null,
          n = e,
          i = 0;
        i < u.length;
        i++
      ) {
        var f = u[i];
        if (f.dataset.precedence === t) n = f;
        else if (n !== e) break;
      }
      n
        ? n.parentNode.insertBefore(l, n.nextSibling)
        : ((t = a.nodeType === 9 ? a.head : a),
          t.insertBefore(l, t.firstChild));
    }
    function Ac(l, t) {
      (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.title == null && (l.title = t.title));
    }
    function Mc(l, t) {
      (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.integrity == null && (l.integrity = t.integrity));
    }
    var ke = null;
    function A1(l, t, a) {
      if (ke === null) {
        var u = new Map(),
          e = (ke = new Map());
        e.set(a, u);
      } else ((e = ke), (u = e.get(a)), u || ((u = new Map()), e.set(a, u)));
      if (u.has(l)) return u;
      for (
        u.set(l, null), a = a.getElementsByTagName(l), e = 0;
        e < a.length;
        e++
      ) {
        var n = a[e];
        if (
          !(
            n[ee] ||
            n[dl] ||
            (l === "link" && n.getAttribute("rel") === "stylesheet")
          ) &&
          n.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = n.getAttribute(t) || "";
          i = l + i;
          var f = u.get(i);
          f ? f.push(n) : u.set(i, [n]);
        }
      }
      return u;
    }
    function M1(l, t, a) {
      ((l = l.ownerDocument || l),
        l.head.insertBefore(
          a,
          t === "title" ? l.querySelector("head > title") : null,
        ));
    }
    function yy(l, t, a) {
      if (a === 1 || t.itemProp != null) return !1;
      switch (l) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case "stylesheet":
              return (
                (l = t.disabled),
                typeof t.precedence == "string" && l == null
              );
            default:
              return !0;
          }
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function mm(l) {
      return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
    }
    function vy(l, t, a, u) {
      if (
        a.type === "stylesheet" &&
        (typeof u.media != "string" || matchMedia(u.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var e = tu(u.href),
            n = t.querySelector(de(e));
          if (n) {
            ((t = n._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (l.count++, (l = En.bind(l)), t.then(l, l)),
              (a.state.loading |= 4),
              (a.instance = n),
              fl(n));
            return;
          }
          ((n = t.ownerDocument || t),
            (u = dm(u)),
            (e = Kl.get(e)) && Ac(u, e),
            (n = n.createElement("link")),
            fl(n));
          var i = n;
          ((i._p = new Promise(function (f, c) {
            ((i.onload = f), (i.onerror = c));
          })),
            hl(n, "link", u),
            (a.instance = n));
        }
        (l.stylesheets === null && (l.stylesheets = new Map()),
          l.stylesheets.set(a, t),
          (t = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (l.count++,
            (a = En.bind(l)),
            t.addEventListener("load", a),
            t.addEventListener("error", a)));
      }
    }
    var Gi = 0;
    function gy(l, t) {
      return (
        l.stylesheets && l.count === 0 && We(l, l.stylesheets),
        0 < l.count || 0 < l.imgCount
          ? function (a) {
              var u = setTimeout(function () {
                if ((l.stylesheets && We(l, l.stylesheets), l.unsuspend)) {
                  var n = l.unsuspend;
                  ((l.unsuspend = null), n());
                }
              }, 6e4 + t);
              0 < l.imgBytes && Gi === 0 && (Gi = 62500 * $h());
              var e = setTimeout(
                function () {
                  if (
                    ((l.waitingForImages = !1),
                    l.count === 0 &&
                      (l.stylesheets && We(l, l.stylesheets), l.unsuspend))
                  ) {
                    var n = l.unsuspend;
                    ((l.unsuspend = null), n());
                  }
                },
                (l.imgBytes > Gi ? 50 : 800) + t,
              );
              return (
                (l.unsuspend = a),
                function () {
                  ((l.unsuspend = null), clearTimeout(u), clearTimeout(e));
                }
              );
            }
          : null
      );
    }
    function En() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) We(this, this.stylesheets);
        else if (this.unsuspend) {
          var l = this.unsuspend;
          ((this.unsuspend = null), l());
        }
      }
    }
    var An = null;
    function We(l, t) {
      ((l.stylesheets = null),
        l.unsuspend !== null &&
          (l.count++,
          (An = new Map()),
          t.forEach(by, l),
          (An = null),
          En.call(l)));
    }
    function by(l, t) {
      if (!(t.state.loading & 4)) {
        var a = An.get(l);
        if (a) var u = a.get(null);
        else {
          ((a = new Map()), An.set(l, a));
          for (
            var e = l.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              n = 0;
            n < e.length;
            n++
          ) {
            var i = e[n];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
              (a.set(i.dataset.precedence, i), (u = i));
          }
          u && a.set(null, u);
        }
        ((e = t.instance),
          (i = e.getAttribute("data-precedence")),
          (n = a.get(i) || u),
          n === u && a.set(null, e),
          a.set(i, e),
          this.count++,
          (u = En.bind(this)),
          e.addEventListener("load", u),
          e.addEventListener("error", u),
          n
            ? n.parentNode.insertBefore(e, n.nextSibling)
            : ((l = l.nodeType === 9 ? l.head : l),
              l.insertBefore(e, l.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var Fu = {
      $$typeof: dt,
      Provider: null,
      Consumer: null,
      _currentValue: ua,
      _currentValue2: ua,
      _threadCount: 0,
    };
    function ry(l, t, a, u, e, n, i, f, c) {
      ((this.tag = 1),
        (this.containerInfo = l),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = oi(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = oi(0)),
        (this.hiddenUpdates = oi(null)),
        (this.identifierPrefix = u),
        (this.onUncaughtError = e),
        (this.onCaughtError = n),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function sm(l, t, a, u, e, n, i, f, c, m, v, b) {
      return (
        (l = new ry(l, t, a, i, c, m, v, b, f)),
        (t = 1),
        n === !0 && (t |= 24),
        (n = _l(3, null, null, t)),
        (l.current = n),
        (n.stateNode = l),
        (t = Ff()),
        t.refCount++,
        (l.pooledCache = t),
        t.refCount++,
        (n.memoizedState = { element: u, isDehydrated: a, cache: t }),
        lc(n),
        l
      );
    }
    function hm(l) {
      return l ? ((l = qa), l) : qa;
    }
    function ym(l, t, a, u, e, n) {
      ((e = hm(e)),
        u.context === null ? (u.context = e) : (u.pendingContext = e),
        (u = Qt(t)),
        (u.payload = { element: a }),
        (n = n === void 0 ? null : n),
        n !== null && (u.callback = n),
        (a = jt(l, u, t)),
        a !== null && (Tl(a, l, t), Hu(a, l, t)));
    }
    function O1(l, t) {
      if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
        var a = l.retryLane;
        l.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function Oc(l, t) {
      (O1(l, t), (l = l.alternate) && O1(l, t));
    }
    function vm(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = ga(l, 67108864);
        (t !== null && Tl(t, l, 67108864), Oc(l, 67108864));
      }
    }
    function _1(l) {
      if (l.tag === 13 || l.tag === 31) {
        var t = Bl();
        t = Gf(t);
        var a = ga(l, t);
        (a !== null && Tl(a, l, t), Oc(l, t));
      }
    }
    var Mn = !0;
    function py(l, t, a, u) {
      var e = A.T;
      A.T = null;
      var n = x.p;
      try {
        ((x.p = 2), _c(l, t, a, u));
      } finally {
        ((x.p = n), (A.T = e));
      }
    }
    function Sy(l, t, a, u) {
      var e = A.T;
      A.T = null;
      var n = x.p;
      try {
        ((x.p = 8), _c(l, t, a, u));
      } finally {
        ((x.p = n), (A.T = e));
      }
    }
    function _c(l, t, a, u) {
      if (Mn) {
        var e = Bf(u);
        if (e === null) (qi(l, t, u, On, a), D1(l, u));
        else if (Ty(e, l, t, a, u)) u.stopPropagation();
        else if ((D1(l, u), t & 4 && -1 < zy.indexOf(l))) {
          for (; e !== null;) {
            var n = eu(e);
            if (n !== null)
              switch (n.tag) {
                case 3:
                  if (
                    ((n = n.stateNode), n.current.memoizedState.isDehydrated)
                  ) {
                    var i = la(n.pendingLanes);
                    if (i !== 0) {
                      var f = n;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; i;) {
                        var c = 1 << (31 - Hl(i));
                        ((f.entanglements[1] |= c), (i &= ~c));
                      }
                      (tt(n), (q & 6) === 0 && ((vn = Ul() + 500), oe(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((f = ga(n, 2)), f !== null && Tl(f, n, 2), Qn(), Oc(n, 2));
              }
            if (((n = Bf(u)), n === null && qi(l, t, u, On, a), n === e)) break;
            e = n;
          }
          e !== null && u.stopPropagation();
        } else qi(l, t, u, null, a);
      }
    }
    function Bf(l) {
      return ((l = Zf(l)), Dc(l));
    }
    var On = null;
    function Dc(l) {
      if (((On = null), (l = Ua(l)), l !== null)) {
        var t = le(l);
        if (t === null) l = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (((l = C1(t)), l !== null)) return l;
            l = null;
          } else if (a === 31) {
            if (((l = q1(t)), l !== null)) return l;
            l = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            l = null;
          } else t !== l && (l = null);
        }
      }
      return ((On = l), null);
    }
    function gm(l) {
      switch (l) {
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
          switch (cs()) {
            case Q1:
              return 2;
            case j1:
              return 8;
            case ln:
            case os:
              return 32;
            case Z1:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Yf = !1,
      Rt = null,
      Lt = null,
      Kt = null,
      Iu = new Map(),
      Pu = new Map(),
      Ht = [],
      zy =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function D1(l, t) {
      switch (l) {
        case "focusin":
        case "focusout":
          Rt = null;
          break;
        case "dragenter":
        case "dragleave":
          Lt = null;
          break;
        case "mouseover":
        case "mouseout":
          Kt = null;
          break;
        case "pointerover":
        case "pointerout":
          Iu.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Pu.delete(t.pointerId);
      }
    }
    function Su(l, t, a, u, e, n) {
      return l === null || l.nativeEvent !== n
        ? ((l = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: u,
            nativeEvent: n,
            targetContainers: [e],
          }),
          t !== null && ((t = eu(t)), t !== null && vm(t)),
          l)
        : ((l.eventSystemFlags |= u),
          (t = l.targetContainers),
          e !== null && t.indexOf(e) === -1 && t.push(e),
          l);
    }
    function Ty(l, t, a, u, e) {
      switch (t) {
        case "focusin":
          return ((Rt = Su(Rt, l, t, a, u, e)), !0);
        case "dragenter":
          return ((Lt = Su(Lt, l, t, a, u, e)), !0);
        case "mouseover":
          return ((Kt = Su(Kt, l, t, a, u, e)), !0);
        case "pointerover":
          var n = e.pointerId;
          return (Iu.set(n, Su(Iu.get(n) || null, l, t, a, u, e)), !0);
        case "gotpointercapture":
          return (
            (n = e.pointerId),
            Pu.set(n, Su(Pu.get(n) || null, l, t, a, u, e)),
            !0
          );
      }
      return !1;
    }
    function bm(l) {
      var t = Ua(l.target);
      if (t !== null) {
        var a = le(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = C1(a)), t !== null)) {
              ((l.blockedOn = t),
                m0(l.priority, function () {
                  _1(a);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = q1(a)), t !== null)) {
              ((l.blockedOn = t),
                m0(l.priority, function () {
                  _1(a);
                }));
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      l.blockedOn = null;
    }
    function $e(l) {
      if (l.blockedOn !== null) return !1;
      for (var t = l.targetContainers; 0 < t.length;) {
        var a = Bf(l.nativeEvent);
        if (a === null) {
          a = l.nativeEvent;
          var u = new a.constructor(a.type, a);
          (($i = u), a.target.dispatchEvent(u), ($i = null));
        } else return ((t = eu(a)), t !== null && vm(t), (l.blockedOn = a), !1);
        t.shift();
      }
      return !0;
    }
    function U1(l, t, a) {
      $e(l) && a.delete(t);
    }
    function Ey() {
      ((Yf = !1),
        Rt !== null && $e(Rt) && (Rt = null),
        Lt !== null && $e(Lt) && (Lt = null),
        Kt !== null && $e(Kt) && (Kt = null),
        Iu.forEach(U1),
        Pu.forEach(U1));
    }
    function Ce(l, t) {
      l.blockedOn === t &&
        ((l.blockedOn = null),
        Yf ||
          ((Yf = !0),
          nl.unstable_scheduleCallback(nl.unstable_NormalPriority, Ey)));
    }
    var qe = null;
    function N1(l) {
      qe !== l &&
        ((qe = l),
        nl.unstable_scheduleCallback(nl.unstable_NormalPriority, function () {
          qe === l && (qe = null);
          for (var t = 0; t < l.length; t += 3) {
            var a = l[t],
              u = l[t + 1],
              e = l[t + 2];
            if (typeof u != "function") {
              if (Dc(u || a) === null) continue;
              break;
            }
            var n = eu(a);
            n !== null &&
              (l.splice(t, 3),
              (t -= 3),
              hf(
                n,
                { pending: !0, data: e, method: a.method, action: u },
                u,
                e,
              ));
          }
        }));
    }
    function au(l) {
      function t(c) {
        return Ce(c, l);
      }
      (Rt !== null && Ce(Rt, l),
        Lt !== null && Ce(Lt, l),
        Kt !== null && Ce(Kt, l),
        Iu.forEach(t),
        Pu.forEach(t));
      for (var a = 0; a < Ht.length; a++) {
        var u = Ht[a];
        u.blockedOn === l && (u.blockedOn = null);
      }
      for (; 0 < Ht.length && ((a = Ht[0]), a.blockedOn === null);)
        (bm(a), a.blockedOn === null && Ht.shift());
      if (((a = (l.ownerDocument || l).$$reactFormReplay), a != null))
        for (u = 0; u < a.length; u += 3) {
          var e = a[u],
            n = a[u + 1],
            i = e[El] || null;
          if (typeof n == "function") i || N1(a);
          else if (i) {
            var f = null;
            if (n && n.hasAttribute("formAction")) {
              if (((e = n), (i = n[El] || null))) f = i.formAction;
              else if (Dc(e) !== null) continue;
            } else f = i.action;
            (typeof f == "function"
              ? (a[u + 1] = f)
              : (a.splice(u, 3), (u -= 3)),
              N1(a));
          }
        }
    }
    function rm() {
      function l(n) {
        n.canIntercept &&
          n.info === "react-transition" &&
          n.intercept({
            handler: function () {
              return new Promise(function (i) {
                return (e = i);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (e !== null && (e(), (e = null)), u || setTimeout(a, 20));
      }
      function a() {
        if (!u && !navigation.transition) {
          var n = navigation.currentEntry;
          n &&
            n.url != null &&
            navigation.navigate(n.url, {
              state: n.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var u = !1,
          e = null;
        return (
          navigation.addEventListener("navigate", l),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(a, 100),
          function () {
            ((u = !0),
              navigation.removeEventListener("navigate", l),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              e !== null && (e(), (e = null)));
          }
        );
      }
    }
    function Uc(l) {
      this._internalRoot = l;
    }
    Vn.prototype.render = Uc.prototype.render = function (l) {
      var t = this._internalRoot;
      if (t === null) throw Error(r(409));
      var a = t.current,
        u = Bl();
      ym(a, u, l, t, null, null);
    };
    Vn.prototype.unmount = Uc.prototype.unmount = function () {
      var l = this._internalRoot;
      if (l !== null) {
        this._internalRoot = null;
        var t = l.containerInfo;
        (ym(l.current, 2, null, l, null, null), Qn(), (t[uu] = null));
      }
    };
    function Vn(l) {
      this._internalRoot = l;
    }
    Vn.prototype.unstable_scheduleHydration = function (l) {
      if (l) {
        var t = J1();
        l = { blockedOn: null, target: l, priority: t };
        for (var a = 0; a < Ht.length && t !== 0 && t < Ht[a].priority; a++);
        (Ht.splice(a, 0, l), a === 0 && bm(l));
      }
    };
    var H1 = B1.version;
    if (H1 !== "19.2.0") throw Error(r(527, H1, "19.2.0"));
    x.findDOMNode = function (l) {
      var t = l._reactInternals;
      if (t === void 0)
        throw typeof l.render == "function"
          ? Error(r(188))
          : ((l = Object.keys(l).join(",")), Error(r(268, l)));
      return (
        (l = ts(t)),
        (l = l !== null ? x1(l) : null),
        (l = l === null ? null : l.stateNode),
        l
      );
    };
    var Ay = {
      bundleType: 0,
      version: "19.2.0",
      rendererPackageName: "react-dom",
      currentDispatcherRef: A,
      reconcilerVersion: "19.2.0",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((zu = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !zu.isDisabled && zu.supportsFiber)
    )
      try {
        ((te = zu.inject(Ay)), (Nl = zu));
      } catch {}
    var zu;
    Rn.createRoot = function (l, t) {
      if (!Y1(l)) throw Error(r(299));
      var a = !1,
        u = "",
        e = od,
        n = dd,
        i = md;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (u = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (e = t.onUncaughtError),
          t.onCaughtError !== void 0 && (n = t.onCaughtError),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (t = sm(l, 1, !1, null, null, a, u, null, e, n, i, rm)),
        (l[uu] = t.current),
        Ec(l),
        new Uc(t)
      );
    };
    Rn.hydrateRoot = function (l, t, a) {
      if (!Y1(l)) throw Error(r(299));
      var u = !1,
        e = "",
        n = od,
        i = dd,
        f = md,
        c = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (u = !0),
          a.identifierPrefix !== void 0 && (e = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (n = a.onUncaughtError),
          a.onCaughtError !== void 0 && (i = a.onCaughtError),
          a.onRecoverableError !== void 0 && (f = a.onRecoverableError),
          a.formState !== void 0 && (c = a.formState)),
        (t = sm(l, 1, !0, t, a ?? null, u, e, c, n, i, f, rm)),
        (t.context = hm(null)),
        (a = t.current),
        (u = Bl()),
        (u = Gf(u)),
        (e = Qt(u)),
        (e.callback = null),
        jt(a, e, u),
        (a = u),
        (t.current.lanes = a),
        ue(t, a),
        tt(t),
        (l[uu] = t.current),
        Ec(l),
        new Vn(t)
      );
    };
    Rn.version = "19.2.0";
  });
  var Tm = Et((Zy, zm) => {
    "use strict";
    function Sm() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sm);
        } catch (l) {
          console.error(l);
        }
    }
    (Sm(), (zm.exports = pm()));
  });
  var p = Hc(he()),
    Am = Hc(Tm());
  function Mm() {
    return p.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        "aria-hidden": "true",
      },
      p.default.createElement("path", { d: "M6 6l12 12M18 6L6 18" }),
    );
  }
  function Em() {
    return p.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      p.default.createElement("circle", { cx: "12", cy: "12", r: "8.5" }),
      p.default.createElement("path", { d: "M12 7.5V12l3 2" }),
    );
  }
  function My() {
    return p.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      p.default.createElement("path", { d: "M5 12h13M13 6l6 6-6 6" }),
    );
  }
  function Oy() {
    return p.default.createElement(
      "svg",
      {
        viewBox: "0 0 120 120",
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "3.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      p.default.createElement("path", {
        d: "M20 56h80c0 26-17 44-40 44S20 82 20 56Z",
        fill: "rgba(255,255,255,.5)",
      }),
      p.default.createElement("path", { d: "M14 56h92M44 100h32" }),
      p.default.createElement("path", {
        d: "M42 44c-5-8 6-10 1-20M62 44c-5-8 6-10 1-20M82 44c-5-8 6-10 1-20",
        opacity: ".72",
      }),
      p.default.createElement("path", {
        d: "M86 28l18-18M91 33l19-8",
        opacity: ".9",
      }),
      p.default.createElement("path", {
        d: "M36 66c7 5 14 5 21 0s14-5 21 0 14 5 21 0",
        opacity: ".45",
      }),
    );
  }
  function _y() {
    return p.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: "1em",
        height: "1em",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      p.default.createElement("rect", {
        x: "2.5",
        y: "6",
        width: "19",
        height: "12",
        rx: "2.5",
      }),
      p.default.createElement("circle", { cx: "12", cy: "12", r: "2.8" }),
      p.default.createElement("path", { d: "M6 9v6M18 9v6", opacity: ".55" }),
    );
  }
  function Dy() {
    let l = new URLSearchParams(location.search),
      t = l.get("kind") === "off" ? "off" : "lunch",
      a = {};
    try {
      a = JSON.parse(l.get("data") || "{}") || {};
    } catch {
      a = {};
    }
    return {
      kind: t,
      preview: a.preview === !0 || l.get("preview") === "1",
      remainingMinutes: Math.max(
        1,
        Math.round(Number(a.remainingMinutes) || (t === "off" ? 5 : 1)),
      ),
      lunchText: String(a.lunchText || "要叫外卖了").slice(0, 36),
      lunchStart: String(a.lunchStart || "12:00"),
      workEnd: String(a.workEnd || "18:00"),
      earnedText: String(a.earnedText || "¥0.000"),
      dateText: String(a.dateText || ""),
      weekdayText: String(a.weekdayText || ""),
    };
  }
  function du() {
    try {
      if (window.chrome && window.chrome.webview) {
        window.chrome.webview.postMessage(
          JSON.stringify({ type: "popupClose" }),
        );
        return;
      }
    } catch {}
    window.close();
  }
  function Om(l) {
    if (l.button !== 0) return;
    let t = l.target;
    if (!(
      t &&
      typeof t.closest == "function" &&
      t.closest("button, a, input, select, textarea")
    )) {
      l.preventDefault();
      try {
        window.chrome &&
          window.chrome.webview &&
          window.chrome.webview.postMessage(
            JSON.stringify({ type: "popupDragStart" }),
          );
      } catch {}
    }
  }
  var Uy = [
    { left: 36, top: 12, delay: -1.1, dur: 8.2, rot: -22, scale: 0.9 },
    { left: 43, top: 64, delay: -4.2, dur: 9.6, rot: 18, scale: 0.72 },
    { left: 51, top: 20, delay: -6.4, dur: 10.4, rot: 28, scale: 0.6 },
    { left: 58, top: 72, delay: -2.3, dur: 9.1, rot: -15, scale: 0.84 },
    { left: 66, top: 10, delay: -5.1, dur: 11.2, rot: 34, scale: 0.68 },
    { left: 77, top: 60, delay: -3.4, dur: 8.8, rot: -28, scale: 0.78 },
    { left: 90, top: 18, delay: -7.2, dur: 10.8, rot: 12, scale: 0.64 },
    { left: 47, top: 86, delay: -0.6, dur: 12, rot: 22, scale: 0.54 },
  ];
  function Ny({ data: l }) {
    let t = Array.from(l.lunchText).length;
    return p.default.createElement(
      "div",
      {
        className: "popup popup--lunch",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "lunch-title",
        onPointerDown: Om,
      },
      p.default.createElement("div", {
        className: "lunch-glow lunch-glow--a",
        "aria-hidden": "true",
      }),
      p.default.createElement("div", {
        className: "lunch-glow lunch-glow--b",
        "aria-hidden": "true",
      }),
      p.default.createElement("div", {
        className: "lunch-dots",
        "aria-hidden": "true",
      }),
      p.default.createElement(
        "div",
        { className: "lunch-copy" },
        p.default.createElement(
          "div",
          { className: "popup-topline" },
          l.preview
            ? p.default.createElement(
                "span",
                { className: "popup-preview popup-preview--warm" },
                "弹窗预览 · 仅作样式预览",
              )
            : null,
        ),
        p.default.createElement(
          "div",
          { className: "lunch-kicker" },
          p.default.createElement(
            "span",
            { className: "lunch-kicker-icon" },
            p.default.createElement(Em, null),
          ),
          "午休小提醒",
          p.default.createElement("i", null),
          "还有 ",
          p.default.createElement("b", null, l.remainingMinutes),
          " 分钟",
        ),
        p.default.createElement(
          "h1",
          {
            id: "lunch-title",
            className: `lunch-title${t > 13 ? " is-long" : ""}`,
          },
          l.lunchText,
        ),
        p.default.createElement(
          "p",
          { className: "lunch-desc" },
          "距离午休还有 ",
          l.remainingMinutes,
          " 分钟。放下手里的活，想好吃什么了吗？",
          p.default.createElement("br", null),
          "自带饭的同事可以在设置里关闭这段提醒。",
        ),
        p.default.createElement(
          "div",
          { className: "lunch-meta" },
          p.default.createElement(
            "span",
            null,
            p.default.createElement(Em, null),
            "午休 ",
            l.lunchStart,
            " 开始",
          ),
          p.default.createElement(
            "span",
            null,
            p.default.createElement("i", { className: "lunch-meta-dot" }),
            "外卖可以下单啦",
          ),
        ),
        p.default.createElement(
          "div",
          { className: "popup-actions" },
          p.default.createElement(
            "button",
            {
              type: "button",
              className: "lunch-btn",
              onClick: du,
              autoFocus: !0,
            },
            "知道啦，等开饭",
            p.default.createElement(My, null),
          ),
          p.default.createElement(
            "span",
            { className: "popup-esc" },
            "按 Esc 也可关闭",
          ),
        ),
      ),
      p.default.createElement(
        "div",
        { className: "lunch-art", "aria-hidden": "true" },
        p.default.createElement(
          "div",
          { className: "lunch-plate" },
          p.default.createElement("div", { className: "lunch-plate-ring" }),
          p.default.createElement(
            "div",
            { className: "lunch-bowl" },
            p.default.createElement(Oy, null),
          ),
          p.default.createElement("span", {
            className: "lunch-steam lunch-steam--a",
          }),
          p.default.createElement("span", {
            className: "lunch-steam lunch-steam--b",
          }),
          p.default.createElement("span", {
            className: "lunch-steam lunch-steam--c",
          }),
        ),
        p.default.createElement(
          "div",
          { className: "lunch-ticket" },
          p.default.createElement("span", null, "今日午休"),
          p.default.createElement("b", null, l.lunchStart),
          p.default.createElement("em", null, "好好吃饭，下午继续打气"),
        ),
        p.default.createElement(
          "span",
          { className: "lunch-spark lunch-spark--a" },
          "✦",
        ),
        p.default.createElement(
          "span",
          { className: "lunch-spark lunch-spark--b" },
          "✦",
        ),
        p.default.createElement(
          "span",
          { className: "lunch-spark lunch-spark--c" },
          "＋",
        ),
        p.default.createElement(
          "span",
          { className: "lunch-chip lunch-chip--a" },
          "慢慢吃",
        ),
        p.default.createElement(
          "span",
          { className: "lunch-chip lunch-chip--b" },
          "不着急",
        ),
      ),
      p.default.createElement(
        "button",
        {
          type: "button",
          className: "popup-close popup-close--warm",
          onClick: du,
          "aria-label": "关闭午休提醒",
        },
        p.default.createElement(Mm, null),
      ),
    );
  }
  function Hy({ data: l }) {
    return p.default.createElement(
      "div",
      {
        className: "popup popup--off",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "off-title",
        onPointerDown: Om,
      },
      p.default.createElement(
        "div",
        { className: "off-photo-wrap", "aria-hidden": "true" },
        p.default.createElement("img", {
          className: "off-photo",
          src: "./agnes.webp",
          alt: "",
        }),
      ),
      p.default.createElement("div", {
        className: "off-shade",
        "aria-hidden": "true",
      }),
      p.default.createElement("div", {
        className: "off-grain",
        "aria-hidden": "true",
      }),
      p.default.createElement(
        "div",
        { className: "off-rain", "aria-hidden": "true" },
        Uy.map((t, a) =>
          p.default.createElement(
            "span",
            {
              key: a,
              className: "off-bill",
              style: {
                left: `${t.left}%`,
                top: `${t.top}%`,
                animationDelay: `${t.delay}s`,
                animationDuration: `${t.dur}s`,
                "--rot": `${t.rot}deg`,
                "--scale": t.scale,
              },
            },
            "$",
          ),
        ),
      ),
      p.default.createElement(
        "div",
        { className: "off-copy" },
        p.default.createElement(
          "div",
          { className: "popup-topline" },
          l.preview
            ? p.default.createElement(
                "span",
                { className: "popup-preview popup-preview--gold" },
                "弹窗预览 · 仅作样式预览",
              )
            : null,
        ),
        p.default.createElement(
          "div",
          { className: "off-kicker" },
          p.default.createElement("i", null),
          "下班预警",
          p.default.createElement("span", null, "·"),
          "还有 ",
          l.remainingMinutes,
          " 分钟",
        ),
        p.default.createElement(
          "h1",
          { id: "off-title", className: "off-title" },
          p.default.createElement("span", null, "准备关电脑"),
          p.default.createElement("strong", null, "下班了"),
        ),
        p.default.createElement(
          "p",
          { className: "off-desc" },
          "今天的辛苦已经到账。收下这沓“精神奖金”，关上电脑，去过你自己的生活。",
        ),
        p.default.createElement(
          "div",
          { className: "off-earned" },
          p.default.createElement(
            "span",
            { className: "off-earned-icon" },
            p.default.createElement(_y, null),
          ),
          p.default.createElement(
            "span",
            { className: "off-earned-label" },
            "今日已赚",
          ),
          p.default.createElement("b", null, l.earnedText),
          p.default.createElement("em", null, "每一分都算数"),
        ),
        p.default.createElement(
          "div",
          { className: "popup-actions off-actions" },
          p.default.createElement(
            "button",
            {
              type: "button",
              className: "off-btn off-btn--gold",
              onClick: du,
              autoFocus: !0,
            },
            "收下财运 · 准备下班",
          ),
          p.default.createElement(
            "button",
            {
              type: "button",
              className: "off-btn off-btn--glass",
              onClick: du,
            },
            "再待一会儿",
          ),
        ),
        p.default.createElement(
          "p",
          { className: "off-credit" },
          "Agnes 绘制 · 画面为趣味演绎，不代表真实人物或实际馈赠",
        ),
      ),
      p.default.createElement(
        "div",
        { className: "off-time-tag", "aria-hidden": "true" },
        p.default.createElement("span", null, "下班时间"),
        p.default.createElement("b", null, l.workEnd),
      ),
      p.default.createElement(
        "button",
        {
          type: "button",
          className: "popup-close popup-close--gold",
          onClick: du,
          "aria-label": "关闭下班提醒",
        },
        p.default.createElement(Mm, null),
      ),
    );
  }
  function By() {
    let t = (0, p.useRef)(Dy()).current;
    return (
      (0, p.useEffect)(() => {
        function a(u) {
          u.key === "Escape" && (u.preventDefault(), du());
        }
        return (
          window.addEventListener("keydown", a),
          () => window.removeEventListener("keydown", a)
        );
      }, []),
      t.kind === "off"
        ? p.default.createElement(Hy, { data: t })
        : p.default.createElement(Ny, { data: t })
    );
  }
  (0, Am.createRoot)(document.getElementById("popup-root")).render(
    p.default.createElement(By, null),
  );
})();
