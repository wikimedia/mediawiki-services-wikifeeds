'use strict';

/**
 * Regular expressions for stripping "(pictured)"-style parentheticals from feed
 * snippets, keyed by Wikipedia language code. These parentheticals refer to an
 * image associated with the snippet; since we display only the text of the
 * snippet (Did You Know, In The News) and not the image, we strip them away.
 *
 * @type {Object.<string, RegExp>} Map of Wikipedia language codes to regexes
 */
module.exports = {
    ar: /\s*\(في الصورة\)/i,
    cs: /\s*\([^)]*na[^)]*obrázku[^)]*\)/i,
    da: /\s*\([^)]*billedet[^)]*\)/i,
    de: /\s*\([^)]*Bild[^)]*\)/i,
    en: /\s*\([^)]*picture[^)]*\)/i,
    fr: /\s*\([^)]*tableau[^)]*\)/i,
    id: /\s*\([^)]*gambar[^)]*\)/i,
    it: /\s*\([^)]*raffigurato[^)]*\)/i,
    ko: /\s*\([^)]*사진[^)]*\)/i,
    hi: /\s*\([^)]*चित्रित[^)]*\)/i,
    no: /\s*\([^)]*bildet[^)]*\)/i,
    pl: /\s*\([^)]*na[^)]*zdjęciu[^)]*\)/i,
    pt: /\s*\([^)]*imagem[^)]*\)/i,
    ro: /\s*\([^)]*foto[^)]*\)/i,
    ru: /\s*\([^)]*на[^)]*илл[^)]*\)/i,
    sv: /\s*\([^)]*se[^)]*bild[^)]*\)/i,
    uk: /\s*\([^)]*на[^)]*зобр[^)]*\)/i,
    zh: /\s*[(（][^)）]*[圖图][^)）]*[)）]/i
};
