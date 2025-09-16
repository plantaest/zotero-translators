{
    "translatorID": "d5e36607-fd4e-4eb0-b18c-d218c073b124",
    "label": "Đài Tiếng nói Nhân dân Thành phố Hồ Chí Minh",
    "creator": "",
    "target": "^https?://voh\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 08:33:45"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.post-article-header');

    if (hasArticleRelatedNode) {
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type":"NewsArticle"'));

        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);

            item.creators = [];
            const rawAuthorsText = data.author.name;
            const rawAuthors = rawAuthorsText
                .replace(/\(.*?\)|theo|ảnh/gi, '')
                .split(/-|,|;/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = { lastName: rawAuthor, creatorType: 'author' };
                item.creators.push(creator);
            }

            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Đài Tiếng nói Nhân dân Thành phố Hồ Chí Minh';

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
        "url": "https://voh.com.vn/chinh-tri-xa-hoi/diem-tin-trua-39-vang-trong-nuoc-lap-ky-luc-moi-613949.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "VOH Online",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Giá vàng SJC",
                        "type": 1
                    },
                    {
                        "tag": "sát hạch lái xe",
                        "type": 1
                    },
                    {
                        "tag": "Điểm tin",
                        "type": 1
                    }
                ],
                "title": "Điểm tin trưa 3/9: Vàng trong nước lập kỷ lục mới",
                "publicationTitle": "Đài Tiếng nói Nhân dân Thành phố Hồ Chí Minh",
                "url": "https://voh.com.vn/chinh-tri-xa-hoi/diem-tin-trua-39-vang-trong-nuoc-lap-ky-luc-moi-613949.html",
                "abstractNote": "Áp dụng bộ đề 600 câu trong kỳ thi lái xe; Du lịch TPHCM thu 4.140 tỷ đồng dịp lễ 2/9... là các tin đáng chú ý.",
                "language": "vi",
                "libraryCatalog": "voh.com.vn",
                "date": "2025-09-03",
                "shortTitle": "Điểm tin trưa 3/9"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://voh.com.vn/chinh-tri-xa-hoi/100-xa-phuong-ca-nuoc-da-nhan-kinh-phi-qua-tet-doc-lap-613917.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ý An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Tết Độc lập 2/9",
                        "type": 1
                    },
                    {
                        "tag": "quà 100.000 đồng",
                        "type": 1
                    }
                ],
                "title": "100% xã phường cả nước đã nhận kinh phí quà Tết Độc lập",
                "publicationTitle": "Đài Tiếng nói Nhân dân Thành phố Hồ Chí Minh",
                "url": "https://voh.com.vn/chinh-tri-xa-hoi/100-xa-phuong-ca-nuoc-da-nhan-kinh-phi-qua-tet-doc-lap-613917.html",
                "abstractNote": "Theo thông tin từ Kho bạc Nhà nước tính đến 17h chiều ngày 2/9/2025, toàn bộ 100% xã, phường trên cả nước đã hoàn tất việc rút kinh phí từ Kho bạc Nhà nước để chi trả quà Tết Độc lập cho người dân.",
                "language": "vi",
                "libraryCatalog": "voh.com.vn",
                "date": "2025-09-03"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://voh.com.vn/phap-luat/video-ai-gia-mao-giam-muc-gay-hoang-mang-trong-giao-hoi-cong-giao-613981.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "T.H",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "giả mạo",
                        "type": 1
                    },
                    {
                        "tag": "thông tin giả mạo",
                        "type": 1
                    },
                    {
                        "tag": "video AI",
                        "type": 1
                    }
                ],
                "title": "Video AI giả mạo giám mục gây hoang mang trong Giáo hội Công giáo",
                "publicationTitle": "Đài Tiếng nói Nhân dân Thành phố Hồ Chí Minh",
                "url": "https://voh.com.vn/phap-luat/video-ai-gia-mao-giam-muc-gay-hoang-mang-trong-giao-hoi-cong-giao-613981.html",
                "abstractNote": "Giám mục Giáo phận Mỹ Tho đã lên tiếng về việc xuất hiện các video giả mạo sử dụng hình ảnh và giọng nói của ông để phát ngôn về một số nhân vật tôn giáo.",
                "language": "vi",
                "libraryCatalog": "voh.com.vn",
                "date": "2025-09-03"
            }
        ]
    }
]
/** END TEST CASES **/
