{
    "translatorID": "81e28e0a-50eb-4661-9426-bcebbce24c52",
    "label": "Một thế giới",
    "creator": "",
    "target": "^https?://1thegioi\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 08:02:00"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[name="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsText = text(doc, '.block-sc-author');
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

        item.publicationTitle = 'Một thế giới';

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
        "url": "https://1thegioi.vn/thong-tin-khoa-hoc-cong-nghe-nen-tang-chien-luoc-cho-phat-trien-quoc-gia-thoi-chuyen-doi-so-236796.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Tuyết",
                        "creatorType": "author"
                    },
                    {
                        "name": "Tiểu Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "KH- CN",
                        "type": 1
                    },
                    {
                        "tag": "chuyển đổi số",
                        "type": 1
                    }
                ],
                "title": "Thông tin khoa học công nghệ - nền tảng chiến lược cho phát triển quốc gia thời chuyển đổi số",
                "section": "Cà phê Một thế giới",
                "date": "2025-08-28",
                "url": "https://1thegioi.vn/thong-tin-khoa-hoc-cong-nghe-nen-tang-chien-luoc-cho-phat-trien-quoc-gia-thoi-chuyen-doi-so-236796.html",
                "abstractNote": "PGS-TS Vũ Hải Quân khẳng định thông tin khoa học công nghệ là nền tảng chiến lược giúp Việt Nam nâng cao năng lực cạnh tranh, thúc đẩy đổi mới sáng tạo và phát triển kinh tế xã hội trong thời đại chuyển đổi số.",
                "language": "vi",
                "libraryCatalog": "1thegioi.vn",
                "publicationTitle": "Một thế giới"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://1thegioi.vn/can-canh-phi-doi-truc-thang-mi-171-mi-17-va-mi-8-truoc-gio-bay-le-dieu-binh-2-9-236964.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tiểu Vũ",
                        "creatorType": "author"
                    },
                    {
                        "name": "Vững Nguyễn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "phi đội trực thăng",
                        "type": 1
                    },
                    {
                        "tag": "không quân",
                        "type": 1
                    },
                    {
                        "tag": "diễu binh 2.9",
                        "type": 1
                    },
                    {
                        "tag": "Mi-171",
                        "type": 1
                    },
                    {
                        "tag": "Mi-17",
                        "type": 1
                    },
                    {
                        "tag": "Mi-8",
                        "type": 1
                    }
                ],
                "title": "Cận cảnh phi đội trực thăng Mi-171, Mi-17 và Mi-8 trước giờ bay lễ diễu binh 2.9",
                "section": "Văn hóa - Đời sống",
                "date": "2025-09-02",
                "url": "https://1thegioi.vn/can-canh-phi-doi-truc-thang-mi-171-mi-17-va-mi-8-truoc-gio-bay-le-dieu-binh-2-9-236964.html",
                "abstractNote": "Thực hiện nhiệm vụ bay trong lễ diễu binh Quốc khánh 2.9 là các phi đội trực thăng Mi-171, Mi-17 và Mi-8 thuộc Trung đoàn 916 (Sư đoàn 371), Trung đoàn 917 (Sư đoàn 370) và Trung đoàn 930 (Sư đoàn 372).",
                "language": "vi",
                "libraryCatalog": "1thegioi.vn",
                "publicationTitle": "Một thế giới"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://1thegioi.vn/giam-doc-dai-hoc-quoc-gia-tp-hcm-duoc-bo-nhiem-chuc-thu-truong-thuong-truc-bo-kh-cn-237002.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lam Thanh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Vũ Hải Quân",
                        "type": 1
                    }
                ],
                "title": "Giám đốc Đại học Quốc gia TP.HCM được bổ nhiệm chức Thứ trưởng thường trực Bộ KH-CN",
                "section": "Thời sự",
                "date": "2025-09-03",
                "url": "https://1thegioi.vn/giam-doc-dai-hoc-quoc-gia-tp-hcm-duoc-bo-nhiem-chuc-thu-truong-thuong-truc-bo-kh-cn-237002.html",
                "abstractNote": "Thủ tướng Chính phủ Phạm Minh Chính vừa điều động Giám đốc Đại học Quốc gia TP.HCM Vũ Hải Quân giữ chức Thứ trưởng thường trực Bộ Khoa học và Công nghệ.",
                "language": "vi",
                "libraryCatalog": "1thegioi.vn",
                "publicationTitle": "Một thế giới"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://1thegioi.vn/trung-nguyen-legend-phat-trien-he-thong-giao-duc-quoc-te-tai-thanh-pho-ca-phe-235167.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "T.N.L",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trung Nguyên",
                        "type": 1
                    },
                    {
                        "tag": "Cà Phê",
                        "type": 1
                    }
                ],
                "title": "Trung Nguyên Legend phát triển hệ thống giáo dục quốc tế tại Thành Phố Cà Phê",
                "section": "Kinh tế 4.0",
                "date": "2025-07-20",
                "url": "https://1thegioi.vn/trung-nguyen-legend-phat-trien-he-thong-giao-duc-quoc-te-tai-thanh-pho-ca-phe-235167.html",
                "abstractNote": "Ngày 20.7.2025, Trung Nguyên Legend chính thức ký kết hợp tác chiến lược phát triển giáo dục với hệ thống trường INschool thuộc Tổ chức Giáo dục Interlink Education và hệ thống trường Xanh Tuệ Đức nhằm triển khai hệ thống trường mầm non, tiểu học chuẩn quốc tế tại khu đô thị Thành Phố Cà Phê.",
                "language": "vi",
                "libraryCatalog": "1thegioi.vn",
                "publicationTitle": "Một thế giới"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://1thegioi.vn/vinamilk-hoa-nhip-cung-trieu-trai-tim-mung-80-nam-quoc-khanh-237001.html",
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
                        "tag": "Chủ tịch Vinamilk",
                        "type": 1
                    }
                ],
                "title": "Vinamilk hòa nhịp cùng triệu trái tim mừng 80 năm Quốc khánh",
                "section": "Kinh tế 4.0",
                "date": "2025-09-03",
                "url": "https://1thegioi.vn/vinamilk-hoa-nhip-cung-trieu-trai-tim-mung-80-nam-quoc-khanh-237001.html",
                "abstractNote": "Ngày 2/9/2025, Hà Nội rực rỡ sắc cờ hoa trong không khí thiêng liêng kỷ niệm 80 năm Quốc khánh. Hàng vạn bước chân diễu binh hùng dũng, triệu ánh mắt tự hào và những nụ cười rạng rỡ lan tỏa khắp thủ đô như viết tiếp câu chuyện hào hùng của dân tộc. Hòa chung nhịp đập tự hào ấy, Vinamilk hiện diện như một phần thân quen của mọi gia đình Việt, tiếp thêm năng lượng và tinh thần cho ngày hội lớn của non sông.",
                "language": "vi",
                "libraryCatalog": "1thegioi.vn",
                "publicationTitle": "Một thế giới"
            }
        ]
    }
]
/** END TEST CASES **/
