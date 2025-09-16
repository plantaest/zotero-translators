{
    "translatorID": "b99c3718-0f39-4beb-ba08-909b6779133b",
    "label": "Tổ Quốc",
    "creator": "",
    "target": "^https?://toquoc\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-28 04:17:15"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.entry-title');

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
            .split(/-|,/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const author = rawAuthor;
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        const rawDate = text(doc, '.publishdate');
        const regex = /\b(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})\b/;
        const match = rawDate.match(regex);
        if (match) {
            const [_, d, m, y] = match;
            item.date = `${y}-${m}-${d}`;
        }

        item.publicationTitle = 'Tổ Quốc';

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
        "url": "https://toquoc.vn/van-hoa-trong-vong-xoay-phat-trien-20230505160730564.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PGS. TS Bùi Hoài Sơn",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Văn hóa trong vòng xoáy phát triển",
                "publicationTitle": "Tổ Quốc",
                "url": "https://toquoc.vn/van-hoa-trong-vong-xoay-phat-trien-20230505160730564.htm",
                "abstractNote": "Để tháo gỡ điểm nghẽn cho văn hóa, chúng ta cần tháo gỡ từ chính các luật tưởng chừng ít liên quan đến văn hóa. Thiếu những tháo gỡ đó, nhiều chính sách tạo thuận lợi về nguồn lực cho văn hóa sẽ gặp khó khăn.",
                "language": "vi",
                "libraryCatalog": "toquoc.vn",
                "date": "2023-05-06"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://toquoc.vn/tham-nhuan-tu-tuong-ho-chi-minh-ve-cong-tac-tu-tuong-20200801103140683.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ban tuyên giáo Trung ương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tư tưởng Hồ Chí Minh",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch Hồ Chí Minh",
                        "type": 1
                    },
                    {
                        "tag": "bảo vệ Tổ quốc",
                        "type": 1
                    },
                    {
                        "tag": "Công tác xây dựng Đảng",
                        "type": 1
                    },
                    {
                        "tag": "Ban Chấp hành Trung ương",
                        "type": 1
                    },
                    {
                        "tag": "Phong trào thi đua yêu nước",
                        "type": 1
                    }
                ],
                "title": "Thấm nhuần tư tưởng Hồ Chí Minh về công tác tư tưởng",
                "publicationTitle": "Tổ Quốc",
                "url": "https://toquoc.vn/tham-nhuan-tu-tuong-ho-chi-minh-ve-cong-tac-tu-tuong-20200801103140683.htm",
                "abstractNote": "Sinh mệnh của Đảng, sự thành bại của cách mạng có quan hệ trực tiếp với hoạt động tư tưởng của Đảng.",
                "language": "vi",
                "libraryCatalog": "toquoc.vn",
                "date": "2020-08-01"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://toquoc.vn/chuyen-doi-so-the-thao-mang-lai-nhung-gia-tri-moi-cho-the-thao-viet-nam-20250322064724328.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Trang",
                        "creatorType": "author"
                    },
                    {
                        "name": "Việt Hùng",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Chuyển đổi số thể thao: Mang lại những giá trị mới cho thể thao Việt Nam",
                "publicationTitle": "Tổ Quốc",
                "url": "https://toquoc.vn/chuyen-doi-so-the-thao-mang-lai-nhung-gia-tri-moi-cho-the-thao-viet-nam-20250322064724328.htm",
                "abstractNote": "(Tổ Quốc) - Chuyển đổi số sẽ giúp thể thao nói chung và phong trào Olympic Việt Nam nói riêng quản lý tốt hơn các sự kiện thể thao và tạo ra những giá trị mới cho nền thể thao nước nhà.",
                "language": "vi",
                "libraryCatalog": "toquoc.vn",
                "date": "2025-03-22",
                "shortTitle": "Chuyển đổi số thể thao"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://toquoc.vn/lua-chon-tac-pham-xuat-sac-tieu-bieu-cho-trien-lam-my-thuat-ky-niem-50-nam-ngay-dat-nuoc-thong-nhat-20250325125232415.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hồng Hà",
                        "creatorType": "author"
                    },
                    {
                        "name": "Vân Chi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Văn Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Triển lãm Mỹ thuật",
                        "type": 1
                    },
                    {
                        "tag": "hoạt động văn hóa",
                        "type": 1
                    },
                    {
                        "tag": "Ngày Giải phóng miền Nam",
                        "type": 1
                    },
                    {
                        "tag": "Giải thưởng Hồ Chí Minh",
                        "type": 1
                    },
                    {
                        "tag": "thống nhất đất nước",
                        "type": 1
                    }
                ],
                "title": "Lựa chọn tác phẩm xuất sắc, tiêu biểu cho Triển lãm mỹ thuật kỷ niệm 50 năm ngày đất nước thống nhất",
                "publicationTitle": "Tổ Quốc",
                "url": "https://toquoc.vn/lua-chon-tac-pham-xuat-sac-tieu-bieu-cho-trien-lam-my-thuat-ky-niem-50-nam-ngay-dat-nuoc-thong-nhat-20250325125232415.htm",
                "abstractNote": "(Tổ Quốc) - Sáng 25/3, tại Hà Nội, Cục Mỹ thuật, Nhiếp ảnh và Triển lãm (Bộ VHTTDL) đã tổ chức họp Ban Chỉ đạo, Ban Tổ chức Triển lãm mỹ thuật kỷ niệm 50 năm ngày đất nước thống nhất (30/4/1975- 30/4/2025). Thứ trưởng Bộ VHTTDL Tạ Quang Đông chủ trì cuộc họp.",
                "language": "vi",
                "libraryCatalog": "toquoc.vn",
                "date": "2025-03-25"
            }
        ]
    }
]
/** END TEST CASES **/
