{
    "translatorID": "d94167de-78d2-4665-bcd5-47e979b5cd04",
    "label": "Tri thức và Cuộc sống",
    "creator": "",
    "target": "^https?://kienthuc\\.net\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 17:42:41"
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
        const rawAuthorsText = text(doc, '.author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\/.+$/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Tri thức và Cuộc sống';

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
        "url": "https://kienthuc.net.vn/qatar-canh-bao-dap-tra-cuoc-tan-cong-cua-israel-post1568383.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Qatar cảnh báo đáp trả Israel",
                        "type": 1
                    },
                    {
                        "tag": "tấn công của Israel vào Doha",
                        "type": 1
                    },
                    {
                        "tag": "Thủ tướng Qatar Sheikh Mohammed bin Abdulrahman al-Thani",
                        "type": 1
                    },
                    {
                        "tag": "tấn công tòa nhà dân cư Doha",
                        "type": 1
                    },
                    {
                        "tag": "đàm phán hòa giải Hamas-Israel",
                        "type": 1
                    },
                    {
                        "tag": "xung đột Trung Đông",
                        "type": 1
                    },
                    {
                        "tag": "đề xuất ngừng bắn Hamas Israel",
                        "type": 1
                    },
                    {
                        "tag": "căng thẳng khu vực Trung Đông",
                        "type": 1
                    }
                ],
                "title": "Qatar cảnh báo đáp trả cuộc tấn công của Israel",
                "publicationTitle": "Tri thức và Cuộc sống",
                "section": "Khoa học & Công nghệ,KHOA HỌC VÀ ĐỜI SỐNG,Thế giới",
                "date": "2025-09-10",
                "url": "https://kienthuc.net.vn/qatar-canh-bao-dap-tra-cuoc-tan-cong-cua-israel-post1568383.html",
                "abstractNote": "Thủ tướng Qatar Sheikh Mohammed bin Abdulrahman al-Thani lên án cuộc tấn công của Israel vào Doha, cảnh báo sẽ có hành động đáp trả.",
                "language": "vi",
                "libraryCatalog": "kienthuc.net.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kienthuc.net.vn/can-thu-hut-su-dung-hieu-qua-nguon-luc-vien-tro-quoc-te-post1568461.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "VUSTA",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "LHHVN",
                        "type": 1
                    },
                    {
                        "tag": "VUSTA",
                        "type": 1
                    },
                    {
                        "tag": "viện trợ quốc tế",
                        "type": 1
                    }
                ],
                "title": "Cần thu hút, sử dụng hiệu quả nguồn lực viện trợ quốc tế",
                "publicationTitle": "Tri thức và Cuộc sống",
                "section": "VUSTA - Trí thức KH&CN",
                "date": "2025-09-10",
                "url": "https://kienthuc.net.vn/can-thu-hut-su-dung-hieu-qua-nguon-luc-vien-tro-quoc-te-post1568461.html",
                "abstractNote": "“Làm thế nào để thu hút viện trợ có chọn lọc, gắn với nhu cầu KH&CN và bảo đảm an ninh quốc gia? Giải pháp hài hòa giữa quản lý chặt chẽ và khuyến khích đổi mới sáng tạo, tránh tư duy không quản được thì cấm”, Phó Chủ tịch LHHVN Phạm Ngọc Linh nêu vấn đề.",
                "language": "vi",
                "libraryCatalog": "kienthuc.net.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kienthuc.net.vn/phat-trien-ung-dung-nang-luong-nguyen-tu-phai-la-chien-luoc-lau-dai-post1555923.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Văn Hiếu",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nghị quyết",
                        "type": 1
                    },
                    {
                        "tag": "Hội Tâm lí-Giáo dục Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Phát triển ứng dụng năng lượng nguyên tử phải là chiến lược lâu dài",
                "publicationTitle": "Tri thức và Cuộc sống",
                "section": "Thời sự,VUSTA - Trí thức KH&CN,KHOA HỌC VÀ ĐỜI SỐNG",
                "date": "2025-09-04",
                "url": "https://kienthuc.net.vn/phat-trien-ung-dung-nang-luong-nguyen-tu-phai-la-chien-luoc-lau-dai-post1555923.html",
                "abstractNote": "Theo Tổng Bí thư Tô Lâm, phát triển ứng dụng năng lượng nguyên tử phải là chiến lược lâu dài, đòi hỏi tầm nhìn xa sự kiên định và cách tiếp cận toàn diện từ thể chế, hạ tầng công nghệ cho đến con người.",
                "language": "vi",
                "libraryCatalog": "kienthuc.net.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kienthuc.net.vn/toan-canh-thu-do-nepal-chim-trong-khoi-lua-giua-bieu-tinh-bao-luc-post1568447.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "biểu tình Nepal",
                        "type": 1
                    },
                    {
                        "tag": "bạo lực chính trị Nepal",
                        "type": 1
                    },
                    {
                        "tag": "đốt phá tòa nhà chính phủ",
                        "type": 1
                    },
                    {
                        "tag": "biểu tình chống tham nhũng",
                        "type": 1
                    },
                    {
                        "tag": "tổng thống Nepal từ chức",
                        "type": 1
                    },
                    {
                        "tag": "lệnh cấm mạng xã hội Nepal",
                        "type": 1
                    },
                    {
                        "tag": "đụng độ biểu tình Nepal",
                        "type": 1
                    },
                    {
                        "tag": "tình hình chính trị Kathmandu",
                        "type": 1
                    }
                ],
                "title": "Toàn cảnh thủ đô Nepal chìm trong khói lửa giữa biểu tình bạo lực",
                "publicationTitle": "Tri thức và Cuộc sống",
                "section": "Khoa học & Công nghệ,Thế giới,ĐỜI SỐNG",
                "date": "2025-09-10",
                "url": "https://kienthuc.net.vn/toan-canh-thu-do-nepal-chim-trong-khoi-lua-giua-bieu-tinh-bao-luc-post1568447.html",
                "abstractNote": "Thủ đô Kathmandu của Nepal chìm trong khói lửa khi người biểu tình đốt phá nhiều tòa nhà chính phủ, tòa nhà Quốc hội và tư dinh của các chính trị gia,...",
                "language": "vi",
                "libraryCatalog": "kienthuc.net.vn"
            }
        ]
    }
]
/** END TEST CASES **/
