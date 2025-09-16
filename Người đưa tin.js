{
    "translatorID": "69dc65f2-1012-45b9-adba-cf1e43a84ed0",
    "label": "Người đưa tin",
    "creator": "",
    "target": "^https?://(www\\.)?nguoiduatin\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 12:23:48"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('meta[property="article:published_time"]');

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
        const rawAuthorsText = attr(doc, 'meta[property="article:author"]', 'content');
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

        item.publicationTitle = 'Công Thương';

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
        "url": "https://www.nguoiduatin.vn/tong-bi-thu-to-lam-chung-ta-kien-quyet-kien-tri-bao-ve-doc-lap-tu-do-chu-quyen-toan-ven-lanh-tho-20425090207374166.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đồng Xuân Thuận",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tổng Bí thư Tô Lâm: Chúng ta kiên quyết, kiên trì bảo vệ độc lập, tự do, chủ quyền, toàn vẹn lãnh thổ",
                "publicationTitle": "Công Thương",
                "date": "2025-09-02",
                "url": "https://www.nguoiduatin.vn/tong-bi-thu-to-lam-chung-ta-kien-quyet-kien-tri-bao-ve-doc-lap-tu-do-chu-quyen-toan-ven-lanh-tho-20425090207374166.htm",
                "abstractNote": "Người Đưa Tin trân trọng đăng tải toàn văn Diễn văn “Kỷ niệm 80 năm Cách mạng tháng Tám thành công (19/8/1945 - 19/8/2025) và Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam (02/9/1945 - 02/9/2025)”.",
                "language": "vi",
                "libraryCatalog": "www.nguoiduatin.vn",
                "shortTitle": "Tổng Bí thư Tô Lâm"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoiduatin.vn/khi-tai-hien-dai-tai-le-dieu-binh-dieu-hanh-a80-204250902122324288.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoàng Thị Bích",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "xe pháo",
                        "type": 1
                    },
                    {
                        "tag": "xe quân sự",
                        "type": 1
                    },
                    {
                        "tag": "khí tài",
                        "type": 1
                    },
                    {
                        "tag": "diễu binh",
                        "type": 1
                    },
                    {
                        "tag": "diễu hành",
                        "type": 1
                    }
                ],
                "title": "Khí tài hiện đại tại Lễ diễu binh, diễu hành A80",
                "publicationTitle": "Công Thương",
                "date": "2025-09-02",
                "url": "https://www.nguoiduatin.vn/khi-tai-hien-dai-tai-le-dieu-binh-dieu-hanh-a80-204250902122324288.htm",
                "abstractNote": "Hàng loạt khí tài quân sự và phương tiện hiện đại của Việt Nam di chuyển qua Quảng trường Ba Đình, thể hiện sức mạnh và quá trình hiện đại hóa quân đội.",
                "language": "vi",
                "libraryCatalog": "www.nguoiduatin.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoiduatin.vn/80-nam-co-do-nuoc-viet-nam-ta-204250901145311236.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Mạnh Quốc",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "việt nam",
                        "type": 1
                    },
                    {
                        "tag": "phát triển",
                        "type": 1
                    }
                ],
                "title": "80 năm cơ đồ nước Việt Nam ta",
                "publicationTitle": "Công Thương",
                "date": "2025-09-02",
                "url": "https://www.nguoiduatin.vn/80-nam-co-do-nuoc-viet-nam-ta-204250901145311236.htm",
                "abstractNote": "80 năm, từ một đất nước nghèo nàn, lạc hậu, chịu ách thống trị của thực dân đế quốc, Việt Nam đã mạnh mẽ vươn lên, trở thành một nước đang phát triển và đang vững bước tiến vào kỷ nguyên mới.",
                "language": "vi",
                "libraryCatalog": "www.nguoiduatin.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoiduatin.vn/go-vuong-cho-dien-rac-bai-3-can-nhat-nut-nao-de-mo-khoa-20425082314592155.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phạm Thị Thanh Loan",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "điện rác",
                        "type": 1
                    },
                    {
                        "tag": "nhà máy điện rác",
                        "type": 1
                    },
                    {
                        "tag": "gỡ vướng",
                        "type": 1
                    },
                    {
                        "tag": "năng lượng tái tạo",
                        "type": 1
                    }
                ],
                "title": "Gỡ vướng cho điện rác - Bài 3: Cần nhất nút nào để \"mở khóa\"?",
                "publicationTitle": "Công Thương",
                "date": "2025-08-26",
                "url": "https://www.nguoiduatin.vn/go-vuong-cho-dien-rac-bai-3-can-nhat-nut-nao-de-mo-khoa-20425082314592155.htm",
                "abstractNote": "Những “điểm nghẽn” không chỉ khiến nhiều nhà máy điện rác “đắp chiếu” trên giấy, mà cả những dự án đã vận hành cũng rơi vào cảnh hoạt động cầm chừng, bù lỗ, thiếu đầu ra cho điện và tro xỉ.",
                "language": "vi",
                "libraryCatalog": "www.nguoiduatin.vn",
                "shortTitle": "Gỡ vướng cho điện rác - Bài 3"
            }
        ]
    }
]
/** END TEST CASES **/
