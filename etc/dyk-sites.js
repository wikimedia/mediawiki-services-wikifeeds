/* eslint no-underscore-dangle: 0 */
'use strict';

class DykSite {
    constructor(title, dykSelectorAll) {
        this._title = title;
        this._dykSelectorAll = dykSelectorAll;
    }

    get title() {
        return this._title;
    }

    get dykSelectorAll() {
        return this._dykSelectorAll;
    }
}

module.exports = {
    ar: new DykSite('ويكيبيديا:هل تعلم', 'section > ul > li'),
    bg: new DykSite('Уикипедия:Последни_попълнения', 'section[data-mw-section-id="1"] > ul > li'),
    cs: new DykSite('Wikipedie:Zajímavosti', 'section[data-mw-section-id="1"] > ul > li'),
    da: new DykSite('Skabelon:Vidste_du_at...', 'section > ul > li'),
    de: new DykSite('Wikipedia:Hauptseite/Schon_gewusst', 'ul > li'),
    el: new DykSite('Πύλη:Κύρια/Γνωρίζετε_ότι...', 'section ul > li'),
    en: new DykSite('Template:Did_you_know', 'section > ul > li'),
    fi: new DykSite('Wikipedia:Tiesitkö,_että...', 'section[data-mw-section-id="0"] ul > li'),
    fr: new DykSite('Wikipédia:Le_saviez-vous_?', 'section:last-of-type ul > li'),
    he: new DykSite('ויקיפדיה:הידעת?', 'td > p'),
    hi: new DykSite('साँचा:क्या_आप_जानते_हैं', 'div > ul > li'),
    hu: new DykSite('Sablon:Kezdőlap_érdekességei', 'section > ul > li'),
    id: new DykSite('Wikipedia:Tahukah_Anda', 'section > ul > li'),
    it: new DykSite('Wikipedia:Lo_sapevi_che', 'section > p:nth-of-type(2)'),
    ja: new DykSite('Template:新しい記事', 'section > ul > li'),
    ko: new DykSite('위키백과:알고_계십니까', 'blockquote > ul > li'),
    nl: new DykSite('Wikipedia:Wist_je_dat', 'div.overzichten-lijsten > div:nth-of-type(2) ul > li'),
    no: new DykSite('Mal:Nye', 'section[data-mw-section-id="0"] > ul > li'),
    pl: new DykSite('Wikiprojekt:Czy_wiesz/ekspozycje', 'section > div:nth-of-type(3) p:not(:first-child)'),
    pt: new DykSite('Predefinição:Sabia_que', 'section > p:not(.mw-empty-elt)'),
    ro: new DykSite('Format:Știați_că', 'section > ul > li'),
    ru: new DykSite('Шаблон:Знаете_ли_вы', 'section > ul > li'),
    sr: new DykSite('Шаблон:Да_ли_сте_знали', 'section > ul > li'),
    sv: new DykSite('Wikipedia:Visste_du_att...', 'section[data-mw-section-id="2"] ul > li'),
    th: new DykSite('วิกิพีเดีย:รู้ไหมว่า', 'section[data-mw-section-id="1"] > ul > li'),
    tr: new DykSite('Anasayfa', 'tr:nth-of-type(4) > td > ul > li'),
    uk: new DykSite('Шаблон:Чи_знаєте_ви,_що', 'section > ul > li'),
    vi: new DykSite('Wikipedia:Bạn_có_biết', 'div[data-x-id="main-did-you-know"] ul > li'),
    zh: new DykSite('Wikipedia:新条目推荐', 'section > ul > li')
};
