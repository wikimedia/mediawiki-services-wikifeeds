'use strict';

const assert = require('../utils/assert');
const PICTURED_REGEX = require('../../etc/pictured-regex');

describe('pictured-regex-unit', () => {

    // For each language: a list of snippets containing the "(pictured)"
    // parenthetical, paired with the expected result after stripping it.
    const cases = {
        ar: [
            { input: 'حقيقة مثيرة (في الصورة) عن الموضوع.', expected: 'حقيقة مثيرة عن الموضوع.' }
        ],
        cs: [
            { input: 'Fakt (na obrázku) o tématu.', expected: 'Fakt o tématu.' },
            { input: 'Fakt (na obrázku vpravo) o tématu.', expected: 'Fakt o tématu.' }
        ],
        da: [
            { input: 'En kendsgerning (på billedet) om emnet.', expected: 'En kendsgerning om emnet.' }
        ],
        de: [
            { input: 'Eine Tatsache (Bild) über das Thema.', expected: 'Eine Tatsache über das Thema.' },
            { input: 'Eine Tatsache (im Bild) über das Thema.', expected: 'Eine Tatsache über das Thema.' },
            { input: 'Eine Tatsache (Bild rechts) über das Thema.', expected: 'Eine Tatsache über das Thema.' }
        ],
        en: [
            { input: 'A fact (pictured) about the subject.', expected: 'A fact about the subject.' },
            { input: 'A fact (pictured right) about the subject.', expected: 'A fact about the subject.' },
            { input: 'A fact (Pictured) about the subject.', expected: 'A fact about the subject.' }
        ],
        fr: [
            { input: 'Un fait (tableau) sur le sujet.', expected: 'Un fait sur le sujet.' },
            { input: 'Un fait (voir le tableau) sur le sujet.', expected: 'Un fait sur le sujet.' }
        ],
        hi: [
            { input: 'एक तथ्य (चित्रित) विषय के बारे में।', expected: 'एक तथ्य विषय के बारे में।' }
        ],
        id: [
            { input: 'Sebuah fakta (gambar) tentang topik.', expected: 'Sebuah fakta tentang topik.' },
            { input: 'Sebuah fakta (dalam gambar) tentang topik.', expected: 'Sebuah fakta tentang topik.' }
        ],
        it: [
            { input: 'Un fatto (raffigurato) sul soggetto.', expected: 'Un fatto sul soggetto.' },
            { input: 'Un fatto (raffigurato a destra) sul soggetto.', expected: 'Un fatto sul soggetto.' }
        ],
        ko: [
            { input: '주제에 관한 사실 (사진) 입니다.', expected: '주제에 관한 사실 입니다.' },
            { input: '주제에 관한 사실 (오른쪽 사진) 입니다.', expected: '주제에 관한 사실 입니다.' }
        ],
        no: [
            { input: 'Et faktum (på bildet) om emnet.', expected: 'Et faktum om emnet.' }
        ],
        pl: [
            { input: 'Fakt (na zdjęciu) o temacie.', expected: 'Fakt o temacie.' },
            { input: 'Fakt (na zdjęciu po prawej) o temacie.', expected: 'Fakt o temacie.' }
        ],
        pt: [
            { input: 'Um fato (imagem) sobre o assunto.', expected: 'Um fato sobre o assunto.' },
            { input: 'Um fato (na imagem) sobre o assunto.', expected: 'Um fato sobre o assunto.' }
        ],
        ro: [
            { input: 'Un fapt (în foto) despre subiect.', expected: 'Un fapt despre subiect.' },
            { input: 'Un fapt (foto) despre subiect.', expected: 'Un fapt despre subiect.' }
        ],
        ru: [
            { input: 'Факт (на иллюстрации) о предмете.', expected: 'Факт о предмете.' },
            { input: 'Факт (на илл.) о предмете.', expected: 'Факт о предмете.' }
        ],
        sv: [
            { input: 'Ett faktum (se bild) om ämnet.', expected: 'Ett faktum om ämnet.' }
        ],
        uk: [
            { input: 'Факт (на зображенні) про предмет.', expected: 'Факт про предмет.' }
        ],
        zh: [
            { input: '關於主題的事實(圖)。', expected: '關於主題的事實。' },
            { input: '關於主題的事實 (右圖)。', expected: '關於主題的事實。' },
            { input: '關於主題的事實（圖）。', expected: '關於主題的事實。' },
            { input: '关于主题的事实（图）。', expected: '关于主题的事实。' },
            { input: '关于主题的事实(右图)。', expected: '关于主题的事实。' }
        ]
    };

    // Every language defined in the module must be exercised by a test case,
    // so new languages don't silently go untested.
    it('every language regex has at least one test case', () => {
        assert.deepEqual(Object.keys(PICTURED_REGEX).sort(), Object.keys(cases).sort());
    });

    Object.keys(cases).forEach((lang) => {
        const regex = PICTURED_REGEX[lang];

        it(`${lang}: is a RegExp`, () => {
            assert.ok(regex instanceof RegExp, 'expected a RegExp');
        });

        cases[lang].forEach(({ input, expected }) => {
            it(`${lang}: strips "(pictured)" from "${input}"`, () => {
                assert.deepEqual(input.replace(regex, ''), expected);
            });
        });

        it(`${lang}: leaves text without a "(pictured)" parenthetical untouched`, () => {
            const plain = 'A snippet with no image reference.';
            assert.deepEqual(plain.replace(regex, ''), plain);
        });
    });
});
