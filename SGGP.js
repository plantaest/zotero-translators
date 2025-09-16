{
    "translatorID": "253ddac5-681e-4e0c-9854-a39f012dd082",
    "label": "Sài Gòn Giải Phóng",
    "creator": "",
    "target": "^https?://(www\\.)?sggp\\.org\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-05 11:18:17"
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
            const author = ZU.capitalizeTitle(rawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.url = url

        item.publicationTitle = 'Sài Gòn Giải Phóng';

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
        "url": "https://www.sggp.org.vn/cac-xa-ngoai-thanh-tphcm-chu-dong-chuyen-doi-so-ho-tro-nguoi-dan-lam-ho-so-truc-tuyen-post802205.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thanh Tâm",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thụy Quyên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chuyển đổi số",
                        "type": 1
                    },
                    {
                        "tag": "hồ sơ trực tuyến",
                        "type": 1
                    },
                    {
                        "tag": "chính quyền 2 cấp",
                        "type": 1
                    },
                    {
                        "tag": "cải cách hành chính",
                        "type": 1
                    },
                    {
                        "tag": "bộ máy nhà nước",
                        "type": 1
                    },
                    {
                        "tag": "xã Xuân Thái Sơn",
                        "type": 1
                    },
                    {
                        "tag": "Xã Bà Điểm",
                        "type": 1
                    },
                    {
                        "tag": "bộ máy hành chính",
                        "type": 1
                    },
                    {
                        "tag": "xã phường mới",
                        "type": 1
                    }
                ],
                "title": "Các xã ngoại thành TPHCM chủ động chuyển đổi số, hỗ trợ người dân làm hồ sơ trực tuyến",
                "publicationTitle": "Sài Gòn Giải Phóng",
                "section": "Đa phương tiện,Tin nóng trong ngày,Video,Chính trị,Cải cách hành chính",
                "date": "2025-07-03",
                "url": "https://www.sggp.org.vn/cac-xa-ngoai-thanh-tphcm-chu-dong-chuyen-doi-so-ho-tro-nguoi-dan-lam-ho-so-truc-tuyen-post802205.html",
                "abstractNote": "Từ ngày 1-7, 34 tỉnh, thành phố trên cả nước đã chính thức vận hành chính quyền địa phương hai cấp. Không khí làm việc tại các xã, phường, sở, ngành thể hiện rõ tinh thần đổi mới, lấy hiệu quả phục vụ làm thước đo, đánh dấu bước chuyển quan trọng trong tiến trình cải cách tổ chức bộ máy hành chính Nhà nước.",
                "language": "vi",
                "libraryCatalog": "www.sggp.org.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.sggp.org.vn/thuc-day-quan-he-hop-tac-quoc-phong-viet-nam-thai-lan-ngay-cang-hieu-qua-di-vao-chieu-sau-thuc-chat-post802476.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mai An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "quan hệ Việt Nam - Thái Lan",
                        "type": 1
                    },
                    {
                        "tag": "quốc phòng",
                        "type": 1
                    },
                    {
                        "tag": "Đại tướng Nguyễn Tân Cương",
                        "type": 1
                    },
                    {
                        "tag": "Quân đội Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "hợp tác quốc phòng",
                        "type": 1
                    }
                ],
                "title": "Thúc đẩy quan hệ hợp tác quốc phòng Việt Nam - Thái Lan ngày càng hiệu quả, đi vào chiều sâu, thực chất",
                "publicationTitle": "Sài Gòn Giải Phóng",
                "section": "Quốc phòng – an ninh,Đối ngoại,Chính trị",
                "date": "2025-07-04",
                "url": "https://www.sggp.org.vn/thuc-day-quan-he-hop-tac-quoc-phong-viet-nam-thai-lan-ngay-cang-hieu-qua-di-vao-chieu-sau-thuc-chat-post802476.html",
                "abstractNote": "Chiều 4-7, tại trụ sở Bộ Quốc phòng, Đại tướng Nguyễn Tân Cương, Tổng Tham mưu trưởng Quân đội nhân dân Việt Nam, Thứ trưởng Bộ Quốc phòng chủ trì lễ đón đoàn đại biểu quân sự cấp cao Quân đội Hoàng gia Thái Lan do Đại tướng Songwit Nunphakdee, Tư lệnh Lực lượng Quốc phòng Thái Lan thăm chính thức Việt Nam ngày 4 và 5-7.",
                "language": "vi",
                "libraryCatalog": "www.sggp.org.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.sggp.org.vn/kien-toan-co-quan-uy-ban-kiem-tra-thanh-uy-tphcm-post802466.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Văn Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Phòng Nghiệp vụ I",
                        "type": 1
                    },
                    {
                        "tag": "UBKT",
                        "type": 1
                    },
                    {
                        "tag": "UBKT Thành ủy TPHCM",
                        "type": 1
                    },
                    {
                        "tag": "Võ Văn Dũng",
                        "type": 1
                    }
                ],
                "title": "Kiện toàn Cơ quan Ủy ban Kiểm tra Thành ủy TPHCM",
                "publicationTitle": "Sài Gòn Giải Phóng",
                "section": "Sắp xếp các đơn vị hành chính cấp tỉnh,Nhân sự ,Chính trị",
                "date": "2025-07-04",
                "url": "https://www.sggp.org.vn/kien-toan-co-quan-uy-ban-kiem-tra-thanh-uy-tphcm-post802466.html",
                "abstractNote": "Chiều 4-7, Ủy ban Kiểm tra (UBKT) Thành ủy TPHCM tổ chức hội nghị công bố các quyết định tổ chức bộ máy cơ quan và bổ nhiệm cán bộ. Đồng chí Võ Văn Dũng, Ủy viên Ban Thường vụ Thành ủy, Chủ nhiệm UBKT Thành ủy TPHCM, chủ trì.",
                "language": "vi",
                "libraryCatalog": "www.sggp.org.vn"
            }
        ]
    }
]
/** END TEST CASES **/
