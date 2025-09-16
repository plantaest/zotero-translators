{
    "translatorID": "13baa315-9bed-40ba-b6ed-663bc37a0e22",
    "label": "L'Officiel Vietnam",
    "creator": "",
    "target": "^https?://(www\\.)?lofficielvietnam\\.com/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 06:26:18"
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "Article"'));

        if (scriptEl) {
            const authorMatch = scriptEl.textContent.match(/,"name": *"([^"]*)"/);
            const authorName = authorMatch ? authorMatch[1] : null;

            item.creators = [];
            const rawAuthorsText = authorName;
            const rawAuthors = rawAuthorsText
                .replace('L\'OFFICIEL', 'L\'Officiel')
                .split(/,/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = { lastName: rawAuthor, creatorType: 'author' };
                item.creators.push(creator);
            }

            const dateMatch = scriptEl.textContent.match(/"datePublished": *"([^"]*)"/);
            const datePublished = dateMatch
                ? dateMatch[1]
                : attr(doc, 'meta[property="article:modified_time"]', 'content');

            item.date = ZU.strToISO(datePublished);
        }

        item.publicationTitle = 'L\'Officiel Vietnam';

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
        "url": "https://www.lofficielvietnam.com/l-officiel-vietnam/woot25-cindy-thai-tai-toc-tien-va-dau-an-thoi-dai-moi-tu-cac-the-living-mark",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phương Uyên",
                        "creatorType": "author"
                    },
                    {
                        "name": "Y My",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "#WOOT25: Cindy Thái Tài, Tóc Tiên và dấu ấn thời đại mới từ các \"The Living Mark\"",
                "publicationTitle": "L'Officiel Vietnam",
                "url": "https://www.lofficielvietnam.com//l-officiel-vietnam/woot25-cindy-thai-tai-toc-tien-va-dau-an-thoi-dai-moi-tu-cac-the-living-mark",
                "abstractNote": "16 câu chuyện của những người phụ nữ đang định hình dấu ấn văn hóa đại chúng thời đại được chia sẻ trong khán phòng của đêm tiệc Women of Our Time 2025.",
                "language": "vi",
                "libraryCatalog": "www.lofficielvietnam.com",
                "date": "2025-05-16",
                "shortTitle": "#WOOT25"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.lofficielvietnam.com/beauty/doc-quyen-tro-chuyen-voi-jenna-ortega-ve-tinh-yeu-voi-rouge-dior-va-ve-dep-doc-ba",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Anthea",
                        "creatorType": "author"
                    },
                    {
                        "name": "Lucia",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "[Độc quyền] Trò chuyện với Jenna Ortega về tình yêu với Rouge Dior và vẻ đẹp độc bản",
                "publicationTitle": "L'Officiel Vietnam",
                "url": "https://www.lofficielvietnam.com//beauty/doc-quyen-tro-chuyen-voi-jenna-ortega-ve-tinh-yeu-voi-rouge-dior-va-ve-dep-doc-ba",
                "abstractNote": "Trong cuộc phỏng vấn độc quyền, cô đã chia sẻ về vai trò mới với nhà mốt Dior, những bí mật làm đẹp và hành trình định hình bản thân.",
                "language": "vi",
                "libraryCatalog": "www.lofficielvietnam.com",
                "date": "2025-09-01"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.lofficielvietnam.com/beauty/dac-quyen-cua-phai-dep-to-diem-cho-noi-buon",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hang Nga",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Đặc quyền của phái đẹp - Tô điểm cho nỗi buồn",
                "publicationTitle": "L'Officiel Vietnam",
                "url": "https://www.lofficielvietnam.com//beauty/dac-quyen-cua-phai-dep-to-diem-cho-noi-buon",
                "abstractNote": "Trong một thế giới nơi tình yêu cũng có thể bị \"định giá\", việc làm đẹp đã vượt xa bản năng, trở thành một chiến lược lý trí đầy toan tính",
                "language": "vi",
                "libraryCatalog": "www.lofficielvietnam.com",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.lofficielvietnam.com/watches-jewelry/cartier-tai-le-khai-mac-lien-hoan-phim-quoc-te-venice-2025",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "L'Officiel Vietnam",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Cartier tại Lễ Khai mạc Liên hoan Phim Quốc tế Venice 2025",
                "publicationTitle": "L'Officiel Vietnam",
                "url": "https://www.lofficielvietnam.com//watches-jewelry/cartier-tai-le-khai-mac-lien-hoan-phim-quoc-te-venice-2025",
                "abstractNote": "Ngày 27/8/2025 (Venice, Ý) – Những nghệ sĩ dưới đây đã lựa chọn trang sức Cartier trong Lễ khai mạc Liên hoan Phim Quốc tế Venice lần thứ 82.",
                "language": "vi",
                "libraryCatalog": "www.lofficielvietnam.com",
                "date": "2025-08-31"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.lofficielvietnam.com/beauty/the-whoo-x-khach-san-lotte-ha-noi-su-kien-tinh-hoa-van-hoa-vuot-thoi-gian",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "THE WHOO X Khách sạn LOTTE Hà Nội: sự kiện “Tinh hoa văn hóa vượt thời gian”",
                "publicationTitle": "L'Officiel Vietnam",
                "url": "https://www.lofficielvietnam.com//beauty/the-whoo-x-khach-san-lotte-ha-noi-su-kien-tinh-hoa-van-hoa-vuot-thoi-gian",
                "abstractNote": "Ngày 23/8, THE WHOO phối hợp cùng Khách sạn LOTTE Hà Nội tổ chức sự kiện “Tinh hoa văn hóa vượt thời gian”, ra mắt Bộ sản phẩm Hwanyu Imerial Youth thế hệ thứ 5",
                "language": "vi",
                "libraryCatalog": "www.lofficielvietnam.com",
                "date": "2025-08-29",
                "shortTitle": "THE WHOO X Khách sạn LOTTE Hà Nội"
            }
        ]
    }
]
/** END TEST CASES **/
