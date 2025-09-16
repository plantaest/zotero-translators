{
    "translatorID": "055e8387-2af5-4af0-b7cd-7b0a2da60ead",
    "label": "Báo Điện tử Chính phủ",
    "creator": "",
    "target": "^https?://baochinhphu\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 13:20:49"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[property="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsTexts = Array
            .from(doc.querySelectorAll('.detail-content p[style*="text-align: right"] b'))
            .map(b => b.textContent.trim())
            .filter(text => text.length > 0);
        const rawAuthorsText = rawAuthorsTexts.length > 0 ? rawAuthorsTexts[0] : '';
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

        item.publicationTitle = 'Báo Điện tử Chính phủ';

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
        "url": "https://baochinhphu.vn/trung-tam-du-lieu-quoc-gia-khai-mo-ky-nguyen-tri-thuc-102250820070220191.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Nguyễn Sĩ Dũng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trung tâm dữ liệu quốc gia",
                        "type": 1
                    },
                    {
                        "tag": "trung tâm dữ liệu",
                        "type": 1
                    }
                ],
                "title": "Trung tâm Dữ liệu quốc gia: Khai mở kỷ nguyên tri thức",
                "publicationTitle": "Báo Điện tử Chính phủ",
                "date": "2025-08-20",
                "url": "https://baochinhphu.vn/trung-tam-du-lieu-quoc-gia-khai-mo-ky-nguyen-tri-thuc-102250820070220191.htm",
                "abstractNote": "(Chinhphu.vn) - Khi Thủ tướng Phạm Minh Chính gọi Trung tâm Dữ liệu quốc gia là \"trái tim của chuyển đổi số quốc gia\", ông đã nhấn mạnh đúng bản chất.",
                "language": "vi",
                "libraryCatalog": "baochinhphu.vn",
                "shortTitle": "Trung tâm Dữ liệu quốc gia"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baochinhphu.vn/go-vuong-khai-thac-khoang-san-xu-ly-ngay-bat-cap-cap-bach-sua-doi-luat-bai-ban-can-co-102250903190423767.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Khôi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Anh Thơ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Phó Thủ tướng Trần Hồng Hà",
                        "type": 1
                    },
                    {
                        "tag": "khai thác khoáng sản",
                        "type": 1
                    },
                    {
                        "tag": "dự thảo Nghị quyết",
                        "type": 1
                    }
                ],
                "title": "Gỡ vướng khai thác khoáng sản: Xử lý ngay bất cập cấp bách, sửa đổi luật bài bản, căn cơ",
                "publicationTitle": "Báo Điện tử Chính phủ",
                "date": "2025-09-03",
                "url": "https://baochinhphu.vn/go-vuong-khai-thac-khoang-san-xu-ly-ngay-bat-cap-cap-bach-sua-doi-luat-bai-ban-can-co-102250903190423767.htm",
                "abstractNote": "(Chinhphu.vn) - Chiều 3/9, tại Trụ sở Chính phủ, Phó Thủ tướng Trần Hồng Hà chủ trì cuộc họp trực tiếp kết hợp trực tuyến với đại diện lãnh đạo các bộ, ngành, 13 tỉnh/thành phố, tập đoàn, hiệp hội doanh nghiệp… về Dự thảo Nghị quyết việc ban hành các cơ chế, chính sách đặc thù nhằm tháo gỡ khó khăn trong triển khai Luật Địa chất và khoáng sản năm 2024 (Dự thảo Nghị quyết); Dự án Luật sửa đổi, bổ sung một số điều của Luật Địa chất và khoáng sản năm 2024 (Dự án Luật).",
                "language": "vi",
                "libraryCatalog": "baochinhphu.vn",
                "shortTitle": "Gỡ vướng khai thác khoáng sản"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baochinhphu.vn/80-nam-quoc-khanh-dau-an-su-kien-trong-dai-qua-goc-nhin-truyen-thong-quoc-te-102250903141506918.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An Bình",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "80 năm Quốc khánh: Dấu ấn sự kiện trọng đại qua góc nhìn truyền thông quốc tế",
                "publicationTitle": "Báo Điện tử Chính phủ",
                "date": "2025-09-03",
                "url": "https://baochinhphu.vn/80-nam-quoc-khanh-dau-an-su-kien-trong-dai-qua-goc-nhin-truyen-thong-quoc-te-102250903141506918.htm",
                "abstractNote": "Kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9 không chỉ là sự kiện trọng đại trong nước, mà còn thu hút sự quan tâm rộng rãi của truyền thông quốc tế.",
                "language": "vi",
                "libraryCatalog": "baochinhphu.vn",
                "shortTitle": "80 năm Quốc khánh"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baochinhphu.vn/chu-tich-nuoc-du-le-ky-niem-80-nam-chien-thang-phatxit-tai-trung-quoc-102250903122213246.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Chủ tịch nước dự Lễ kỷ niệm 80 năm Chiến thắng phát xít tại Trung Quốc",
                "publicationTitle": "Báo Điện tử Chính phủ",
                "date": "2025-09-03",
                "url": "https://baochinhphu.vn/chu-tich-nuoc-du-le-ky-niem-80-nam-chien-thang-phatxit-tai-trung-quoc-102250903122213246.htm",
                "abstractNote": "(Chinhphu.vn) - Sáng 3/9/2025, tại Quảng trường Thiên An Môn ở Thủ đô Bắc Kinh, Trung Quốc, Chủ tịch nước Lương Cường cùng lãnh đạo các nước tham dự Lễ kỷ niệm 80 năm chiến thắng phát xít của nhân dân thế giới.",
                "language": "vi",
                "libraryCatalog": "baochinhphu.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baochinhphu.vn/thu-tuong-bien-phong-trao-toan-dan-bao-ve-an-ninh-to-quoc-thanh-suc-manh-vi-dai-giu-gin-non-song-gam-voc-viet-nam-muon-doi-ben-vung-102250806220625693.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "phong trào thi đua",
                        "type": 1
                    },
                    {
                        "tag": "vì an ninh Tổ quốc",
                        "type": 1
                    }
                ],
                "title": "Thủ tướng: Biến Phong trào \"Toàn dân bảo vệ an ninh Tổ quốc\" thành sức mạnh vĩ đại giữ gìn non sông gấm vóc Việt Nam muôn đời bền vững",
                "publicationTitle": "Báo Điện tử Chính phủ",
                "date": "2025-08-06",
                "url": "https://baochinhphu.vn/thu-tuong-bien-phong-trao-toan-dan-bao-ve-an-ninh-to-quoc-thanh-suc-manh-vi-dai-giu-gin-non-song-gam-voc-viet-nam-muon-doi-ben-vung-102250806220625693.htm",
                "abstractNote": "Tối 6/8, tại Hà Nội, Thủ tướng Phạm Minh Chính dự và phát biểu tại Đại hội Thi đua \"Vì an ninh Tổ quốc\" lần thứ IX. Cổng Thông tin điện tử Chính phủ trân trọng giới thiệu phát biểu của Thủ tướng Chính phủ tại Đại hội.",
                "language": "vi",
                "libraryCatalog": "baochinhphu.vn",
                "shortTitle": "Thủ tướng"
            }
        ]
    }
]
/** END TEST CASES **/
