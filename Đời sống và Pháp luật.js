{
    "translatorID": "7afdb730-3aeb-490e-9aa0-b755dd779280",
    "label": "Đời sống và Pháp luật",
    "creator": "",
    "target": "^https?://doisongphapluat\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-09 15:19:45"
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
        const rawAuthorsText = attr(doc, 'meta[property="dable:author"]', 'content');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'Đời sống và Pháp luật';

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
        "url": "https://doisongphapluat.com.vn/vu-lua-dao-hang-tram-nghin-nguoi-gia-nguoi-ngheo-khoi-to-them-23-bi-can-a695254.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Khánh Ngân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "lừa đảo",
                        "type": 1
                    },
                    {
                        "tag": "khởi tố",
                        "type": 1
                    },
                    {
                        "tag": "Bộ Công an",
                        "type": 1
                    },
                    {
                        "tag": "người già",
                        "type": 1
                    }
                ],
                "title": "Vụ lừa đảo hàng trăm nghìn người già, người nghèo: Khởi tố thêm 23 bị can",
                "publicationTitle": "Đời sống và Pháp luật",
                "section": "An ninh - Hình sự",
                "date": "2025-09-09",
                "url": "https://doisongphapluat.com.vn/vu-lua-dao-hang-tram-nghin-nguoi-gia-nguoi-ngheo-khoi-to-them-23-bi-can-a695254.html",
                "abstractNote": "Mở rộng điều tra đường dây lừa đảo hàng trăm nghìn người già, người nghèo, Cục Cảnh sát hình sự khởi tố thêm 23 bị can về tội Lừa đảo chiếm đoạt tài sản.",
                "language": "vi",
                "libraryCatalog": "doisongphapluat.com.vn",
                "shortTitle": "Vụ lừa đảo hàng trăm nghìn người già, người nghèo"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://doisongphapluat.com.vn/evn-giai-thich-ly-do-hon-3-2-trieu-ho-co-hoa-don-tien-dien-thang-8-tang-manh-a695224.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Việt Hương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tăng giá điện",
                        "type": 1
                    },
                    {
                        "tag": "hóa đơn",
                        "type": 1
                    },
                    {
                        "tag": "tin tức kinh doanh",
                        "type": 1
                    },
                    {
                        "tag": "tiền điện",
                        "type": 1
                    },
                    {
                        "tag": "Tập đoàn Điện lực Việt Nam",
                        "type": 1
                    }
                ],
                "title": "EVN giải thích lý do hơn 3,2 triệu hộ có hoá đơn tiền điện tháng 8 tăng mạnh",
                "publicationTitle": "Đời sống và Pháp luật",
                "section": "Thị trường - Đầu tư",
                "date": "2025-09-09",
                "url": "https://doisongphapluat.com.vn/evn-giai-thich-ly-do-hon-3-2-trieu-ho-co-hoa-don-tien-dien-thang-8-tang-manh-a695224.html",
                "abstractNote": "Tập đoàn Điện lực Việt Nam (EVN) vừa đưa ra những thông tin về việc có nhiều khách hàng phản ánh hoá đơn tiền điện tháng 8 tăng cao.",
                "language": "vi",
                "libraryCatalog": "doisongphapluat.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://doisongphapluat.com.vn/be-8-thang-bi-phong-rop-da-do-dap-toi-chua-ret-can-a695232.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Như Quỳnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tuyên Quang",
                        "type": 1
                    },
                    {
                        "tag": "rết cắn",
                        "type": 1
                    },
                    {
                        "tag": "xử lý khi bị rết cắn",
                        "type": 1
                    },
                    {
                        "tag": "phồng rộp",
                        "type": 1
                    }
                ],
                "title": "Bé 8 tháng bị phồng rộp da do đắp tỏi chữa rết cắn",
                "publicationTitle": "Đời sống và Pháp luật",
                "section": "Sức khoẻ - Làm đẹp",
                "date": "2025-09-09",
                "url": "https://doisongphapluat.com.vn/be-8-thang-bi-phong-rop-da-do-dap-toi-chua-ret-can-a695232.html",
                "abstractNote": "Bé bị rết cắn vào lúc nửa đêm nhưng không được đưa đi cấp cứu ngay. Thay vào đó, gia đình nghe theo lời truyền miệng, dùng tỏi giã nát rồi đắp trực tiếp vào vết cắn.",
                "language": "vi",
                "libraryCatalog": "doisongphapluat.com.vn"
            }
        ]
    }
]
/** END TEST CASES **/
