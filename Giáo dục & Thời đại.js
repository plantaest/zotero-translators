{
    "translatorID": "9e8b0544-1693-478f-9226-6d26e9f6775d",
    "label": "Giáo dục & Thời đại",
    "creator": "",
    "target": "^https?://giaoducthoidai\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-28 03:55:17"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.article__meta');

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
        const rawAuthorsText = text(doc, '.cms-author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)/g, '')
            .split(/-/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const author = rawAuthor;
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Giáo dục & Thời đại';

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
        "url": "https://giaoducthoidai.vn/hiem-hoa-ngoai-khong-gian-post745079.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "rác vũ trụ",
                        "type": 1
                    },
                    {
                        "tag": "không gian",
                        "type": 1
                    }
                ],
                "title": "Hiểm họa ngoài không gian",
                "publicationTitle": "Giáo dục & Thời đại",
                "section": "Kết nối,Khoa học - Công nghệ",
                "date": "2025-08-26",
                "url": "https://giaoducthoidai.vn/hiem-hoa-ngoai-khong-gian-post745079.html",
                "abstractNote": "GD&TĐ - Ngày càng nhiều mảnh vỡ từ tàu vũ trụ ngoài không gian rơi xuống mặt đất.",
                "language": "vi",
                "libraryCatalog": "giaoducthoidai.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giaoducthoidai.vn/day-hoc-hai-buoingay-giai-phap-can-bang-va-ben-vung-post745634.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS Quách Thị Quế",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "dạy học hai buổi/ngày",
                        "type": 1
                    },
                    {
                        "tag": "dạy học 2 buổi/ngày",
                        "type": 1
                    },
                    {
                        "tag": "hệ thống giáo dục",
                        "type": 1
                    },
                    {
                        "tag": "mô hình học",
                        "type": 1
                    },
                    {
                        "tag": "đào tạo giáo viên",
                        "type": 1
                    }
                ],
                "title": "Dạy học hai buổi/ngày: Giải pháp cân bằng và bền vững",
                "publicationTitle": "Giáo dục & Thời đại",
                "section": "Trao đổi,Góc chuyên gia",
                "date": "2025-08-26",
                "url": "https://giaoducthoidai.vn/day-hoc-hai-buoingay-giai-phap-can-bang-va-ben-vung-post745634.html",
                "abstractNote": "GD&TĐ - Để xây dựng một hệ thống giáo dục công bằng, hiệu quả và bền vững từ mô hình học phù hợp, cần có một loạt giải pháp đồng bộ từ cấp chính sách đến thực tiễn từng trường học.",
                "language": "vi",
                "libraryCatalog": "giaoducthoidai.vn",
                "shortTitle": "Dạy học hai buổi/ngày"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giaoducthoidai.vn/nhin-lai-thanh-cong-sau-5-nam-trien-khai-chuong-trinh-gd-pho-thong-2018-post745470.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đại Dương",
                        "creatorType": "author"
                    },
                    {
                        "name": "Vi Đăng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chương trình GDPT 2018",
                        "type": 1
                    },
                    {
                        "tag": "Huế",
                        "type": 1
                    },
                    {
                        "tag": "sách giáo khoa",
                        "type": 1
                    },
                    {
                        "tag": "tiểu học",
                        "type": 1
                    },
                    {
                        "tag": "Trường Đại học Sư phạm",
                        "type": 1
                    },
                    {
                        "tag": "Đại học Huế",
                        "type": 1
                    },
                    {
                        "tag": "xã hội hóa",
                        "type": 1
                    }
                ],
                "title": "Nhìn lại thành công sau 5 năm triển khai Chương trình GD phổ thông 2018",
                "publicationTitle": "Giáo dục & Thời đại",
                "section": "Trao đổi,Góc chuyên gia",
                "date": "2025-08-23",
                "url": "https://giaoducthoidai.vn/nhin-lai-thanh-cong-sau-5-nam-trien-khai-chuong-trinh-gd-pho-thong-2018-post745470.html",
                "abstractNote": "GD&TĐ - Sau 5 năm thực hiện, Chương trình GDPT 2018 đạt được nhiều thành công quan trọng, gợi mở hướng điều chỉnh đạt hiệu quả cao hơn trong tương lai.",
                "language": "vi",
                "libraryCatalog": "giaoducthoidai.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giaoducthoidai.vn/tu-vi-12-con-giap-ngay-288-suu-tinh-cam-vien-man-ngo-de-phong-vuong-thi-phi-post746026.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tử vi 12 con giáp",
                        "type": 1
                    },
                    {
                        "tag": "Tử vi",
                        "type": 1
                    },
                    {
                        "tag": "12 con giáp",
                        "type": 1
                    }
                ],
                "title": "Tử vi 12 con giáp ngày 28/8: Sửu tình cảm viên mãn, Ngọ đề phòng vướng thị phi",
                "publicationTitle": "Giáo dục & Thời đại",
                "section": "Gia đình",
                "date": "2025-08-28",
                "url": "https://giaoducthoidai.vn/tu-vi-12-con-giap-ngay-288-suu-tinh-cam-vien-man-ngo-de-phong-vuong-thi-phi-post746026.html",
                "abstractNote": "GD&TĐ - Tử vi 12 con giáp ngày 28/8 dự đoán vận trình sự nghiệp, tài lộc, tình duyên giúp bạn chủ động ứng phó vận xui hay may mắn đến với mình.",
                "language": "vi",
                "libraryCatalog": "giaoducthoidai.vn",
                "shortTitle": "Tử vi 12 con giáp ngày 28/8"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giaoducthoidai.vn/du-bao-thoi-tiet-ngay-288-nhieu-khu-vuc-tren-ca-nuoc-co-mua-to-den-rat-to-post746124.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Dự báo thời tiết ngày 28/8",
                        "type": 1
                    },
                    {
                        "tag": "Dự báo thời tiết ngày hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "thời tiết ngày hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "thời tiết ngày 28/8",
                        "type": 1
                    }
                ],
                "title": "Dự báo thời tiết ngày 28/8: Nhiều khu vực trên cả nước có mưa to đến rất to",
                "publicationTitle": "Giáo dục & Thời đại",
                "section": "Thời sự",
                "date": "2025-08-28",
                "url": "https://giaoducthoidai.vn/du-bao-thoi-tiet-ngay-288-nhieu-khu-vuc-tren-ca-nuoc-co-mua-to-den-rat-to-post746124.html",
                "abstractNote": "GD&TĐ - Dự báo thời tiết ngày 28/8, nhiều khu vực trên cả nước có mưa to đến rất to, trong cơn dông có khả năng xảy ra lốc, sét, gió giật mạnh.",
                "language": "vi",
                "libraryCatalog": "giaoducthoidai.vn",
                "shortTitle": "Dự báo thời tiết ngày 28/8"
            }
        ]
    }
]
/** END TEST CASES **/
