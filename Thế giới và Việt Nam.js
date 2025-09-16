{
    "translatorID": "91604f80-8016-4692-b49f-ee80ff3bc231",
    "label": "Thế giới và Việt Nam",
    "creator": "",
    "target": "^https?://baoquocte\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-08 04:15:40"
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
        const rawAuthorsText = text(doc, '.article-member');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = {
                lastName: ZU.capitalizeTitle(rawAuthor, true),
                creatorType: 'author',
            };
            item.creators.push(creator);
        }

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);
            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Thế giới và Việt Nam';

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
        "url": "https://baoquocte.vn/cau-chuyen-ra-doi-quoc-huy-viet-nam-326163.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hà Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quốc huy",
                        "type": 1
                    },
                    {
                        "tag": "Quốc huy Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "họa sĩ Bùi Trang Chước",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "80 năm Quốc khánh Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Câu chuyện ra đời Quốc huy Việt Nam",
                "publicationTitle": "Thế giới và Việt Nam",
                "url": "https://baoquocte.vn/cau-chuyen-ra-doi-quoc-huy-viet-nam-326163.html",
                "abstractNote": "Quốc huy Việt Nam hiện diện trên mỗi ngôi nhà, cơ quan, trang hộ chiếu hay thẻ căn cước công dân như một biểu tượng thiêng liêng của đất nước.",
                "language": "vi",
                "libraryCatalog": "baoquocte.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoquocte.vn/dai-le-80-nam-quoc-khanh-hao-khi-dan-toc-ky-luc-dac-biet-va-thong-diep-thoi-dai-326596.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Vũ Đăng Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "80 năm Quốc khánh Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "diễu binh diễu hành",
                        "type": 1
                    },
                    {
                        "tag": "Tổng Bí thư Tô Lâm",
                        "type": 1
                    },
                    {
                        "tag": "công nghiệp quốc phòng",
                        "type": 1
                    },
                    {
                        "tag": "A80",
                        "type": 1
                    }
                ],
                "title": "Đại lễ 80 năm Quốc khánh: Hào khí dân tộc, kỷ lục đặc biệt và thông điệp thời đại",
                "publicationTitle": "Thế giới và Việt Nam",
                "url": "https://baoquocte.vn/dai-le-80-nam-quoc-khanh-hao-khi-dan-toc-ky-luc-dac-biet-va-thong-diep-thoi-dai-326596.html",
                "abstractNote": "Đại lễ 80 năm Quốc khánh 2/9, với Lễ diễu binh, diễu hành và Triển lãm Thành tựu đất nước kết tinh nhiều dấu ấn hào hùng, kỷ lục đặc biệt và thông điệ",
                "language": "vi",
                "libraryCatalog": "baoquocte.vn",
                "date": "2025-09-04",
                "shortTitle": "Đại lễ 80 năm Quốc khánh"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoquocte.vn/khach-quoc-te-den-viet-nam-tang-217-trong-8-thang-dau-nam-2025-326957.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "du lịch Việt",
                        "type": 1
                    },
                    {
                        "tag": "du lịch Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "khách quốc tế",
                        "type": 1
                    },
                    {
                        "tag": "thu hút du khách",
                        "type": 1
                    }
                ],
                "title": "Khách quốc tế đến Việt Nam tăng 21,7% trong 8 tháng đầu năm 2025",
                "publicationTitle": "Thế giới và Việt Nam",
                "url": "https://baoquocte.vn/khach-quoc-te-den-viet-nam-tang-217-trong-8-thang-dau-nam-2025-326957.html",
                "abstractNote": "8 tháng đầu năm 2025, khách quốc tế đến Việt Nam đạt 13,9 triệu lượt người, tăng 21,7% so với cùng kỳ năm 2024.",
                "language": "vi",
                "libraryCatalog": "baoquocte.vn",
                "date": "2025-09-07"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoquocte.vn/hoan-thanh-quy-chuan-doi-voi-duong-sat-toc-do-cao-trong-thang-10-326941.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "đường sắt tốc độ cao",
                        "type": 1
                    },
                    {
                        "tag": "Thủ tướng Chính phủ",
                        "type": 1
                    },
                    {
                        "tag": "Phạm Minh Chính",
                        "type": 1
                    },
                    {
                        "tag": "Bộ Xây dựng",
                        "type": 1
                    },
                    {
                        "tag": "Bộ Khoa học và Công nghệ",
                        "type": 1
                    }
                ],
                "title": "Hoàn thành quy chuẩn đối với đường sắt tốc độ cao trong tháng 10",
                "publicationTitle": "Thế giới và Việt Nam",
                "url": "https://baoquocte.vn/hoan-thanh-quy-chuan-doi-voi-duong-sat-toc-do-cao-trong-thang-10-326941.html",
                "abstractNote": "Văn phòng Chính phủ vừa có Thông báo số 462/TB-VPCP kết luận của Thường trực Chính phủ tại cuộc họp về tiêu chuẩn, quy chuẩn kỹ thuật trong lĩnh vực đ",
                "language": "vi",
                "libraryCatalog": "baoquocte.vn",
                "date": "2025-09-07"
            }
        ]
    }
]
/** END TEST CASES **/
