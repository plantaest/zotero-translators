{
    "translatorID": "7c16775f-a742-4721-8253-1a8c231e0f3b",
    "label": "Giác Ngộ",
    "creator": "",
    "target": "^https?://giacngo\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-04 04:06:59"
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
        const rawAuthorsText = text(doc, '.cms-author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\/.+$/gi, '')
            .split(/-/)
            .map(s => s.replace(/^.*?:/, '').trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Giác Ngộ';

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
        "url": "https://giacngo.vn/phat-tu-chua-khai-nguyen-lang-le-lam-sach-dep-khu-vuc-quanh-ho-guom-sau-le-ky-niem-80-nam-quoc-khanh-2-9-post77115.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An Viên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chùa Khai Nguyên",
                        "type": 1
                    },
                    {
                        "tag": "Hiếu hạnh",
                        "type": 1
                    },
                    {
                        "tag": "Phật tử",
                        "type": 1
                    },
                    {
                        "tag": "Tết Độc lập",
                        "type": 1
                    },
                    {
                        "tag": "Tăng ni",
                        "type": 1
                    },
                    {
                        "tag": "Hồ Gươm",
                        "type": 1
                    }
                ],
                "title": "Phật tử chùa Khai Nguyên lặng lẽ làm sạch đẹp khu vực quanh Hồ Gươm sau Lễ kỷ niệm 80 năm Quốc khánh 2-9",
                "publicationTitle": "Giác Ngộ",
                "section": "Tin tức,Thời sự",
                "date": "2025-09-02",
                "url": "https://giacngo.vn/post-77115.html",
                "abstractNote": "GNO - Sau khi Lễ diễu binh, diễu hành kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2-9 khép lại trong không khí trang nghiêm, hào hùng, một hình ảnh đẹp và đầy ý nghĩa đã diễn ra tại khu vực quanh Hồ Gươm (Hà Nội).",
                "language": "vi",
                "libraryCatalog": "giacngo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giacngo.vn/ha-noi-thu-truong-bo-dan-toc-va-ton-giao-chuc-mung-vu-lan-tai-tru-so-trung-uong-ghpgvn-post77127.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Cẩm Vân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "GHPGVN",
                        "type": 1
                    },
                    {
                        "tag": "Ban Tôn giáo Chính phủ",
                        "type": 1
                    },
                    {
                        "tag": "HĐCM",
                        "type": 1
                    },
                    {
                        "tag": "Hội đồng Trị sự",
                        "type": 1
                    },
                    {
                        "tag": "Trưởng lão",
                        "type": 1
                    },
                    {
                        "tag": "Vu Lan",
                        "type": 1
                    },
                    {
                        "tag": "báo hiếu",
                        "type": 1
                    }
                ],
                "title": "Hà Nội: Thứ trưởng Bộ Dân tộc và Tôn giáo chúc mừng Vu lan tại Trụ sở Trung ương GHPGVN",
                "publicationTitle": "Giác Ngộ",
                "section": "Tin tức,Thời sự",
                "date": "2025-09-03",
                "url": "https://giacngo.vn/post-77127.html",
                "abstractNote": "GNO - Chiều 3-9, ông Nguyễn Hải Trung, Thứ trưởng Bộ Dân tộc và Tôn giáo làm trưởng phái đoàn đã tới Trụ sở Trung ương GHPGVN - chùa Quán Sứ (Hà Nội) chúc mừng chư tôn đức lãnh đạo GHPGVN nhân mùa Vu lan - Báo hiếu Phật lịch 2569.",
                "language": "vi",
                "libraryCatalog": "giacngo.vn",
                "shortTitle": "Hà Nội"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giacngo.vn/le-tuong-niem-10-nam-ngay-vien-tich-cua-truong-lao-hoa-thuong-thich-tam-chau-tai-viet-nam-quoc-tu-post77118.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "H.Diệu",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bảo Toàn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Ban Trị sự TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam Quốc Tự",
                        "type": 1
                    },
                    {
                        "tag": "Trưởng lão",
                        "type": 1
                    },
                    {
                        "tag": "Ban Nghi lễ GHPGVN TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "Lễ tưởng niệm",
                        "type": 1
                    }
                ],
                "title": "Lễ tưởng niệm 10 năm ngày viên tịch của Trưởng lão Hòa thượng Thích Tâm Châu tại Việt Nam Quốc Tự",
                "publicationTitle": "Giác Ngộ",
                "section": "Phật giáo,Văn hóa",
                "date": "2025-09-03",
                "url": "https://giacngo.vn/post-77118.html",
                "abstractNote": "GNO - Sáng nay, 3-9 (12-7-Ất Tỵ), sau Lễ tác pháp Tự tứ của chư Tăng tại Việt Nam Quốc Tự, Ban Trị sự GHPGVN TP.HCM trang nghiêm tổ chức Lễ tưởng niệm Trưởng lão Hòa thượng Thích Tâm Châu, nguyên Chủ tịch Ủy ban Liên phái bảo vệ Phật giáo trong Pháp nạn 1963 tại miền Nam, nguyên trụ trì Việt Nam Quốc Tự.",
                "language": "vi",
                "libraryCatalog": "giacngo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giacngo.vn/dai-su-an-lan-tu-tri-1852-1921-va-van-bia-chua-linh-ung-o-ngu-hanh-son-post76865.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Chúc Phú",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chùa Tam Thai",
                        "type": 1
                    },
                    {
                        "tag": "Chùa Linh Ứng",
                        "type": 1
                    },
                    {
                        "tag": "Ngũ Hành Sơn",
                        "type": 1
                    },
                    {
                        "tag": "Đại sư Ấn Lan - Từ Trí (1852-1921)",
                        "type": 1
                    }
                ],
                "title": "Đại sư Ấn Lan - Từ Trí (1852-1921) và Văn bia chùa Linh Ứng ở Ngũ Hành Sơn",
                "publicationTitle": "Giác Ngộ",
                "section": "Tư liệu,Nguyệt san Giác Ngộ",
                "date": "2025-08-30",
                "url": "https://giacngo.vn/post-76865.html",
                "abstractNote": "NSGN - Hòa thượng thế danh Nguyễn Viết Lư (Lô), hiệu Thức Trai (式齋), sinh năm Nhâm Tý (1852) tại xã An Bình, phủ Thăng Bình, tỉnh Quảng Nam (cũ).",
                "language": "vi",
                "libraryCatalog": "giacngo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://giacngo.vn/dai-lao-hoa-thuong-thich-tri-quang-gioi-luat-hien-huu-de-bao-ve-tang-doan-va-uy-tin-cua-giao-hoi-post77018.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Giới luật",
                        "type": 1
                    },
                    {
                        "tag": "Thanh tịnh",
                        "type": 1
                    },
                    {
                        "tag": "Xuất gia",
                        "type": 1
                    },
                    {
                        "tag": "Đức Phật",
                        "type": 1
                    },
                    {
                        "tag": "Giáo hội",
                        "type": 1
                    },
                    {
                        "tag": "Tăng đoàn",
                        "type": 1
                    }
                ],
                "title": "Đại lão Hòa thượng Thích Trí Quảng: \"Giới luật hiện hữu để bảo vệ Tăng đoàn và uy tín của Giáo hội\"",
                "publicationTitle": "Giác Ngộ",
                "section": "Phật học lược khảo,Phật học",
                "date": "2025-08-27",
                "url": "https://giacngo.vn/post-77018.html",
                "abstractNote": "GNO - Trong ngày trưởng tịnh của mùa an cư, tôi có một số suy nghĩ chia sẻ với quý huynh đệ trên bước đường tu của mình.",
                "language": "vi",
                "libraryCatalog": "giacngo.vn",
                "shortTitle": "Đại lão Hòa thượng Thích Trí Quảng"
            }
        ]
    }
]
/** END TEST CASES **/
