{
    "translatorID": "adca4611-4010-4e16-9419-08a03003ad25",
    "label": "Tạp chí Kiểm sát",
    "creator": "",
    "target": "^https?://kiemsat\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 18:40:19"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.big_tit');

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
        const rawAuthorsText = text(doc, '.noidung p[style*="text-align: right"] strong')
            || text(doc, '.chuky');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);
            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Tạp chí Kiểm sát';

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
        "url": "https://kiemsat.vn/chien-luoc-phat-trien-nhan-luc-nganh-kiem-sat-nhan-dan-dap-ung-yeu-cau-cua-ky-nguyen-phat-trien-moi-71076.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Võ Khánh Vinh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Võ Khánh Linh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chiến lược phát triển nhân lực ngành Kiểm sát nhân dân đáp ứng yêu cầu của kỷ nguyên phát triển mới",
                        "type": 1
                    }
                ],
                "title": "Chiến lược phát triển nhân lực ngành Kiểm sát nhân dân đáp ứng yêu cầu của kỷ nguyên phát triển mới",
                "abstractNote": "(Kiemsat.vn) - Mục tiêu của chiến lược phát triển nhân lực ngành KSND là xây dựng được đội ngũ nhân lực ngành KSND, xét trên cả phương diện về lượng và chất, đáp ứng được việc thực hiện vai trò, chức năng, nhiệm vụ của ngành, của tư pháp, cải cách tư pháp, tiếp tục xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam trong kỷ nguyên phát triển mới của đất nước.",
                "url": "https://kiemsat.vn/chien-luoc-phat-trien-nhan-luc-nganh-kiem-sat-nhan-dan-dap-ung-yeu-cau-cua-ky-nguyen-phat-trien-moi-71076.html",
                "language": "vi",
                "libraryCatalog": "kiemsat.vn",
                "date": "2025-09-08",
                "publicationTitle": "Tạp chí Kiểm sát"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kiemsat.vn/dong-chi-tran-quoc-vuong-tham-quan-khong-gian-trung-bay-thanh-tuu-nganh-kiem-sat-nhan-dan-71083.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trịnh Quyết",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Đồng chí Trần Quốc Vượng tham quan không gian trưng bày ngành Kiểm sát nhân dân",
                        "type": 1
                    }
                ],
                "title": "Đồng chí Trần Quốc Vượng tham quan không gian trưng bày “Thành tựu ngành Kiểm sát nhân dân”",
                "abstractNote": "(Kiemsat.vn) - Ngày 10/9/2025, tại không gian trưng bày “Thành tựu ngành Kiểm sát nhân dân” của Triển lãm 80 năm thành tựu đất nước đã vinh dự đón tiếp đồng chí Trần Quốc Vượng, nguyên Ủy viên Bộ Chính trị, nguyên Thường trực Ban Bí thư, nguyên Viện trưởng VKSND tối cao tới tham quan.",
                "url": "https://kiemsat.vn/dong-chi-tran-quoc-vuong-tham-quan-khong-gian-trung-bay-thanh-tuu-nganh-kiem-sat-nhan-dan-71083.html",
                "language": "vi",
                "libraryCatalog": "kiemsat.vn",
                "date": "2025-09-10",
                "publicationTitle": "Tạp chí Kiểm sát"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kiemsat.vn/lanh-dao-vksnd-toi-cao-chuc-mung-80-nam-ngay-thanh-lap-dai-tieng-noi-viet-nam-va-55-nam-ngay-thanh-lap-dai-truyen-hinh-viet-nam-71069.html",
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
                        "tag": "kiểm sát điện tử",
                        "type": 1
                    },
                    {
                        "tag": "tạp chí kiểm sát",
                        "type": 1
                    },
                    {
                        "tag": "kiểm sát online",
                        "type": 1
                    }
                ],
                "title": "Lãnh đạo VKSND tối cao chúc mừng 80 năm Ngày thành lập Đài Tiếng nói Việt Nam và 55 năm Ngày thành lập Đài Truyền hình Việt Nam",
                "abstractNote": "(Kiemsat.vn) - Nhân kỷ niệm 80 năm Ngày thành lập Đài Tiếng nói Việt Nam (07/9/1945-07/9/2025) và 55 năm Ngày thành lập Đài Truyền hình Việt Nam (07/9/1970-07/9/2025), ngày 05/9/2025, đồng chí Trần Hải Quân, Phó Viện trưởng VKSND tối cao đã đến thăm, tặng hoa chúc mừng Đài Tiếng nói Việt Nam và Đài Truyền hình Việt Nam.",
                "url": "https://kiemsat.vn/lanh-dao-vksnd-toi-cao-chuc-mung-80-nam-ngay-thanh-lap-dai-tieng-noi-viet-nam-va-55-nam-ngay-thanh-lap-dai-truyen-hinh-viet-nam-71069.html",
                "language": "vi",
                "libraryCatalog": "kiemsat.vn",
                "date": "2025-09-05",
                "publicationTitle": "Tạp chí Kiểm sát"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kiemsat.vn/vksnd-tinh-nghe-an-to-chuc-cuoc-thi-tim-hieu-nghi-quyet-so-57-nq-tw-va-cong-tac-ung-dung-cong-nghe-thong-tin-chuyen-doi-so-71084.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Việt An",
                        "creatorType": "author"
                    },
                    {
                        "name": "VKSND tỉnh Nghệ An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "VKSND tỉnh Nghệ An tổ chức Cuộc thi tìm hiểu Nghị quyết số 57-NQ/TW",
                        "type": 1
                    },
                    {
                        "tag": "và công tác ứng dụng công nghệ thông tin",
                        "type": 1
                    },
                    {
                        "tag": "chuyển đổi số",
                        "type": 1
                    }
                ],
                "title": "VKSND tỉnh Nghệ An tổ chức Cuộc thi tìm hiểu Nghị quyết số 57-NQ/TW và công tác ứng dụng công nghệ thông tin, chuyển đổi số",
                "abstractNote": "(Kiemsat.vn) - Sáng ngày 09/9/2025, VKSND tỉnh Nghệ An đã tổ chức thành công Cuộc thi tìm hiểu về Nghị quyết số 57-NQ/TW của Bộ Chính trị và công tác ứng dụng công nghệ thông tin, chuyển đổi số trong ngành Kiểm sát nhân dân.",
                "url": "https://kiemsat.vn/vksnd-tinh-nghe-an-to-chuc-cuoc-thi-tim-hieu-nghi-quyet-so-57-nq-tw-va-cong-tac-ung-dung-cong-nghe-thong-tin-chuyen-doi-so-71084.html",
                "language": "vi",
                "libraryCatalog": "kiemsat.vn",
                "date": "2025-09-10",
                "publicationTitle": "Tạp chí Kiểm sát"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kiemsat.vn/tang-qua-100-000-dong-nguoi-dan-cho-toan-dan-nhan-dip-tet-doc-lap-71041.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Tặng 100.000 đồng/người dân",
                        "type": 1
                    },
                    {
                        "tag": "cho toàn dân ăn Tết Độc lập",
                        "type": 1
                    }
                ],
                "title": "Tặng quà 100.000 đồng/người dân, cho toàn dân nhân dịp Tết Độc lập",
                "abstractNote": "(Kiemsat.vn) - Thủ tướng Chính phủ vừa có Công điện số 149/CĐ-TTg ngày 28/8/2025 về việc tặng quà người dân nhân dịp kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9. Theo Công điện, mức quà tặng là 100.000 đồng/người dân, cho toàn dân ăn Tết Độc lập.",
                "url": "https://kiemsat.vn/tang-qua-100-000-dong-nguoi-dan-cho-toan-dan-nhan-dip-tet-doc-lap-71041.html",
                "language": "vi",
                "libraryCatalog": "kiemsat.vn",
                "date": "2025-08-29",
                "publicationTitle": "Tạp chí Kiểm sát"
            }
        ]
    }
]
/** END TEST CASES **/
