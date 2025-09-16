{
    "translatorID": "0521f9fc-2b02-4979-a3c2-f07ef4a02ef2",
    "label": "RFA tiếng Việt",
    "creator": "",
    "target": "^https?://(www\\.)?rfa\\.org/vietnamese/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-08 17:16:23"
}

function detectWeb(doc, url) {
    const contentType = attr(doc, 'meta[property="og:type"]', 'content');

    if (contentType === 'article') {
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
        const rawAuthorsText = text(doc, '.b-byline__names')
            .replace(/Bình luận của.+?(\p{Lu}.+$)/u, '$1');
        const rawAuthors = [rawAuthorsText];
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.publicationTitle = 'RFA tiếng Việt';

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
        "url": "https://www.rfa.org/vietnamese/trong-nuoc/2025/09/08/vietnam-kinh-te-2025-thue/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trường Sơn",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Ngân hàng Thế giới giảm dự báo tăng trưởng của Việt Nam, còn Chính phủ lại nâng lên",
                "publicationTitle": "RFA tiếng Việt",
                "url": "https://www.rfa.org/vietnamese/trong-nuoc/2025/09/08/vietnam-kinh-te-2025-thue/",
                "abstractNote": "Chính phủ đang bất chấp lạm phát để đạt được mục tiêu tăng trưởng.",
                "date": "2025-09-08",
                "language": "vi",
                "libraryCatalog": "www.rfa.org"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.rfa.org/vietnamese/thoi-su/2025/03/26/to-lam-kinh-te-tu-nhan-cong/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Dư Lan",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tổng Bí thư Tô Lâm phá bỏ thành trì cuối cùng của chủ nghĩa cộng sản",
                "publicationTitle": "RFA tiếng Việt",
                "url": "https://www.rfa.org/vietnamese/thoi-su/2025/03/26/to-lam-kinh-te-tu-nhan-cong/",
                "abstractNote": "Kinh tế nhà nước là nền tảng cuối cùng của Chủ nghĩa Cộng sản.",
                "date": "2025-03-26",
                "language": "vi",
                "libraryCatalog": "www.rfa.org"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.rfa.org/vietnamese/binh-luan/2025/08/28/to-lam-cai-cach-chinh-tri-viet-nam/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nam Việt",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Bình luận: Vén bức màn cải cách của Tô Lâm",
                "publicationTitle": "RFA tiếng Việt",
                "url": "https://www.rfa.org/vietnamese/binh-luan/2025/08/28/to-lam-cai-cach-chinh-tri-viet-nam/",
                "abstractNote": "Những cải cách này có thể gọi là “cải cách màu”, đầy màu sắc mà không hề có nội dung thật sự.",
                "date": "2025-08-28",
                "language": "vi",
                "libraryCatalog": "www.rfa.org",
                "shortTitle": "Bình luận"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.rfa.org/vietnamese/binh-luan/2025/08/03/vinfast-xe-dien-thu-tuong-pham-minh-chinh/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đặng Đình Mạnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Bình luận: Khi Thủ tướng rao hàng cho VinFast",
                "publicationTitle": "RFA tiếng Việt",
                "url": "https://www.rfa.org/vietnamese/binh-luan/2025/08/03/vinfast-xe-dien-thu-tuong-pham-minh-chinh/",
                "abstractNote": "Chưa về hưu, ông Chính đã tìm được cho mình công việc mới - nhân viên bán hàng cho VinFast.",
                "date": "2025-08-03",
                "language": "vi",
                "libraryCatalog": "www.rfa.org",
                "shortTitle": "Bình luận"
            }
        ]
    }
]
/** END TEST CASES **/
