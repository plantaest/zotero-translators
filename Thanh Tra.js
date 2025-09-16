{
    "translatorID": "6547e057-24e9-46fc-9af2-3695f5219343",
    "label": "Thanh Tra",
    "creator": "",
    "target": "^https?://thanhtra\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-26 07:08:22"
}

function detectWeb(doc, url) {
    const title = attr(doc, 'meta[property="og:title"]', 'content');

    if (title !== 'Báo điện tử Thanh Tra') {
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));

        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);

            item.creators = [];
            const rawAuthors = data.author.name
                .replace(/\(.*?\)/g, '')
                .split(/-/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const author = rawAuthor;
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }

            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Thanh Tra';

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
        "url": "https://thanhtra.com.vn/van-hoa-the-thao-BE2162E3A/ben-trong-trung-tam-hoi-cho-trien-lam-quoc-gia-noi-hoi-tu-thanh-tuu-dat-nuoc-aed279681.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Chính Bình",
                        "creatorType": "author"
                    },
                    {
                        "name": "Huy Trần",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Triển lãm",
                        "type": 1
                    }
                ],
                "title": "Bên trong Trung tâm Hội chợ Triển lãm Quốc gia - Nơi hội tụ thành tựu đất nước",
                "abstractNote": "(Thanh tra) - Tại Trung tâm Hội chợ Triển lãm Quốc gia (VEC) ở Đông Anh, Hà Nội, phóng viên đã ghi nhận không khí thi công khẩn trương và tất bật để hoàn thiện những công đoạn cuối cùng cho triển lãm \"80 năm Hành trình Độc lập - Tự do - Hạnh phúc\".",
                "url": "https://thanhtra.com.vn/van-hoa-the-thao-BE2162E3A/ben-trong-trung-tam-hoi-cho-trien-lam-quoc-gia-noi-hoi-tu-thanh-tuu-dat-nuoc-aed279681.html",
                "language": "vi",
                "libraryCatalog": "thanhtra.com.vn",
                "date": "2025-08-23",
                "publicationTitle": "Thanh Tra"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thanhtra.com.vn/xay-dung-dang-818A7B3ED/bao-thanh-tra-trao-1000-la-co-to-quoc-khanh-thanh-cong-trinh-y-nghia-tai-lam-dong-aed27b28d.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Giàu",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Báo Thanh tra",
                        "type": 1
                    },
                    {
                        "tag": "Hệ thống Giáo dục ISMART",
                        "type": 1
                    },
                    {
                        "tag": "Tự hào cờ Tổ quốc",
                        "type": 1
                    },
                    {
                        "tag": "Trao tặng 1000 lá cờ Tổ quốc",
                        "type": 1
                    },
                    {
                        "tag": "Xã Nam Đà",
                        "type": 1
                    },
                    {
                        "tag": "Lâm Đồng",
                        "type": 1
                    },
                    {
                        "tag": "Khánh thành công trình Tự hào cờ Tổ quốc",
                        "type": 1
                    }
                ],
                "title": "Báo Thanh tra trao 1.000 lá cờ Tổ quốc, khánh thành công trình ý nghĩa tại Lâm Đồng",
                "abstractNote": "(Thanh tra) - Báo Thanh tra và Hệ thống Giáo dục ISMART trao tặng 1.000 lá cờ Tổ quốc, khánh thành công trình “Tự hào cờ Tổ quốc” tại xã Nam Đà (Lâm Đồng), khơi dậy niềm tự hào dân tộc, tô đẹp quê hương.",
                "url": "https://thanhtra.com.vn/xay-dung-dang-818A7B3ED/bao-thanh-tra-trao-1000-la-co-to-quoc-khanh-thanh-cong-trinh-y-nghia-tai-lam-dong-aed27b28d.html",
                "language": "vi",
                "libraryCatalog": "thanhtra.com.vn",
                "date": "2025-08-26",
                "publicationTitle": "Thanh Tra"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thanhtra.com.vn/tin-trong-nuoc-A7403F0EC/tu-5-ro-den-tinh-than-khong-khoan-nhuong-voi-lang-phi-023999a98.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bảo Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Lãng phí",
                        "type": 1
                    },
                    {
                        "tag": "Đầu tư công",
                        "type": 1
                    },
                    {
                        "tag": "Phó Tổng Thanh tra Chính phủ Nguyễn Văn Cường",
                        "type": 1
                    },
                    {
                        "tag": "Tổng bí thư",
                        "type": 1
                    },
                    {
                        "tag": "Dự án 02 bệnh viện nghìn tỷ",
                        "type": 1
                    },
                    {
                        "tag": "Kết luận thanh tra",
                        "type": 1
                    },
                    {
                        "tag": "Thanh tra chính phủ",
                        "type": 1
                    }
                ],
                "title": "Từ “5 rõ” đến tinh thần không khoan nhượng với lãng phí",
                "abstractNote": "(Thanh tra) - Với tinh thần “không khoan nhượng với lãng phí”, cuộc thanh tra hai dự án Bệnh viện Bạch Mai và Việt Đức cơ sở 2 đã chỉ ra những sai phạm, quy trách nhiệm rõ cho từng cá nhân, tập thể, được Tổng Bí thư Tô Lâm đánh giá là “hình mẫu” về cách làm.",
                "url": "https://thanhtra.com.vn/tin-trong-nuoc-A7403F0EC/tu-5-ro-den-tinh-than-khong-khoan-nhuong-voi-lang-phi-023999a98.html",
                "language": "vi",
                "libraryCatalog": "thanhtra.com.vn",
                "date": "2025-08-14",
                "publicationTitle": "Thanh Tra"
            }
        ]
    }
]
/** END TEST CASES **/
