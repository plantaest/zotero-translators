{
    "translatorID": "1ae8ae52-a149-4bf8-b2f0-dcb5b03ce8de",
    "label": "Người Lao Động",
    "creator": "",
    "target": "^https?://nld\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-28 11:36:24"
}

function detectWeb(doc, url) {
    const hasArticleBody = doc.querySelector('.detail__section');

    if (hasArticleBody) {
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
        const rawAuthorsText = text(doc, '.detail__cmain-main .detail-author .author-info .name')
            .replace(/^(ThS\.?\s*|Tin\s*-?\s*ảnh:|Bài\s+(và\s+)?ảnh:|Bài\s*,\s*ảnh\s*,\s*Clip:|Đồ\s*họa:|Thực\s*Hiện:?)\s*/i, '')
            .trim();
        const rawAuthors = rawAuthorsText.split(/\s*[;,–-]\s*/);
        for (const rawAuthor of rawAuthors) {
            const author = ZU.capitalizeTitle(rawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        const rawDate = text(doc, '[data-role="publishdate"]');
        if (rawDate) {
            item.date = ZU.strToISO(rawDate);
        }

        item.publicationTitle = 'Người Lao Động';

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
        "url": "https://nld.com.vn/de-xuat-tang-luong-toi-thieu-vung-ngay-tu-thang-7-2025-196250618112529336.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Chiến",
                        "creatorType": "author"
                    },
                    {
                        "name": "Văn Duẩn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "quốc hội",
                        "type": 1
                    },
                    {
                        "tag": "tăng lương",
                        "type": 1
                    },
                    {
                        "tag": "lương tối thiểu vùng",
                        "type": 1
                    },
                    {
                        "tag": "tăng lương tối thiểu",
                        "type": 1
                    },
                    {
                        "tag": "công nhân",
                        "type": 1
                    },
                    {
                        "tag": "người lao động",
                        "type": 1
                    }
                ],
                "title": "Đề xuất tăng lương tối thiểu vùng ngay từ tháng 7-2025",
                "publicationTitle": "Người Lao Động",
                "url": "https://nld.com.vn/de-xuat-tang-luong-toi-thieu-vung-ngay-tu-thang-7-2025-196250618112529336.htm",
                "abstractNote": "(NLĐO) - Cho rằng đời sống của người lao động đang khó khăn trước áp lực tăng giá, đại biểu Quốc hội đề xuất khẩn trương tăng lương tối thiểu vùng.",
                "language": "vi",
                "libraryCatalog": "nld.com.vn",
                "date": "2025-06-18"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nld.com.vn/lang-nghe-nguoi-dan-hien-ke-dot-pha-tu-do-thi-tich-hop-va-chuyen-doi-so-196250622181923531.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phạm Thị Thùy Linh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Học Viện Chính Trị Khu Vực II",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "đô thị",
                        "type": 1
                    },
                    {
                        "tag": "lắng nghe người dân hiến kế",
                        "type": 1
                    },
                    {
                        "tag": "Báo Người Lao Động",
                        "type": 1
                    },
                    {
                        "tag": "TP HCM",
                        "type": 1
                    }
                ],
                "title": "LẮNG NGHE NGƯỜI DÂN HIẾN KẾ: Đột phá từ đô thị tích ...",
                "publicationTitle": "Người Lao Động",
                "url": "https://nld.com.vn/lang-nghe-nguoi-dan-hien-ke-dot-pha-tu-do-thi-tich-hop-va-chuyen-doi-so-196250622181923531.htm",
                "abstractNote": "Đô thị tích hợp vùng và chuyển đổi số sẽ là nền móng để TP HCM trở thành trung tâm đổi mới sáng tạo và hậu cần thông minh của khu vực Đông Nam Á",
                "language": "vi",
                "libraryCatalog": "nld.com.vn",
                "date": "2025-06-23",
                "shortTitle": "LẮNG NGHE NGƯỜI DÂN HIẾN KẾ"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nld.com.vn/dau-tu-hang-ngan-ti-dong-chong-ngap-o-tp-hcm-196250625211055874.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Quốc Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Ái My",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "TP HCM",
                        "type": 1
                    },
                    {
                        "tag": "chống ngập",
                        "type": 1
                    },
                    {
                        "tag": "Dự án",
                        "type": 1
                    },
                    {
                        "tag": "ngập",
                        "type": 1
                    }
                ],
                "title": "Đầu tư hàng ngàn tỉ đồng chống ngập ở TP HCM",
                "publicationTitle": "Người Lao Động",
                "url": "https://nld.com.vn/dau-tu-hang-ngan-ti-dong-chong-ngap-o-tp-hcm-196250625211055874.htm",
                "abstractNote": "TP HCM đang dốc sức vượt qua thách thức về hạ tầng và nguồn vốn để triển khai các dự án, với quyết tâm vừa xóa ngập vừa thay đổi diện mạo đô thị",
                "language": "vi",
                "libraryCatalog": "nld.com.vn",
                "date": "2025-06-26"
            }
        ]
    }
]
/** END TEST CASES **/
