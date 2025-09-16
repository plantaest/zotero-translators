{
    "translatorID": "a9fbfc7b-8a3f-4c30-ab55-7ef1ac034c61",
    "label": "VTC News",
    "creator": "",
    "target": "^https?://vtcnews\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-05 11:30:29"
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
        const rawAuthors = rawAuthorsText.split(/,| - |–| và | and |;/i);
        for (const rawAuthor of rawAuthors) {
            const cleanedRawAuthor = rawAuthor.trim()
                .replace(/\(.*?\)/g, '');
            const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'VTC News';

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
        "url": "https://vtcnews.vn/xsmt-6-7-truc-tiep-ket-qua-xo-so-mien-trung-hom-nay-6-7-2025-ar952858.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thư Trương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kqxs",
                        "type": 1
                    },
                    {
                        "tag": "xổ số miền trung hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "kết quả xổ số miền trung",
                        "type": 1
                    },
                    {
                        "tag": "dự đoán xổ số miền trung",
                        "type": 1
                    },
                    {
                        "tag": "trực tiếp xổ số miền trung",
                        "type": 1
                    },
                    {
                        "tag": "xsmt",
                        "type": 1
                    },
                    {
                        "tag": "xsmt hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "kết quả xổ số miền Trung hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "trực tiếp kết quả xổ số miền Trung",
                        "type": 1
                    },
                    {
                        "tag": "xổ số miền trung",
                        "type": 1
                    }
                ],
                "title": "XSMT 6/7 - Trực tiếp kết quả xổ số miền Trung hôm nay 6/7/2025",
                "publicationTitle": "VTC News",
                "section": "Cần biết",
                "date": "2025-07-05",
                "url": "https://vtcnews.vn/xsmt-6-7-truc-tiep-ket-qua-xo-so-mien-trung-hom-nay-6-7-2025-ar952858.html",
                "abstractNote": "(VTC News) - XSMT 6/7, kết quả xổ số miền Trung hôm nay 6/7/2025, xổ số miền Trung Chủ nhật XSMT Chủ nhật ngày 6/7/2025, kết quả XSMT hôm nay.",
                "language": "vi",
                "libraryCatalog": "vtcnews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vtcnews.vn/dong-dat-lien-hoan-o-tokara-nhat-ban-day-manh-so-tan-cu-dan-ar952879.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tuấn Nhật",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nhật Bản",
                        "type": 1
                    },
                    {
                        "tag": "động đất",
                        "type": 1
                    },
                    {
                        "tag": "cảnh báo động đất",
                        "type": 1
                    }
                ],
                "title": "Động đất liên hoàn ở Tokara, Nhật Bản đẩy mạnh sơ tán cư dân",
                "publicationTitle": "VTC News",
                "section": "Thời sự quốc tế",
                "date": "2025-07-05",
                "url": "https://vtcnews.vn/dong-dat-lien-hoan-o-tokara-nhat-ban-day-manh-so-tan-cu-dan-ar952879.html",
                "abstractNote": "Chuỗi động đất liên hoàn tại quần đảo Tokara, ngoài khơi tỉnh Kagoshima – miền Nam Nhật Bản, đang mạnh dần lên, nhiều cảnh báo khẩn cấp đã dược ban bố.",
                "language": "vi",
                "libraryCatalog": "vtcnews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vtcnews.vn/cong-vien-260-ty-dong-toi-om-o-ha-noi-dan-phai-dung-den-pin-di-bo-moi-toi-ar952792.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thành Vĩnh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Viên Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "Hà Đông",
                        "type": 1
                    },
                    {
                        "tag": "khu đô thị Dương Nội",
                        "type": 1
                    },
                    {
                        "tag": "dương nội",
                        "type": 1
                    },
                    {
                        "tag": "công viên thiên văn học",
                        "type": 1
                    }
                ],
                "title": "Công viên 260 tỷ đồng tối om ở Hà Nội, dân phải dùng đèn pin đi bộ mỗi tối",
                "publicationTitle": "VTC News",
                "section": "Tin nóng",
                "date": "2025-07-05",
                "url": "https://vtcnews.vn/cong-vien-260-ty-dong-toi-om-o-ha-noi-dan-phai-dung-den-pin-di-bo-moi-toi-ar952792.html",
                "abstractNote": "Dự án công viên được đầu tư gần 260 tỷ đồng ở Hà Nội nhưng suốt thời gian dài người dân phải dùng đèn pin khi đi bộ vì hệ thống chiếu sáng không hoạt động mỗi tối.",
                "language": "vi",
                "libraryCatalog": "vtcnews.vn"
            }
        ]
    }
]
/** END TEST CASES **/
