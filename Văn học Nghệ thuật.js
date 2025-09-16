{
    "translatorID": "31f66fd4-7937-4d3b-865f-a09bc5a0d76e",
    "label": "Thời báo Văn học Nghệ thuật",
    "creator": "",
    "target": "^https?://arttimes\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 16:10:03"
}

function detectWeb(doc, url) {
    const datePublished = attr(doc, 'meta[itemprop="datePublished"]', 'content');

    if (datePublished) {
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
        const rawAuthorsText = text(doc, '.art-author-bv');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|[-–].*$/gi, '')
            .split(/,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(attr(doc, 'meta[itemprop="datePublished"]', 'content'));

        item.publicationTitle = 'Thời báo Văn học Nghệ thuật';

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
        "url": "https://arttimes.vn/tin-tuc/to-chuc-trong-the-le-ky-niem-80-nam-quoc-khanh-nuoc-cong-hoa-xa-hoi-chu-nghia-viet-nam-c2a67145.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Cổng thông tin Bộ VHTTDL",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tin tuc",
                        "type": 1
                    },
                    {
                        "tag": "Tổ chức trọng thể Lễ kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Tổ chức trọng thể Lễ kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam",
                "publicationTitle": "Thời báo Văn học Nghệ thuật",
                "section": "Tin Tức",
                "url": "https://arttimes.vn/tin-tuc/to-chuc-trong-the-le-ky-niem-80-nam-quoc-khanh-nuoc-cong-hoa-xa-hoi-chu-nghia-viet-nam-c2a67145.html",
                "abstractNote": "Sáng 29, tại Quảng trường Ba Đình lịch sử, Ban Chấp hành Trung ương Đảng, Quốc hội, Chủ tịch nước, Chính phủ, Ủy ban Trung ương Mặt trận Tổ quốc Việt Nam và thành phố Hà Nội tổ chức trọng thể Lễ Kỷ niệm 80 năm Cách mạng tháng Tám thành công 1981945 - 1982025 và Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam 0291945 - 0292025.",
                "language": "vi",
                "libraryCatalog": "arttimes.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://arttimes.vn/tin-tuc/tong-bi-thu-to-lam-tri-thuc-nha-khoa-hoc-van-nghe-si-la-mach-nguon-cho-su-truong-ton-cua-dat-nuoc-c2a65671.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huyền Thương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tin tuc",
                        "type": 1
                    },
                    {
                        "tag": "Tổng Bí thư Tô Lâm “Trí thức",
                        "type": 1
                    },
                    {
                        "tag": "nhà khoa học",
                        "type": 1
                    },
                    {
                        "tag": "văn nghệ sĩ là mạch nguồn cho sự trường tồn của đất nước”",
                        "type": 1
                    }
                ],
                "title": "Tổng Bí thư Tô Lâm: Trí thức, nhà khoa học, văn nghệ sĩ là mạch nguồn cho sự trường tồn của đất nước",
                "publicationTitle": "Thời báo Văn học Nghệ thuật",
                "section": "Tin Tức",
                "url": "https://arttimes.vn/tin-tuc/tong-bi-thu-to-lam-tri-thuc-nha-khoa-hoc-van-nghe-si-la-mach-nguon-cho-su-truong-ton-cua-dat-nuoc-c2a65671.html",
                "abstractNote": "Hội nghị gặp mặt 80 đại biểu trí thức, nhà khoa học, văn nghệ sĩ trên cả nước khẳng định sự quan tâm sâu sắc, tri ân, tôn vinh của Đảng, Nhà nước đối với những cống hiến, đóng góp to lớn của đội ngũ trí thức, nhà khoa học, văn nghệ sĩ trong sự nghiệp xây dựng và bảo vệ Tổ quốc.",
                "language": "vi",
                "libraryCatalog": "arttimes.vn",
                "date": "2025-08-06",
                "shortTitle": "Tổng Bí thư Tô Lâm"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://arttimes.vn/the-gioi/nuoc-dang-cao-an-do-canh-bao-khien-pakistan-so-tan-hon-150000-dan-c14a66771.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Chính Pháp",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tin tuc",
                        "type": 1
                    },
                    {
                        "tag": "Ấn Độ",
                        "type": 1
                    },
                    {
                        "tag": "cảnh báo",
                        "type": 1
                    },
                    {
                        "tag": "xả lũ",
                        "type": 1
                    }
                ],
                "title": "Nước dâng cao, Ấn Độ cảnh báo khiến Pakistan sơ tán hơn 150.000 dân",
                "publicationTitle": "Thời báo Văn học Nghệ thuật",
                "section": "Thế giới",
                "url": "https://arttimes.vn/the-gioi/nuoc-dang-cao-an-do-canh-bao-khien-pakistan-so-tan-hon-150000-dan-c14a66771.html",
                "abstractNote": "Pakistan sơ tán ít nhất 150.000 người dọc theo 3 con sông ở tỉnh Punjab, vùng trung tâm nông nghiệp, sau khi nước láng giềng Ấn Độ cảnh báo xả lũ từ một con đập.",
                "language": "vi",
                "libraryCatalog": "arttimes.vn",
                "date": "2025-08-27"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://arttimes.vn/the-gioi/tran-loc-xoay-khung-khiep-cuop-sinh-mang-gan-700-nguoi-o-my-c14a66827.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lâm Nhã Du",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tin tuc",
                        "type": 1
                    },
                    {
                        "tag": "lốc xoáy",
                        "type": 1
                    },
                    {
                        "tag": "sông hồng",
                        "type": 1
                    },
                    {
                        "tag": "bắc ninh",
                        "type": 1
                    }
                ],
                "title": "Trận lốc xoáy khủng khiếp cướp sinh mạng gần 700 người ở Mỹ",
                "publicationTitle": "Thời báo Văn học Nghệ thuật",
                "section": "Thế giới",
                "url": "https://arttimes.vn/the-gioi/tran-loc-xoay-khung-khiep-cuop-sinh-mang-gan-700-nguoi-o-my-c14a66827.html",
                "abstractNote": "Gần 2.700 người thương vong, nhiều thị trấn bị xóa sổ trong vài giờ, gió xoáy đạt tốc độ kinh hoàng từ 420 đến 512 kmh – đủ sức nâng bổng cả ngôi nhà và ném đi xa hàng trăm mét… Đó là những điều ám ảnh về trận lốc xoáy chết chóc nhất lịch sử nước Mỹ.",
                "language": "vi",
                "libraryCatalog": "arttimes.vn",
                "date": "2025-08-27"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://arttimes.vn/tin-tuc/khac-hoa-80-nam-lich-su-dan-toc-bang-ngon-ngu-nghe-thuat-c2a67105.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "tin tuc",
                        "type": 1
                    },
                    {
                        "tag": "Khắc họa 80 năm lịch sử dân tộc bằng ngôn ngữ nghệ thuật",
                        "type": 1
                    }
                ],
                "title": "Khắc họa 80 năm lịch sử dân tộc bằng ngôn ngữ nghệ thuật",
                "publicationTitle": "Thời báo Văn học Nghệ thuật",
                "section": "Tin Tức",
                "url": "https://arttimes.vn/tin-tuc/khac-hoa-80-nam-lich-su-dan-toc-bang-ngon-ngu-nghe-thuat-c2a67105.html",
                "abstractNote": "Vào 20h tối ngày 19, tại Sân vận động Mỹ Đình Hà Nội sẽ diễn ra chương trình nghệ thuật quốc gia đặc biệt 80 năm hành trình Độc lập - Tự do - Hạnh phúc. Đây là chương trình do Bộ Văn hóa, Thể thao và Du lịch chỉ đạo, Nhà hát Nhạc Vũ Kịch Việt Nam phối hợp các đơn vị nghệ thuật thực hiện.",
                "language": "vi",
                "libraryCatalog": "arttimes.vn",
                "date": "2025-09-01"
            }
        ]
    }
]
/** END TEST CASES **/
