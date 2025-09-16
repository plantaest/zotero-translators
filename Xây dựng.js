{
    "translatorID": "38cccec0-40a6-4b1b-b2bf-4469f25e50b7",
    "label": "Xây dựng",
    "creator": "",
    "target": "^https?://baoxaydung\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 15:55:27"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.detail-title');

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
        const rawAuthorsText = [...doc.querySelectorAll('.name-flex > a[data-role="name-author-item"]')]
            .map(node => node.title)
            .join(';');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(text(doc, '[data-role="publishdate"]'));

        item.publicationTitle = 'Xây dựng';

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
        "url": "https://baoxaydung.vn/pho-thu-tuong-tran-hong-ha-kiem-tra-dot-xuat-sieu-san-bay-long-thanh-trong-ngay-chu-nhat-192240927121905299.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Tuệ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Đồng Nai",
                        "type": 1
                    },
                    {
                        "tag": "sân bay Long Thành",
                        "type": 1
                    },
                    {
                        "tag": "dự án",
                        "type": 1
                    },
                    {
                        "tag": "tiến độ",
                        "type": 1
                    }
                ],
                "title": "Phó Thủ tướng Trần Hồng Hà kiểm tra đột xuất siêu sân bay Long Thành trong ngày chủ nhật",
                "publicationTitle": "Xây dựng",
                "url": "https://baoxaydung.vn/pho-thu-tuong-tran-hong-ha-kiem-tra-dot-xuat-sieu-san-bay-long-thanh-trong-ngay-chu-nhat-192240927121905299.htm",
                "abstractNote": "Để nắm bắt việc thi công của sân bay Long Thành, Phó thủ tướng Trần Hồng Hà cùng đoàn công tác của Chính phủ, lãnh đạo Bộ ngành, địa phương đã kiểm tra đột xuất công trường sân bay.",
                "language": "vi",
                "libraryCatalog": "baoxaydung.vn",
                "date": "2025-07-09"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoxaydung.vn/tphcm-mua-dong-gay-ngap-sau-cay-xanh-gay-do-mai-ton-bay-giua-duong-192250911193151046.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mỹ Quỳnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "mưa dông",
                        "type": 1
                    },
                    {
                        "tag": "gây ngập",
                        "type": 1
                    },
                    {
                        "tag": "tp.hcm",
                        "type": 1
                    }
                ],
                "title": "TP.HCM: Mưa dông gây ngập sâu, cây xanh gãy đổ, mái tôn bay giữa đường",
                "publicationTitle": "Xây dựng",
                "url": "https://baoxaydung.vn/tphcm-mua-dong-gay-ngap-sau-cay-xanh-gay-do-mai-ton-bay-giua-duong-192250911193151046.htm",
                "abstractNote": "Chiều tối ngày 11/9, một trận mưa dông dữ dội kéo dài hơn 2 giờ đã trút xuống nhiều khu vực tại TP.HCM, gây ra tình trạng ngập úng nghiêm trọng, hàng loạt cây xanh gãy đổ và hiện tượng lốc xoáy khiến mái tôn, biển hiệu bay lơ lửng...",
                "language": "vi",
                "libraryCatalog": "baoxaydung.vn",
                "date": "2025-11-09",
                "shortTitle": "TP.HCM"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoxaydung.vn/ban-tin-tngt-11-9-di-sai-phan-duong-nam-thanh-nien-tu-vong-sau-cham-xe-dau-keo-192250911170702216.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Hoàn",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hạ Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tai nạn giao thông",
                        "type": 1
                    },
                    {
                        "tag": "video",
                        "type": 1
                    },
                    {
                        "tag": "báo xây dựng",
                        "type": 1
                    },
                    {
                        "tag": "tin tức TNGT",
                        "type": 1
                    },
                    {
                        "tag": "tin tức tai nạn giao thông",
                        "type": 1
                    },
                    {
                        "tag": "bộ xây dựng",
                        "type": 1
                    }
                ],
                "title": "Bản tin TNGT 11/9: Đi sai phần đường, nam thanh niên tử vong sau chạm xe đầu kéo",
                "publicationTitle": "Xây dựng",
                "url": "https://baoxaydung.vn/ban-tin-tngt-11-9-di-sai-phan-duong-nam-thanh-nien-tu-vong-sau-cham-xe-dau-keo-192250911170702216.htm",
                "abstractNote": "Đi sai phần đường, nam thanh niên tử vong sau chạm xe đầu kéo ở Bắc Ninh; Đà Nẵng: Ngư dân bất tỉnh trên biển được cứu nạn kịp thời; Người phụ nữ 65 tuổi tử vong sau va chạm với xe ben ở TP.HCM.",
                "language": "vi",
                "libraryCatalog": "baoxaydung.vn",
                "date": "2025-11-09",
                "shortTitle": "Bản tin TNGT 11/9"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baoxaydung.vn/sua-luat-xay-dung-quy-hoach-tinh-gon-thu-tuc-tang-phan-cap-192250910004142908.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tuấn Nghĩa",
                        "creatorType": "author"
                    },
                    {
                        "name": "Tiên Cát",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Luật Xây dựng",
                        "type": 1
                    },
                    {
                        "tag": "Luật quy hoạch",
                        "type": 1
                    },
                    {
                        "tag": "Bộ Xây dựng",
                        "type": 1
                    },
                    {
                        "tag": "Bộ trưởng Trần Hồng Minh",
                        "type": 1
                    },
                    {
                        "tag": "phân cấp phân quyền",
                        "type": 1
                    },
                    {
                        "tag": "sửa luật",
                        "type": 1
                    }
                ],
                "title": "Sửa luật xây dựng và quy hoạch: Giảm thủ tục, tăng quyền cho địa phương",
                "publicationTitle": "Xây dựng",
                "url": "https://baoxaydung.vn/sua-luat-xay-dung-quy-hoach-tinh-gon-thu-tuc-tang-phan-cap-192250910004142908.htm",
                "abstractNote": "Ngày 9/9, Bộ trưởng Bộ Xây dựng Trần Hồng Minh chủ trì họp về sửa đổi Luật Xây dựng, Luật Quy hoạch đô thị - nông thôn và Nghị quyết phân loại đô thị.",
                "language": "vi",
                "libraryCatalog": "baoxaydung.vn",
                "date": "2025-10-09",
                "shortTitle": "Sửa luật xây dựng và quy hoạch"
            }
        ]
    }
]
/** END TEST CASES **/
