{
    "translatorID": "7fa1b423-66cf-4af9-af8e-1d1986578a1a",
    "label": "Công Luận",
    "creator": "",
    "target": "^https?://congluan\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-05 10:38:15"
}

function detectWeb(doc, url) {
    const metaArticlePublishedTimeContent = attr(doc, 'meta[name="article:published_time"]', 'content').trim();

    if (metaArticlePublishedTimeContent) {
        return 'newspaperArticle';
    }

    return false;
}

function doWeb(doc, url) {
    const translator = Zotero.loadTranslator('web');

    // Embedded Metadata
    translator.setTranslator('951c027d-74ac-47d4-a107-9c3069ab7b48');
    translator.setDocument(doc);

    translator.setHandler('itemDone', (obj, item) => {
        item.itemType = detectWeb(doc, url);

        item.creators = [];
        const rawAuthorsText = doc.querySelector('.sc-longform-header-author.block-sc-author');
        if (rawAuthorsText) {
            const rawAuthors = rawAuthorsText.textContent.trim()
                .split(/,| - |–| và | and /i);
            for (const rawAuthor of rawAuthors) {
                const cleanedRawAuthor = rawAuthor
                    .replace(/\(.*?\)/g, '')
                    .replace(/[^\x20-\x7E\u00A0-\u1EF9]/g, '')
                    .replace(/Ảnh:/g, '')
                    .trim();
                const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Công Luận';

        item.complete();
    });

    translator.getTranslatorObject((trans) => {
        trans.doWeb(doc, url);
    });
}

/** BEGIN TEST CASES **/
var testCases = [
    {
        "type": "web",
        "url": "https://congluan.vn/trao-giai-cuoc-thi-viet-gia-dinh-hoc-tap-ton-vinh-gia-tri-tri-thuc-va-truyen-thong-hieu-hoc-10297316.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phan Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Sơn Hải",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Gia đình học tập",
                        "type": 1
                    },
                    {
                        "tag": "trao giải",
                        "type": 1
                    }
                ],
                "title": "Trao giải cuộc thi viết 'Gia đình học tập': Tôn vinh giá trị tri thức và truyền thống hiếu học",
                "publicationTitle": "Công Luận",
                "section": "Nghề báo",
                "date": "2025-07-02",
                "url": "https://congluan.vn/trao-giai-cuoc-thi-viet-gia-dinh-hoc-tap-ton-vinh-gia-tri-tri-thuc-va-truyen-thong-hieu-hoc-10297316.html",
                "abstractNote": "(CLO) Sáng 2/7, tại Hà Nội, Tạp chí Công dân và Khuyến học tổ chức Lễ tổng kết và trao giải Cuộc thi viết \"Gia đình học tập\".",
                "language": "vi",
                "libraryCatalog": "congluan.vn",
                "shortTitle": "Trao giải cuộc thi viết 'Gia đình học tập'"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congluan.vn/bao-the-gioi-va-viet-nam-bat-tay-chien-luoc-voi-the-colombo-times-diem-nhan-moi-trong-hop-tac-bao-chi-quoc-te-10297319.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hà Vân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Báo Thế giới và Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Báo Thế giới và Việt Nam 'bắt tay chiến lược' với The Colombo Times - điểm nhấn mới trong hợp tác báo chí quốc tế",
                "publicationTitle": "Công Luận",
                "section": "Nghề báo",
                "date": "2025-07-02",
                "url": "https://congluan.vn/bao-the-gioi-va-viet-nam-bat-tay-chien-luoc-voi-the-colombo-times-diem-nhan-moi-trong-hop-tac-bao-chi-quoc-te-10297319.html",
                "abstractNote": "(CLO) Vừa qua, lễ ký kết biên bản ghi nhớ (MoU) giữa Báo Thế giới và Việt Nam với The Colombo Times đã diễn ra theo hình thức trực tuyến. Thứ trưởng Ngoại giao Lê Thị Thu Hằng tham dự tại điểm cầu Hà Nội.",
                "language": "vi",
                "libraryCatalog": "congluan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congluan.vn/tay-bac-nang-cao-gia-tri-nong-san-bang-hop-tac-va-lien-ket-chuoi-10297202.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trung Nguyễn",
                        "creatorType": "author"
                    },
                    {
                        "name": "Btc",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nông lâm sản",
                        "type": 1
                    },
                    {
                        "tag": "Tây Bắc",
                        "type": 1
                    },
                    {
                        "tag": "TP Sơn La",
                        "type": 1
                    }
                ],
                "title": "Tây Bắc nâng cao giá trị nông sản bằng hợp tác và liên kết chuỗi",
                "publicationTitle": "Công Luận",
                "section": "Nghề báo",
                "date": "2025-07-01",
                "url": "https://congluan.vn/tay-bac-nang-cao-gia-tri-nong-san-bang-hop-tac-va-lien-ket-chuoi-10297202.html",
                "abstractNote": "(CLO) Chiều 1/7 tại TP Sơn La, Báo Nông nghiệp và Môi trường phối hợp với Hội Làm vườn Việt Nam; Cục Chất lượng, Chế biến và Phát triển thị trường; Sở Nông nghiệp và Môi trường Sơn La... tổ chức Diễn đàn “Kết nối sản xuất và thương mại nông lâm sản các tỉnh Tây Bắc”.",
                "language": "vi",
                "libraryCatalog": "congluan.vn"
            }
        ]
    }
]
/** END TEST CASES **/
