/*
Copyright 2019 Franklin Orellana

This file is part of DiffViewer.

Released under the MIT License. See the LICENSE file for details. */
export default class i18n {
    static selectLang() {
        var language = window.navigator.languages[0];
        console.log(language);
        if (i18n.langs[language])
            i18n.msg = i18n.langs[language];
        else if (i18n.langs[language.substr(0, 2)])
            i18n.msg = i18n.langs[language.substr(0, 2)];
        else
            i18n.msg = i18n.langs['en'];
    }
}
i18n.langs = {};
