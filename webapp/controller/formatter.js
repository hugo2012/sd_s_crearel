sap.ui.define([], function () {
    "use strict";
    return {
        currencyValue: function (e) {
            if (! e) {
                return ""
            }
            return parseFloat(e).toFixed(2)
        },
        dateFormatter: function (e) {
            if (e) {
                var t = sap.ui.core.format.DateFormat.getDateTimeInstance({pattern: "dd.MM.yyyy"});
                return t.format(new Date(e))
            } else {
                return e
            }
        },
        dateFormatterUserPrf: function (e) {
            if (e) {
                let a = sap.ui.getCore().getConfiguration().getFormatSettings().getDatePattern("medium");
                var t = sap.ui.core.format.DateFormat.getDateTimeInstance({pattern: a });
                return t.format(new Date(e))
            } else {
                return e
            }
        },
        numFormatter: function (e) {
            if (e) {
                return e
            } else {
                return e
            }
        },
        boolFormatter: function (e) {
            if (e) {
                return true
            } else {
                return false
            }
        }
    }
});
