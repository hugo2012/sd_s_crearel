sap.ui.define([
    "./BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/ui/core/Fragment",
    "sap/ui/core/ValueState",
    "sap/m/library",
    "sap/m/MessageBox",
    "sap/m/Button",
    "sap/m/List",
    "sap/m/StandardListItem",
    "../model/formatter",
    "sap/ui/core/Core"
], function (e, t, a, i, r, s, n, l, o, d, g, u) {
    "use strict";
    var b = s.URLHelper;
    return e.extend("com.bosch.rb4r.sd.crerel.controller.Detail", {
        formatter: g,
        errorArray: [],
        whichButtonPressed: "",
        whichAddatButtonPressed: "",
        onInit: function () {
            this._globalPattern = sap.ui.getCore().getConfiguration().getFormatSettings().getDatePattern("medium");
            var oSettingsModel = new t({
                _datePattern : this._globalPattern
            });
            this.setModel(oSettingsModel, "dateModel");
            var e = new t({busy: false, delay: 0});
            e.setSizeLimit(1e4);
            this.getRouter().getRoute("object").attachPatternMatched(this._onObjectMatched, this);
            this.setModel(e, "detailView");
            this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this));
            u.attachParseError(function (e) {
                var t = e.getParameter("element");
                if (t.setValueState) {
                    t.setValueState(r.Error)
                }
            });
            u.attachValidationSuccess(function (e) {
                var t = e.getParameter("element");
                if (t.setValueState) {
                    t.setValueState(r.None)
                }
            })

            
        },
        onSendEmailPress: function () {
            var e = this.getModel("detailView");
            b.triggerEmail(null, e.getProperty("/shareSendEmailSubject"), e.getProperty("/shareSendEmailMessage"))
        },
        _onObjectMatched: function (e) {
            var t = e.getParameter("arguments").objectId;
            var a = JSON.parse(t);
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getModel().metadataLoaded().then(function () {
                var e = this.getModel().createKey("LPPOSCollection", {
                    VBELN: a.VBELN,
                    POSNR: a.POSNR
                });
                this.getModel().setSizeLimit(1e4);
                this._bindView("/" + e)
            }.bind(this));
            if (this.byId("createDialog")) {
                this.byId("createDialog").destroy(true)
            }
            var i = this.getView().getModel("ADDAT_O");
            if (i) {
                this.getView().setModel(undefined, "ADDAT_O")
            }
            i = this.getView().getModel("ADDAT_B");
            if (i) {
                this.getView().setModel(undefined, "ADDAT_B")
            }
        },
        _bindView: function (e) {
            var a = this.getModel("detailView");
            a.setProperty("/busy", false);
            this.getView().bindElement({
                path: e,
                parameters: {},
                events: {
                    change: this._onBindingChange.bind(this),
                    dataRequested: function () {
                        a.setProperty("/busy", true)
                    },
                    dataReceived: function () {
                        a.setProperty("/busy", false)
                    }
                }
            });
            var i = e + "/N_LPKPF";
            this.getView().byId("HeaderBox0").bindElement({path: i});
            this.getView().byId("HeaderBox1").bindElement({path: i});
            this.getView().byId("HeaderBox2").bindElement({path: i});
            this.getView().byId("HeaderBox3").bindElement({path: i});
            var r = this.getView().getModel();
            r.read("/PRGBZCCollection", {
                success: jQuery.proxy(function (e, a) {
                    var i = new t;
                    i.setData(e);
                    this.getView().setModel(i, "prgbzc")
                }, this),
                error: jQuery.proxy(function (e, t) {
                    n.error("error.")
                }, this)
            });
            r.read("/PRGBZCollection", {
                success: jQuery.proxy(function (e, a) {
                    var i = new t;
                    i.setData(e);
                    this.getView().setModel(i, "prgbz")
                }, this),
                error: jQuery.proxy(function (e, t) {
                    n.error("error.")
                }, this)
            });
            r.read("/TXQLFCollection", {
                success: jQuery.proxy(function (e, a) {
                    var i = new t;
                    i.setData(e);
                    this.getView().setModel(i, "txqlf")
                }, this),
                error: jQuery.proxy(function (e, t) {
                    n.error("error.")
                }, this)
            });
            var s = e;
            this.getView().byId("LPPOS").bindElement({path: s});
            var l = e + "/N_LABKO";
            this.getView().byId("LABKO").bindElement({path: l});
            var o = e + "/N_FABKO";
            this.getView().byId("FABKO").bindElement({path: o});
            var d = e + "/N_LABKB";
            this.getView().byId("LABKB").bindElement({path: d});
            var g = e + "/N_FABKB";
            this.getView().byId("FABKB").bindElement({path: g});
            var u = e + "/N_FRC";
            this.getView().byId("FRC").bindElement({path: u});
            var b = e + "/N_JIT";
            this.getView().byId("JIT").bindElement({path: b});
            this.getView().byId("deliveries").bindElement({path: e});
            this.getView().byId("addatlo").bindElement({path: e});
            this.getView().byId("addatfo").bindElement({path: e});
            this.getView().byId("createlo").bindElement({path: e});
            this.getView().byId("createfo").bindElement({path: e});
            var h = e + "/N_LAB_O";
            var I = this;
            var A = new sap.m.ObjectListItem({title: "{PRGBZ} {ETDAT}", type: "Active", number: "{path:'WMENG', type: 'sap.ui.model.type.Integer'}"});
            this.getView().byId("LAB_O").bindAggregation("items", {
                path: h,
                template: A,
                filters: [],
                sorter: []
            });
            var B = e + "/N_LAB_B";
            var I = this;
            this.getView().byId("LAB_B").bindAggregation("items", {
                path: h,
                template: A,
                filters: [],
                sorter: []
            });
            var c = e + "/N_ADDAT_LO";
            this.getView().byId("ADDAT_O").bindAggregation("items", {
                path: c,
                template: new sap.m.ObjectListItem(
                    {title: "{TXQLF}", number: "{VALUE}"}
                ),
                filters: [],
                sorter: []
            });
            var p = e + "/N_ADDAT_LB";
            this.getView().byId("ADDAT_B").bindAggregation("items", {
                path: p,
                template: new sap.m.ObjectListItem(
                    {title: "{TXQLF}", number: "{VALUE}"}
                ),
                filters: [],
                sorter: []
            });
            var v = e + "/N_FAB_O";
            this.getView().byId("FAB_O").bindAggregation("items", {
                path: v,
                template: A,
                filters: [],
                sorter: []
            });
            var B = e + "/N_LAB_B";
            this.getView().byId("LAB_B").bindAggregation("items", {
                path: B,
                template: A,
                filters: [],
                sorter: []
            });
            var y = e + "/N_FAB_B";
            this.getView().byId("FAB_B").bindAggregation("items", {
                path: y,
                template: A,
                filters: [],
                sorter: []
            });
            var D = e + "/N_FRC_E";
            this.getView().byId("FRC_E").bindAggregation("items", {
                path: D,
                template: A,
                filters: [],
                sorter: []
            });
            var V = e + "/N_JIT_E";
            this.getView().byId("JIT_E").bindAggregation("items", {
                path: V,
                template: A,
                filters: [],
                sorter: []
            })
        },
        _onBindingChange: function () {
            var e = this.getView(),
                t = e.getElementBinding();
            if (! t.getBoundContext()) {
                this.getRouter().getTargets().display("detailObjectNotFound");
                this.getOwnerComponent().oListSelector.clearMasterListSelection();
                return
            }
        },
        _onMetadataLoaded: function () {
            var e = this.getView().getBusyIndicatorDelay(),
                t = this.getModel("detailView");
            t.setProperty("/delay", 0);
            t.setProperty("/busy", true);
            t.setProperty("/delay", e)
        },
        onLiveChangeInputValidate: function () {
            if (this.getView().byId("LABNK_I").getValue() === "") {
                this.getView().byId("LABNK_I").setValueState(sap.ui.core.ValueState.Error);
                this.getView().byId("button1").setVisible("false")
            } else {
                this.getView().byId("LABNK_I").setValueState(sap.ui.core.ValueState.Success);
                if (this.getView().byId("ABRDT_P").getDateValue() !== null) 
                    this.getView().byId("button1").setVisible("true")
                
            }
        },
        onLiveChangePickerValidate: function (e) {
            if (this.getView().byId("ABRDT_P").getDateValue() === null || e.getParameter("valid") === false) {
                this.getView().byId("ABRDT_P").setValueState(sap.ui.core.ValueState.Error);
                this.getView().byId("button1").setEnabled(false)
            } else {
                this.getView().byId("ABRDT_P").setValueState(sap.ui.core.ValueState.Success);
                if (this.getView().byId("LABNK_I").getValue() !== "") {
                    this.getView().byId("button1").setEnabled(true);
                    var t = this.errorArray.find(e => e.path === this.whichButtonPressed);
                    if (t === undefined) {} else {
                        this.getView().byId("button1").setEnabled(false)
                    }
                }
            }
        },
        onLiveChangePickerValidate_all: function (e) {
            var t = e.getSource();
            if (e.getParameter("valid") === false) {
                t.setValueState(r.Error);
                this.getView().byId("button1").setEnabled(false)
            } else {
                t.setValueState(r.Success);
                this.getView().byId("button1").setEnabled(true);
                var a = this.errorArray.find(e => e.path === this.whichButtonPressed);
                if (a === undefined) {} else {
                    this.getView().byId("button1").setEnabled(false)
                }
            }
        },
        onCloseDetailPress: function () {
            this.getModel("appView").setProperty("/actionButtonsInfo/midColumn/fullScreen", false);
            this.getOwnerComponent().oListSelector.clearMasterListSelection();
            this.getRouter().navTo("master")
        },
        toggleFullScreen: function () {
            var e = this.getModel("appView").getProperty("/actionButtonsInfo/midColumn/fullScreen");
            this.getModel("appView").setProperty("/actionButtonsInfo/midColumn/fullScreen", ! e);
            if (! e) {
                this.getModel("appView").setProperty("/previousLayout", this.getModel("appView").getProperty("/layout"));
                this.getModel("appView").setProperty("/layout", "MidColumnFullScreen")
            } else {
                this.getModel("appView").setProperty("/layout", this.getModel("appView").getProperty("/previousLayout"))
            }
        },
        openPopoverLO: function (e) {},
        openPopoverLB: function (e) {},
        openPopoverFO: function (e) {},
        openPopoverFB: function (e) {},
        openPopover: function (e) {
            var t = e.getSource(),
                a = this.getView();
            if (!this._pPopoverDel) {
                this._pPopoverDel = i.load({id: a.getId(), name: "com.bosch.rb4r.sd.crerel.view.Deliveries", controller: this}).then(function (e) {
                    a.addDependent(e);
                    var t = e.getBindingContext().sDeepPath;
                    var i = t + "/N_DEL";
                    e.bindElement({path: i});
                    a.byId("DELitems2").bindAggregation("items", {
                        path: i,
                        template: new sap.m.ColumnListItem("colItems", {
                            type: "Active",
                            visible: true,
                            selected: true,
                            cells: [
                                new sap.m.Label(
                                    {text: "{VBELN}"}
                                ),
                                new sap.m.Label(
                                    {text: "{LFIMG}"}
                                ),
                                new sap.m.Label(
                                    {text: "{ERDAT_C}"}
                                ),
                                new sap.m.Label(
                                    {text: "{KOMKZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{VSEKZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{WADAT_C}"}
                                ),
                                new sap.m.Label(
                                    {text: "{LIFFZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{BSTNK}"}
                                )
                            ]
                        }),
                        filters: [],
                        sorter: []
                    });
                    return e
                })
            }
            this._pPopoverDel.then(function (e) {
                e.openBy(t)
            })
        },
        openDeliveriesDialog: function (e) {
            var t = this.getView();
            if (!this.byId("deliveriesDialog")) {
                sap.ui.core.Fragment.load({id: t.getId(), name: "com.bosch.rb4r.sd.crerel.view.Deliveries2", controller: this}).then(function (e) {
                    t.addDependent(e);
                    var a = e.getBindingContext().sDeepPath;
                    var i = a + "/N_DEL";
                    e.bindElement({path: i});
                    t.byId("DELitems2").bindAggregation("items", {
                        path: i,
                        template: new sap.m.ColumnListItem("colItems", {
                            type: "Active",
                            visible: true,
                            selected: true,
                            cells: [
                                new sap.m.Label(
                                    {text: "{VBELN}"}
                                ),
                                new sap.m.Label(
                                    {text: "{LFIMG}"}
                                ),
                                new sap.m.Label(
                                    {text: "{ERDAT_C}"}
                                ),
                                new sap.m.Label(
                                    {text: "{KOMKZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{VSEKZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{WADAT_C}"}
                                ),
                                new sap.m.Label(
                                    {text: "{LIFFZ}"}
                                ),
                                new sap.m.Label(
                                    {text: "{BSTNK}"}
                                )
                            ]
                        }),
                        filters: [],
                        sorter: []
                    });
                    e.open()
                }.bind(this))
            } else {
                this.byId("deliveriesDialog").open()
            }
        },
        onCloseDialog: function () {
            this.byId("deliveriesDialog").close()
        },
        onCloseDialogAddat: function () {
            this.byId("addatDialog").close()
        },
        openDialogAddat: function (e) {
            var a = e.getSource();
            var i = a.getId();
            if (i.indexOf("addatlo") !== -1) {
                this.whichAddatButtonPressed = "ADDAT_O"
            } else {
                this.whichAddatButtonPressed = "ADDAT_B"
            }
            var r = this.getView();
            var s;
            var n = this.getView().getModel(this.whichAddatButtonPressed);
            if (! n) {
                s = r.byId(this.whichAddatButtonPressed).getItems();
                var l = [];
                for (var o = 0; o < s.length; o++) {
                    var d = s[o].getBindingContext().getObject();
                    var g = {};
                    switch (this.whichAddatButtonPressed) {
                        case "ADDAT_O": g.ABART = "1";
                            break;
                        case "ADDAT_B": g.ABART = "2";
                            break
                    }
                    g.TXQLF = d.TXQLF;
                    g.VALUE = d.VALUE;
                    l.push(g)
                }
                var u = new t;
                u.setData(l);
                this.getView().setModel(u, this.whichAddatButtonPressed)
            }
            var a = e.getSource();
            if (!this.byId("addatDialog")) {
                sap.ui.core.Fragment.load({id: r.getId(), name: "com.bosch.rb4r.sd.crerel.view.Addat2", controller: this}).then(function (e) {
                    r.addDependent(e);
                    var t = e.getBindingContext().sDeepPath;
                    var a = t + "/N_ADDAT_LO";
                    e.bindElement({path: a});
                    var i = [];
                    var s = r.getModel("txqlf");
                    var n = s.getProperty("/");
                    for (o = 0; o < n.results.length; o++) {
                        var l = {};
                        l.key = n.results[o].TXQLF;
                        l.text = n.results[o].TXQLF;
                        l.additionalText = n.results[o].DESCR;
                        i.push(l)
                    }
                    var d = this.getAddatTable();
                    var g = r.byId("A_LO_Items");
                    var u = r.getModel(this.whichAddatButtonPressed);
                    g.setModel(u);
                    g.bindItems("/", d);
                    e.open()
                }.bind(this))
            } else {
                var b = r.byId("A_LO_Items");
                var h = this.getAddatTable();
                var I = r.getModel(this.whichAddatButtonPressed);
                b.setModel(I);
                b.bindItems("/", h);
                this.byId("addatDialog").open()
            }
        },
        chngItem: function (e) {},
        openCreateDialog: function (e) {
            var t = "9";
            this.createIdocPopover(e, t)
        },
        openCreateLO: function (e) {
            var t = "8";
            this.createIdocPopover(e, t)
        },
        createIdocPopover: function (e, t) {
            this._globalPattern = sap.ui.getCore().getConfiguration().getFormatSettings().getDatePattern("medium");
            var a = e.getSource();
            var i = a.getId();
            var r = this.getView();
            var s = "";
            if (i.indexOf("createlo") !== -1) {
                this._bindElementPath = "/oLabko_o";
                s = "lab_o";
                this.whichButtonPressed = "lab_o"
            } else {
                this._bindElementPath = "/oLabko_b";
                s = "lab_b";
                this.whichButtonPressed = "lab_b"
            }
            if (!this.byId("createDialog")) {
                sap.ui.core.Fragment.load({id: r.getId(), name: "com.bosch.rb4r.sd.crerel.view.Create2", controller: this}).then(function (e) {
                    r.addDependent(e);
                    var a = e.getBindingContext().sDeepPath;
                    var n;
                    var l;
                    if (i.indexOf("createlo") !== -1) {
                        n = a + "/N_LAB_O";
                        l = a.replace("LPPOS", "LABKO")
                    } else {
                        n = a + "/N_FAB_O";
                        l = a.replace("LPPOS", "FABKO")
                    } e.bindElement({path: n});
                    var o = r.getModel();
                    var d = r.getModel().getObject(l);
                    var g = [];
                    var u = r.getModel("prgbzc");
                    var b = u.getProperty("/");
                    for (var h = 0; h < b.results.length; h++) {
                        var I = {};
                        I.key = b.results[h].PRGBZ;
                        I.text = b.results[h].PRGBZ;
                        var A = b.results[h];
                        if (A.PRGBZ == "D") {
                            A.additionalText = this.getView().getModel("i18n").getResourceBundle().getText("DAY")
                        } else if (A.PRGBZ == "W") {
                            A.additionalText = this.getView().getModel("i18n").getResourceBundle().getText("WEEK")
                        } else if (A.PRGBZ == "M") {
                            A.additionalText = this.getView().getModel("i18n").getResourceBundle().getText("MONTH")
                        }
                        g.push(I)
                    }
                    var B = new sap.ui.core.ListItem({key: "{key}", text: "{text}", additionalText: "{additionalText}"});
                    var c = this._getPopupTableLIstItem();
                    var p = r.byId("RelItems");
                    p.bindItems(n, c);
                    var v = [];
                    var y;
                    y = r.byId("LAB_O");
                    var D = y.getItems();
                    for (var h = 0; h < D.length; h++) {
                        var V = D[h].getBindingContext().getObject();
                        if (V.PRGBZ === "D" || V.PRGBZ === "W" || V.PRGBZ === "M") {
                            var I = {
                                ETENR: V.ETENR,
                                PRGBZ: V.PRGBZ,
                                ETDAT: V.ETDAT,
                                WMENG: V.WMENG
                            };
                            v.push(I)
                        } else {
                            var I = {
                                ETENR: V.ETENR,
                                PRGBZ: "",
                                ETDAT: V.ETDAT,
                                WMENG: V.WMENG
                            };
                            v.push(I)
                        }
                    }
                    var f = [];
                    y = r.byId("FAB_O");
                    var D = y.getItems();
                    for (var h = 0; h < D.length; h++) {
                        var V = D[h].getBindingContext().getObject();
                        if (V.PRGBZ === "D" || V.PRGBZ === "W" || V.PRGBZ === "M") {
                            var I = {
                                ETENR: V.ETENR,
                                PRGBZ: V.PRGBZ,
                                ETDAT: V.ETDAT,
                                WMENG: V.WMENG
                            };
                            f.push(I)
                        } else {
                            var I = {
                                ETENR: V.ETENR,
                                PRGBZ: "",
                                ETDAT: V.ETDAT,
                                WMENG: V.WMENG
                            };
                            f.push(I)
                        }
                    }
                    var m = new sap.ui.model.json.JSONModel;
                    m.setProperty("/lab_o", v);
                    m.setProperty("/lab_b", f);
                    m.setProperty("/oLabko_o", null);
                    m.setProperty("/oLabko_b", null);
                    p.setModel(m);
                    if (i.indexOf("createlo") !== -1) {
                        p.bindItems("/lab_o", c);
                        m.setProperty("/oLabko_o", d)
                    } else {
                        p.bindItems("/lab_b", c);
                        m.setProperty("/oLabko_b", d)
                    }
                    this._setPopupFields(d, t);
                    var L = this.errorArray.find(e => e.path === s);
                    if (L === undefined) {
                        this.getView().byId("button1").setEnabled(true)
                    } else {
                        this.getView().byId("button1").setEnabled(false)
                    } e.open()
                }.bind(this))
            } else {
                var n = this._getPopupTableLIstItem();
                var l = r.byId("RelItems");
                if (i.indexOf("createlo") !== -1) 
                    l.bindItems("/lab_o", n);
                 else 
                    l.bindItems("/lab_b", n);
                
                var o = r.getBindingContext().sDeepPath;
                var d;
                var g = l.getModel();
                if (i.indexOf("createlo") !== -1) {
                    d = o.replace("LPPOS", "LABKO");
                    var u = g.getProperty("/oLabko_o");
                    if (u === null) {
                        var b = r.getModel().getObject(d);
                        g.setProperty("/oLabko_o", b);
                        u = b
                    }
                    this.byId("createDialog").bindElement({model: g, path: "/oLabko_o"})
                } else {
                    d = o.replace("LPPOS", "FABKO");
                    var u = g.getProperty("/oLabko_b");
                    if (u === null) {
                        var b = r.getModel().getObject(d);
                        g.setProperty("/oLabko_b", b);
                        u = b
                    }
                    this.byId("createDialog").bindElement({model: g, path: "/oLabko_b"})
                }
                this._setPopupFields(u, t);
                var h = this.errorArray.find(e => e.path === s);
                if (h === undefined) {
                    this.getView().byId("button1").setEnabled(true)
                } else {
                    this.getView().byId("button1").setEnabled(false)
                }
                this.byId("createDialog").open()
            }
        },
        _setPopupFields: function (e, t) {
            var a = this.getView();
            if (e !== null && e !== undefined) {
                a.byId("ABART_I").setValue(e.ABART);
                a.byId("LABNK_I").setValue(e.LABNK);
                a.byId("LFNKD_I").setValue(e.LFNKD);
                a.byId("WAGFZ_I").setValue(e.WAGFZ);
                a.byId("LIFFZ_I").setValue(e.LIFFZ);
                a.byId("ABEFZ_I").setValue(e.ABEFZ);
                a.byId("FZDIF_I").setValue(e.FZDIF);
                a.byId("LFMKD_I").setValue(e.LFMKD);
                if (e.PRSDT !== "") {
                    a.byId("PRSDT_P").setDateValue(e.PRSDT)
                }
                if (e.ABRDT !== "") {
                    a.byId("ABRDT_P").setDateValue(e.ABRDT)
                }
                if (e.ABRAB !== "") {
                    a.byId("ABRAB_P").setDateValue(e.ABRAB)
                }
                if (e.ABRBI !== "") {
                    a.byId("ABRBI_P").setDateValue(e.ABRBI)
                }
                if (e.ABHOR !== "") {
                    a.byId("ABHOR_P").setDateValue(e.ABHOR)
                }
                if (e.LFDKD !== "") {
                    a.byId("LFDKD_P").setDateValue(e.LFDKD)
                }
                a.byId("DOCNUM_I").setValue(e.DOCNUM)
            } else {
                a.byId("ABART_I").setValue("");
                a.byId("LABNK_I").setValue("");
                a.byId("LFNKD_I").setValue("");
                a.byId("WAGFZ_I").setValue("");
                a.byId("LIFFZ_I").setValue("");
                a.byId("ABEFZ_I").setValue("");
                a.byId("FZDIF_I").setValue("");
                a.byId("LFMKD_I").setValue("");
                a.byId("PRSDT_P").setDateValue(null);
                a.byId("ABRDT_P").setDateValue(null);
                a.byId("ABRAB_P").setDateValue(null);
                a.byId("ABRBI_P").setDateValue(null);
                a.byId("ABHOR_P").setDateValue(null);
                a.byId("LFDKD_P").setDateValue(null);
                a.byId("DOCNUM_I").setValue("");
                a.byId("ABART_I").setValue(t)
            }
        },
        _getPopupTableLIstItem: function () {
            return new sap.m.ColumnListItem({
                cells: [
                    new sap.m.Button(
                        {
                            icon: "sap-icon://delete",
                            press: function (e) {
                                var t = e.getSource().getBindingContext().getModel();
                                var a = t.getProperty("/");
                                var i = e.getSource().getBindingContext().getPath();
                                var r = parseInt(i.substring(i.lastIndexOf("/") + 1), 10);
                                var s = i.slice(i.indexOf("/") + 1, i.lastIndexOf("/"));
                                if (s === "lab_o") {
                                    a.lab_o.splice(r, 1);
                                    t.refresh()
                                } else if (s === "lab_b") {
                                    a.lab_b.splice(r, 1);
                                    t.refresh()
                                }
                            }
                        }
                    ),
                    new sap.m.ComboBox(
                        {
                            items: {
                                path: "prgbzc>/results/",
                                template: new sap.ui.core.ListItem(
                                    {key: "{prgbzc>PRGBZ}", text: "{prgbzc>PRGBZ}", additionalText: "{prgbzc>additionalText}"}
                                )
                            },
                            value: "{PRGBZ}",
                            enabled: true,
                            required: true,
                            showSecondaryValues: true,
                            change: function (e) {
                                var t = e.getSource().getBindingContext().getObject();
                                var a = e.getParameters();
                                var i = e.getSource().getBindingContext();
                                var r = i.sPath;
                                var s = i.getModel();
                                s.setProperty(r + "/PRGBZ", a.value);
                                s.refresh()
                            }
                        }
                    ),
                    new sap.m.DatePicker(
                        {
                            value: "{ETDAT}",
                            valueFormat: this._globalPattern,
                            displayFormat: this._globalPattern,
                            change: function (e) {
                                var t = "";
                                var a = e.getSource();
                                if (e.getParameter("valid") === false) {
                                    a.setValueState(r.Error);
                                    t = "X";
                                    this.getView().byId("button1").setEnabled(false)
                                } else {
                                    a.setValueState(r.Success);
                                    this.getView().byId("button1").setEnabled(true);
                                    t = ""
                                }
                                var i = e.getSource().getBindingContext().getObject();
                                var s = e.getParameters();
                                var n = e.getSource().getBindingContext();
                                var l = n.sPath;
                                var o = l.slice(l.indexOf("/") + 1, l.lastIndexOf("/"));
                                if (t === "X") {
                                    var d = {
                                        path: o,
                                        ETENR: i.ETENR
                                    };
                                    this.errorArray.push(d)
                                } else {
                                    var g = this.errorArray.find(e => e.ETENR === i.ETENR);
                                    var u = this.errorArray.indexOf(g);
                                    if (u > -1) {
                                        this.errorArray.splice(u, 1)
                                    }
                                }
                                var b = this.errorArray.find(e => e.path === o);
                                if (b === undefined) {
                                    this.getView().byId("button1").setEnabled(true)
                                } else {
                                    this.getView().byId("button1").setEnabled(false)
                                }
                                var h = n.getModel();
                                var I = h.getProperty(l + "/PRGBZ");
                                h.setProperty(l + "/ETDAT", s.value);
                                // there are 6 cases of date format
                                var A = "", B ="", c="";  
                                var p = "";
                                // v format with pattern yyyymmdd - EG: 19000101 
                                var v = new Date(Number("1900"), Number("01") - 1, Number("01"));
                                //var p = "01." + B + "." + c;     
                                let k1 = this._globalPattern;   
                                k1 = k1.toUpperCase();                           
                                switch(k1) {
                                    case "DD.MM.YYYY":
                                      //case 1 - DD.MM.YYYY
                                        A = s.value.slice(0, 2); //day
                                        B = s.value.slice(3, 5); //month
                                        c = s.value.slice(6, 10);// year
                                        p = "01." + B + "." + c;        
                                        v = new Date(Number(c), Number(B) - 1, Number(A));  
                                      break;
                                    case "MM/DD/YYYY":
                                      //case 2 - MM/DD/YYYY
                                        A = s.value.slice(0, 2); //month
                                        B = s.value.slice(3, 5); //day
                                        c = s.value.slice(6, 10); //year
                                        p = A + "/01" + "/" + c;  
                                        v = new Date(Number(c), Number(A) - 1, Number(B));
                                      break;
                                    case "MM-DD-YYYY":
                                    //case 3 - MM-DD-YYYY
                                        A = s.value.slice(0, 2); //month
                                        B = s.value.slice(3, 5);
                                        c = s.value.slice(6, 10);
                                        p = A + "-01" + "-" + c;
                                        v = new Date(Number(c), Number(A) - 1, Number(B));  
                                        break;
                                    case "YYYY.MM.DD":
                                            //case 4 - YYYY.MM.DD
                                            A = s.value.slice(0, 2); //year
                                            B = s.value.slice(3, 5); // month
                                            c = s.value.slice(6, 10); //dd
                                            p = A + "." + B + ".01";  
                                            v = new Date(Number(A), Number(B) - 1, Number(c));
                                        break;
                                    case "YYYY/MM/DD":
                                        //case 5 - YYYY/MM/DD
                                            A = s.value.slice(0, 2);
                                            B = s.value.slice(3, 5);
                                            c = s.value.slice(6, 10);
                                            p = A + "/" + B + "/01"; 
                                            v = new Date(Number(A), Number(B) - 1, Number(c));
                                        break;
                                    case "YYYY-MM-DD":
                                        //case 6 - YYYY-MM-DD
                                            A = s.value.slice(0, 2);
                                            B = s.value.slice(3, 5);
                                            c = s.value.slice(6, 10);
                                            p = A + "-" + B + "-01"; 
                                            v = new Date(Number(A), Number(B) - 1, Number(c));
                                        break;                          
                                    default:
                                      // code block
                                  }     
                                           
                                if (I === "M") {                                                                     
                                    h.setProperty(l + "/ETDAT", p);
                                    h.refresh()
                                } else if (I === "W") {   
                                    //var v = new Date(Number(c), Number(B) - 1, Number(A));  

                                    var A = v.getDay() || 7;
                                    if (A !== 1) 
                                        v.setHours(-24 * (A - 1));

                                    var y = "";
                                   
                                    switch(k1) {
                                        case "DD.MM.YYYY":
                                          //case 1 - DD.MM.YYYY
                                            y = [
                                                v.getDate(),
                                                v.getMonth() + 1,
                                                v.getFullYear()
                                            ].join(".");
                                          break;
                                        case "MM/DD/YYYY":
                                          //case 2 - MM/DD/YYYY
                                          y = [                                           
                                            v.getMonth() + 1,
                                            v.getDate(),
                                            v.getFullYear()
                                            ].join("/");
                                          break;
                                        case "MM-DD-YYYY":
                                        //case 3 - MM-DD-YYYY
                                            y = [
                                                v.getMonth() + 1,
                                                v.getDate(),                                             
                                                v.getFullYear()
                                            ].join("-");
                                            break;
                                        case "YYYY.MM.DD":
                                                //case 4 - YYYY.MM.DD
                                                y = [
                                                    v.getFullYear(),
                                                    v.getMonth() + 1,  
                                                    v.getDate()                                                                                                  
                                                ].join(".");
                                            break;
                                        case "YYYY/MM/DD":
                                            //case 5 - YYYY/MM/DD
                                            y = [
                                                v.getFullYear(),
                                                v.getMonth() + 1,  
                                                v.getDate()                                                                                                  
                                            ].join("/");   
                                            break;
                                        case "YYYY-MM-DD":
                                            //case 6 - YYYY-MM-DD
                                            y = [
                                                v.getFullYear(),
                                                v.getMonth() + 1,  
                                                v.getDate()                                                                                                  
                                            ].join("-");
                                            break;                          
                                        default:
                                          // code block
                                      }   
                                    h.setProperty(l + "/ETDAT", y);
                                    h.refresh()
                                }
                            }.bind(this)
                        }
                    ),
                    new sap.m.Input(
                        {
                            value: "{path:'WMENG', type: 'sap.ui.model.type.Integer'}",
                            change: function (e) {
                                var t = e.getSource().getBindingContext().getObject();
                                var a = e.getParameters();
                                var i = e.getSource().getBindingContext();
                                var r = i.sPath;
                                var s = i.getModel();
                                s.setProperty(r + "/WMENG", a.value);
                                s.refresh()
                            }
                        }
                    )
                ]
            })
        },
        onCreate: function (e) {
            var t = this.getView();
            var a = this.getView().getModel();
            var i = {};
            a.setHeaders({"Access-Control-Allow-Origin": "*", "Content-Type": "application/json"});
            var r;
            var s = this.getView().getBindingContext();
            var l = s.sDeepPath;
            var o = t.getModel().getObject(l);
            var d = "/LPKPFCollection('" + o.VBELN + "')";
            var g = t.getModel().getObject(d);
            var u = {};
            var b = {};
            b.results = [];
            var h = {};
            var I = {};
            I.results = [];
            var A;
            u.VBELN = o.VBELN;
            u.POSNR = o.POSNR;
            u.TXT_VBELN = "";
            u.AUART = g.AUART;
            u.KUNNR = g.KUNNR;
            u.TXTAG = "";
            u.KUNWE = g.KUNWE;
            u.TXTWE = "";
            u.BSTKD = g.BSTKD;
            u.IHREZ = "";
            u.KTEXT = g.KTEXT;
            u.LIFSK = g.LIFSK;
            u.FAKSK = g.FAKSK;
            u.ZTERM = "";
            u.INCO1 = "";
            u.INCO2 = "";
            u.AUGRU = "";
            u.VKORG = "";
            u.VTWEG = "";
            u.SPART = "";
            u.ABLAD = g.ABLAD;
            u.EMPST = g.EMPST;
            u.ABRVW = g.ABRVW;
            u.KZAZU = "";
            u.VSART = "";
            u.PSTYV = "";
            u.MATNR = "";
            u.KDMAT = o.KDMAT;
            u.WERKS = o.WERKS;
            u.VSTEL = o.VSTEL;
            u.ROUTE = o.ROUTE;
            u.VKAUS = "";
            u.ABGRU = "";
            u.LABKY = "";
            u.LABSG = "";
            u.FABSG = "";
            u.MEINS = o.MEINS;
            u.ABART = t.byId("ABART_I").getValue();
            u.LABNK = t.byId("LABNK_I").getValue();
            var B;
            u.LABNK = u.LABNK.replace(/ /g, "");
            if (u.LABNK === "") {
                t.byId("LABNK_I").setValueState(sap.ui.core.ValueState.Error);
                B = this.getView().getModel("i18n").getResourceBundle().getText("LABNK_MISSING");
                n.warning(B)
            } else {
                t.byId("LABNK_I").setValueState(sap.ui.core.ValueState.None)
            } u.ABRDT = t.byId("ABRDT_P").getDateValue();
            if (u.ABRDT === null) {
                t.byId("ABRDT_P").setValueState(sap.ui.core.ValueState.Error);
                B = this.getView().getModel("i18n").getResourceBundle().getText("ABRDT_MISSING");
                n.warning(B)
            } else {
                t.byId("ABRDT_P").setValueState(sap.ui.core.ValueState.None)
            }
            if (u.ABRDT !== null && u.LABNK !== "") {
                u.ABRDT.setHours(12, 0, 0, 0);
                u.ABRAB = t.byId("ABRAB_P").getDateValue();
                if (u.ABRAB !== null) 
                    u.ABRAB.setHours(12, 0, 0, 0);
                
                u.ABRBI = t.byId("ABRBI_P").getDateValue();
                if (u.ABRBI !== null) 
                    u.ABRBI.setHours(12, 0, 0, 0);
                
                u.LFDKD = t.byId("LFDKD_P").getDateValue();
                if (u.LFDKD !== null) 
                    u.LFDKD.setHours(12, 0, 0, 0);
                
                u.ABHOR = t.byId("ABHOR_P").getDateValue();
                if (u.ABHOR !== null) 
                    u.ABHOR.setHours(12, 0, 0, 0);
                
                u.LABNK = t.byId("LABNK_I").getValue();
                u.LFMKD = t.byId("LFMKD_I").getValue();
                if (u.LFMKD === "") {
                    u.LFMKD = "0"
                }
                u.WAGFZ = t.byId("WAGFZ_I").getValue();
                if (u.WAGFZ === "") {
                    u.WAGFZ = "0"
                }
                u.LIFFZ = t.byId("LIFFZ_I").getValue();
                if (u.LIFFZ === "") {
                    u.LIFFZ = "0"
                }
                u.ABEFZ = t.byId("ABEFZ_I").getValue();
                if (u.ABEFZ === "") {
                    u.ABEFZ = "0"
                }
                u.FZDIF = t.byId("FZDIF_I").getValue();
                if (u.FZDIF === "") {
                    u.FZDIF = "0"
                }
                u.DOCNUM = t.byId("DOCNUM_I").getValue();
                u.VBRST = "";
                u.LFNKD = t.byId("LFNKD_I").getValue();
                u.UMVKZ = "0";
                u.UMVKN = "0";
                u.USR01 = "";
                u.USR02 = "";
                u.USR03 = "";
                u.USR04 = "";
                u.USR05 = "";
                var c = "";
                switch (this.whichButtonPressed) {
                    case "lab_o": c = "ADDAT_O";
                        break;
                    case "lab_b": c = "ADDAT_B";
                        break
                }
                var p = this.getView().getModel(c);
                if (! p) {
                    var v = t.byId(c).getItems();
                    for (var y = 0; y < v.length; y++) {
                        var D = v[y].getBindingContext().getObject();
                        var V = {};
                        V.ABART = "1";
                        V.TXQLF = D.TXQLF;
                        V.VALUE = D.VALUE;
                        I.results.push(V)
                    }
                } else {
                    var v = p.getProperty("/");
                    for (var y = 0; y < v.length; y++) {
                        var V = {};
                        V.ABART = "1";
                        V.TXQLF = v[y].TXQLF;
                        V.VALUE = v[y].VALUE;
                        I.results.push(V)
                    }
                }
                var f = t.byId("RelItems").getItems();
                var m = "";
                var L = "";
                var P = "";
                for (var y = 0; y < f.length; y++) {
                    var D = f[y].getBindingContext().getObject();
                    var _ = {};
                    _.VBELN = o.VBELN;
                    _.POSNR = o.POSNR;
                    _.ABART = "1";
                    _.PRGBZ = D.PRGBZ;
                    if (D.PRGBZ === "") {
                        m = "X"
                    } else {
                        _.PRGBZ = D.PRGBZ
                    }
                    if (D.ETDAT === "") {
                        m = "X"
                    } else {
                        _.ETDAT = D.ETDAT
                    }
                    if (D.WMENG === "") {
                        m = "X"
                    } else if (D.WMENG < 0) {
                        P = "X"
                    } else {
                        _.WMENG = D.WMENG;
                        if (_.WMENG === 0) {
                            _.WMENG = "0"
                        }
                    } _.VRKME = "";
                    b.results.push(_)
                }
                u.ET = b;
                u.AD = I;
                if (m !== "X" && L !== "X" && P !== "X") {
                    a.create("/IDOC_LPCollection", u, {
                        success: jQuery.proxy(function (e, t) {
                            var a = "IDoc " + e.DOCNUM;
                            n.information(a)
                        }, this),
                        error: jQuery.proxy(function (e, t) {
                            n.error("error")
                        }, this)
                    });
                    this.byId("CREATE").close()
                } else {
                    if (m === "X") {
                        var B = this.getView().getModel("i18n").getResourceBundle().getText("MISSING");
                        n.warning(B)
                    }
                    if (L === "X") {
                        var B = this.getView().getModel("i18n").getResourceBundle().getText("WRONG_DATE");
                        n.warning(B)
                    }
                    if (P === "X") {
                        var B = this.getView().getModel("i18n").getResourceBundle().getText("QUAN_BELOW_ZERO");
                        n.warning(B)
                    }
                }
            } else {}
        },
        onClose: function (e) {
            this.byId("CREATE").close()
        },
        onCloseDialogCreate: function (e) {
            var t = this.getView();
            var a = t.byId("RelItems").getModel().getProperty(this._bindElementPath);
            if (a !== undefined) {
                a.ABART = t.byId("ABART_I").getValue();
                a.LABNK = t.byId("LABNK_I").getValue();
                a.LFNKD = t.byId("LFNKD_I").getValue();
                a.WAGFZ = t.byId("WAGFZ_I").getValue();
                a.LIFFZ = t.byId("LIFFZ_I").getValue();
                a.ABEFZ = t.byId("ABEFZ_I").getValue();
                a.FZDIF = t.byId("FZDIF_I").getValue();
                a.LFMKD = t.byId("LFMKD_I").getValue();
                a.PRSDT = t.byId("PRSDT_P").getDateValue();
                a.ABRDT = t.byId("ABRDT_P").getDateValue();
                a.ABRAB = t.byId("ABRAB_P").getDateValue();
                a.ABRBI = t.byId("ABRBI_P").getDateValue();
                a.ABHOR = t.byId("ABHOR_P").getDateValue();
                a.LFDKD = t.byId("LFDKD_P").getDateValue();
                a.DOCNUM = t.byId("DOCNUM_I").getValue()
            } else {
                if (t.byId("LABNK_I").getValue().trim() !== "" || t.byId("PRSDT_P").getDateValue() !== null || t.byId("ABRDT_P").getDateValue() !== null || t.byId("ABRAB_P").getDateValue() !== null || t.byId("ABRBI_P").getDateValue() !== null || t.byId("LFDKD_P").getDateValue() !== null || t.byId("LFNKD_I").getValue().trim() !== "" || t.byId("LFMKD_I").getValue().trim() !== "" || t.byId("ABEFZ_I").getValue().trim() !== "") {
                    var i = {};
                    i.ABART = t.byId("ABART_I").getValue();
                    i.LABNK = t.byId("LABNK_I").getValue();
                    i.ABEFZ = t.byId("ABEFZ_I").getValue();
                    i.LFNKD = t.byId("LFNKD_I").getValue();
                    i.LFMKD = t.byId("LFMKD_I").getValue();
                    i.PRSDT = t.byId("PRSDT_P").getDateValue();
                    i.ABRDT = t.byId("ABRDT_P").getDateValue();
                    i.ABRAB = t.byId("ABRAB_P").getDateValue();
                    i.ABRBI = t.byId("ABRBI_P").getDateValue();
                    i.ABHOR = t.byId("ABHOR_P").getDateValue();
                    i.LFDKD = t.byId("LFDKD_P").getDateValue();
                    if (this._bindElementPath.indexOf("oLabko_b") === -1) {
                        t.byId("RelItems").getModel().getData().oLabko_o = i
                    } else {
                        t.byId("RelItems").getModel().getData().oLabko_b = i
                    } t.byId("RelItems").getModel().refresh(true)
                }
            }
            this.byId("createDialog").close()
        },
        onAdd: function (e) {
            var t = this.getView().getBindingContext();
            var a = t.sDeepPath;
            var i = this.getView();
            var r = i.getModel();
            r.setSizeLimit(1e4);
            var s = i.byId("RelItems").getItems();
            var n = "0000";
            for (var l = 0; l < s.length; l++) {
                var o = s[l].getBindingContext().getObject();
                if (o.ETENR > n) 
                    n = o.ETENR
                
            }
            var d = Number(n) + 1;
            var g = i.byId("RelItems");
            var u = g.getModel();
            u.setSizeLimit(1e4);
            var b = d.toString();
            var h = {
                ETENR: b,
                PRGBZ: "D",
                ETDAT: "",
                WMENG: 0
            };
            var I = g.getBinding("items").oModel;
            var A = g.getBinding("items").sPath;
            var B = I.getProperty(A);
            B.push(h);
            I.setProperty(A, B)
        },
        onAddatAdd: function (e) {
            var t = this.getView();
            var a = this.getView().getBindingContext();
            var i = a.sDeepPath;
            var r = t.getModel();
            var s = t.byId("A_LO_Items").getItems();
            var n = [];
            var l = t.getModel("txqlf");
            var o = l.getProperty("/");
            for (var d = 0; d < o.results.length; d++) {
                var g = {};
                g.key = o.results[d].TXQLF;
                g.text = o.results[d].TXQLF;
                n.push(g)
            }
            var u = new sap.m.ColumnListItem({
                cells: [
                    new sap.m.ComboBox(
                        {
                            items: {
                                path: "txqlf>/results/",
                                template: new sap.ui.core.ListItem(
                                    {key: "{txqlf>TXQLF}", text: "{txqlf>TXQLF}", additionalText: "{txqlf>DESCR}"}
                                )
                            },
                            value: "{TXQLF}",
                            enabled: true,
                            showSecondaryValues: true,
                            change: function (e) {
                                var t = e.getSource().getBindingContext().getObject();
                                var a = e.getParameters();
                                var i = e.getSource().getBindingContext();
                                var r = i.sPath;
                                var s = i.getModel();
                                s.setProperty(r + "/TXQLF", a.value)
                            }
                        }
                    ),
                    new sap.m.Input(
                        {
                            value: "{VALUE}",
                            change: function (e) {
                                var t = e.getSource().getBindingContext().getObject();
                                var a = e.getParameters();
                                var i = e.getSource().getBindingContext();
                                var r = i.sPath;
                                var s = i.getModel();
                                s.setProperty(r + "/VALUE", a.value)
                            }
                        }
                    )
                ]
            });
            var b = t.byId("A_LO_Items");
            var h = b.getModel();
            var g = {
                ABART: "1",
                TXQLF: "",
                VALUE: ""
            };
            var I = h.getData();
            I.push(g);
            h.setData(I);
            b.bindItems("/", u)
        },
        getAddatTable: function () {
            var e = new sap.m.ColumnListItem({
                cells: [
                    new sap.m.ComboBox(
                        {
                            items: {
                                path: "txqlf>/results/",
                                template: new sap.ui.core.ListItem(
                                    {key: "{txqlf>TXQLF}", text: "{txqlf>TXQLF}", additionalText: "{txqlf>DESCR}"}
                                )
                            },
                            value: "{TXQLF}",
                            enabled: true,
                            showSecondaryValues: true,
                            change: function (e) {},
                            selectionChange: function (t) {
                                var a = t.getSource().getBindingContext().getObject();
                                var i = t.getParameters();
                                var r = t.getSource().getBindingContext();
                                var s = r.sPath;
                                var n = r.getModel();
                                var l = t.getParameter("selectedItem").getKey();
                                n.setProperty(s + "/TXQLF", i.selectedItem.getKey());
                                n.refresh();
                                var o = this.getView().byId("A_LO_Items");
                                var n = oView.getModel(this.whichAddatButtonPressed);
                                o.setModel(n);
                                o.bindItems("/", e)
                            }
                        }
                    ),
                    new sap.m.Input(
                        {value: "{VALUE}", change: function (e) {}}
                    )
                ]
            });
            return e
        }
    })
});
