{
    "translatorID": "c1aaab11-2aa8-43ee-89dc-8f4e979cf636",
    "label": "Đầu tư",
    "creator": "",
    "target": "^https?://baodautu\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 16:10:40"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.post-time');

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

        item.creators = [];
        const rawAuthorsText = text(doc, '.author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(text(doc, '.post-time'));

        item.publicationTitle = 'Đầu tư';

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
        "url": "https://baodautu.vn/tphcm-xac-dinh-ranh-cac-khu-dat-lam-tod-doc-tuyen-metro-so-2-d383486.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Quân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "TOD metro số 2 (Bến Thành - Tham Lương)",
                        "type": 1
                    },
                    {
                        "tag": "TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "ga Bảy Hiền",
                        "type": 1
                    },
                    {
                        "tag": "ga Tân Bình",
                        "type": 1
                    }
                ],
                "title": "TP.HCM xác định ranh các khu đất làm TOD dọc tuyến metro số 2",
                "publicationTitle": "Đầu tư",
                "url": "https://baodautu.vn/tphcm-xac-dinh-ranh-cac-khu-dat-lam-tod-doc-tuyen-metro-so-2-d383486.html",
                "abstractNote": "TP.HCM tổ chức rà soát các đồ án quy hoạch phân khu đã được duyệt, xác định ranh khu vực TOD dọc tuyến metro số 2 (Bến Thành - Tham Lương).",
                "language": "vi",
                "libraryCatalog": "baodautu.vn",
                "date": "2025-11-09"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baodautu.vn/batdongsan/lagoon---manh-ghep-cuoi-cung-khang-dinh-vi-the-dan-dau-phan-khuc-hang-sang-cua-eaton-park-d383518.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "N.L",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Eaton Park",
                        "type": 1
                    },
                    {
                        "tag": "căn hộ hạng sang TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "tháp Lagoon",
                        "type": 1
                    }
                ],
                "title": "Lagoon - Mảnh ghép cuối cùng khẳng định vị thế dẫn đầu phân khúc hạng sang của Eaton Park",
                "publicationTitle": "Đầu tư",
                "url": "https://baodautu.vn/batdongsan/lagoon---manh-ghep-cuoi-cung-khang-dinh-vi-the-dan-dau-phan-khuc-hang-sang-cua-eaton-park-d383518.html",
                "abstractNote": "Thị trường căn hộ hạng sang TP.HCM đang vào giai đoạn cạnh tranh khốc liệt cuối năm. Trong bối cảnh đó, Lagoon – “mảnh ghép tinh hoa bậc nhất” của Eaton Park, được xem là “át chủ bài” giúp dự án này giữ vững lợi thế, tiếp tục dẫn đầu phân khúc cao cấp trong năm 2025.",
                "language": "vi",
                "libraryCatalog": "baodautu.vn",
                "date": "2025-11-09"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baodautu.vn/ong-anutin-charnvirakul-lanh-dao-dang-bhumjaithai-duoc-bau-lam-thu-tuong-thai-lan-m379391.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "ĐT",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Infographic",
                        "type": 1
                    },
                    {
                        "tag": "Infographic chính trị",
                        "type": 1
                    },
                    {
                        "tag": "Thái Lan",
                        "type": 1
                    },
                    {
                        "tag": "bầu cử tại Thái Lan",
                        "type": 1
                    },
                    {
                        "tag": "Thủ tướng Thái Lan",
                        "type": 1
                    },
                    {
                        "tag": "ông Anutin Charnvirakul",
                        "type": 1
                    }
                ],
                "title": "Ông Anutin Charnvirakul, lãnh đạo đảng Bhumjaithai được bầu làm Thủ tướng Thái Lan",
                "publicationTitle": "Đầu tư",
                "url": "https://baodautu.vn/ong-anutin-charnvirakul-lanh-dao-dang-bhumjaithai-duoc-bau-lam-thu-tuong-thai-lan-m379391.html",
                "abstractNote": "Hạ viện Thái Lan đã triệu tập phiên họp đặc biệt với để bầu Thủ tướng mới, với 311/490 phiếu ủng hộ, ông Anutin Charnvirakul, sinh năm 1966, lãnh đạo đảng Tự hào Thái Lan (Bhumjaithai) đã giành chiến thắng.",
                "language": "vi",
                "libraryCatalog": "baodautu.vn",
                "date": "2025-06-09"
            }
        ]
    }
]
/** END TEST CASES **/
