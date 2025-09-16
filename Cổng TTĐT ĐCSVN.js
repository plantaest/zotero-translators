{
    "translatorID": "ed58c2aa-7931-4eeb-8245-15b541826fdc",
    "label": "Cổng Thông tin điện tử Đảng Cộng sản Việt Nam",
    "creator": "",
    "target": "^https?://dangcongsan\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 09:47:31"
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
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = {
                lastName: rawAuthor,
                creatorType: 'author',
            };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Cổng Thông tin điện tử Đảng Cộng sản Việt Nam';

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
        "url": "https://dangcongsan.vn/tin-hoat-dong/nganh-noi-vu-can-xac-dinh-su-menh-trong-kien-tao-phat-trien-cham-lo-cho-an-sinh-xa-hoi-cung-dang-nha-nuoc-cham-lo-cho-ha.html?categoryId=1902448,1902446",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đinh Phương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "80 năm Ngành Nội vụ: Xây dựng nền hành chính quốc gia phục vụ",
                        "type": 1
                    },
                    {
                        "tag": "chăm lo cho an sinh xã hội",
                        "type": 1
                    },
                    {
                        "tag": "Tin hoạt động",
                        "type": 1
                    },
                    {
                        "tag": "Bộ Ngành",
                        "type": 1
                    }
                ],
                "title": "80 năm Ngành Nội vụ: Xây dựng nền hành chính quốc gia phục vụ, chăm lo cho an sinh xã hội",
                "publicationTitle": "Cổng Thông tin điện tử Đảng Cộng sản Việt Nam",
                "section": "Tin hoạt động, Bộ Ngành",
                "date": "2025-08-27",
                "url": "https://dangcongsan.vn/tin-hoat-dong/nganh-noi-vu-can-xac-dinh-su-menh-trong-kien-tao-phat-trien-cham-lo-cho-an-sinh-xa-hoi-cung-dang-nha-nuoc-cham-lo-cho-ha.html",
                "abstractNote": "(ĐCSVN) - Tổng Bí thư Tô Lâm đề nghị ngành Nội vụ xác định sứ mệnh trong kiến tạo phát triển, chăm lo cho an sinh xã hội, cùng Đảng, Nhà nước chăm lo cho hạnh phúc của Nhân dân, nỗ lực góp phần xây dựng một nền hành chính quốc gia phục vụ, dân chủ, pháp quyền, hiện đại, hiệu lực, hiệu quả, quản lý phát triển xã hội công bằng và bền vững, để không một ai bị bỏ lại phía sau.",
                "language": "vi",
                "libraryCatalog": "dangcongsan.vn",
                "shortTitle": "80 năm Ngành Nội vụ"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dangcongsan.vn/tin-hoat-dong/tong-bi-thu-to-lam-tiep-cac-truong-doan-chinh-dang-du-le-ki-niem-80-nam-cach-mang-thang-8.html?categoryId=1902446",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "VOV",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tổng Bí thư Tô Lâm tiếp các trưởng đoàn chính Đảng dự lễ kỉ niệm 80 năm Cách mạng Tháng 8",
                        "type": 1
                    },
                    {
                        "tag": "Tin hoạt động",
                        "type": 1
                    },
                    {
                        "tag": "Xây dựng Đảng",
                        "type": 1
                    },
                    {
                        "tag": "Tin hoạt động",
                        "type": 1
                    }
                ],
                "title": "Tổng Bí thư Tô Lâm tiếp các trưởng đoàn chính Đảng dự lễ kỉ niệm 80 năm Cách mạng Tháng 8",
                "publicationTitle": "Cổng Thông tin điện tử Đảng Cộng sản Việt Nam",
                "section": "Tin hoạt động, Xây dựng Đảng, Tin hoạt động",
                "date": "2025-09-01",
                "url": "https://dangcongsan.vn/tin-hoat-dong/tong-bi-thu-to-lam-tiep-cac-truong-doan-chinh-dang-du-le-ki-niem-80-nam-cach-mang-thang-8.html",
                "abstractNote": "Chiều nay 1/9, tại Trụ sở Trung ương Đảng, Tổng Bí thư Tô Lâm đã tiếp đoàn các lãnh đạo, đại diện lãnh đạo chính đảng nhiều nước từ các khu vực Châu Á, Châu Âu, Châu Mỹ và Châu Phi đến Việt Nam tham dự Lễ kỷ niệm 80 năm Cách mạng tháng Tám và Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam (2/9/1945 - 2/9/2025).",
                "language": "vi",
                "libraryCatalog": "dangcongsan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dangcongsan.vn/tin-hoat-dong/-voi-tri-tue-va-ban-linh-kien-cuong-dan-toc-viet-nam-se-tiep-tuc-chinh-phuc-nhung-dinh-cao-moi-.html?categoryId=1902446",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Chinhphu.vn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "&quot",
                        "type": 1
                    },
                    {
                        "tag": "Với trí tuệ và bản lĩnh kiên cường, dân tộc Việt Nam sẽ tiếp tục chinh phục những đỉnh cao mới&quot",
                        "type": 1
                    },
                    {
                        "tag": ",Tin hoạt động, Xây dựng Đảng, Tin hoạt động",
                        "type": 1
                    }
                ],
                "title": "\"Với trí tuệ và bản lĩnh kiên cường, dân tộc Việt Nam sẽ tiếp tục chinh phục những đỉnh cao mới\"",
                "publicationTitle": "Cổng Thông tin điện tử Đảng Cộng sản Việt Nam",
                "section": "Tin hoạt động, Xây dựng Đảng, Tin hoạt động",
                "date": "2025-09-01",
                "url": "https://dangcongsan.vn/tin-hoat-dong/-voi-tri-tue-va-ban-linh-kien-cuong-dan-toc-viet-nam-se-tiep-tuc-chinh-phuc-nhung-dinh-cao-moi-.html",
                "abstractNote": "Chủ tịch nước khẳng định với ý chí, khát vọng cháy bỏng xây dựng đất nước hùng cường, cùng trí tuệ và bản lĩnh kiên cường, dân tộc Việt Nam sẽ tiếp tục chinh phục những đỉnh cao mới.",
                "language": "vi",
                "libraryCatalog": "dangcongsan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dangcongsan.vn/van-de-quan-tam/ra-mat-sach-cach-mang-thang-tam-nam-1945-o-viet-nam-khi-toan-dan-toc-quyet-dem-suc-ta-ma-tu-giai-phong-cho-ta-.html",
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
                        "tag": "Ra mắt sách Cách mạng Tháng Tám năm 1945 ở Việt Nam: Khi toàn dân tộc quyết  “đem sức ta mà tự giải phóng cho ta”",
                        "type": 1
                    },
                    {
                        "tag": "Vấn đề quan tâm",
                        "type": 1
                    }
                ],
                "title": "Ra mắt sách Cách mạng Tháng Tám năm 1945 ở Việt Nam: Khi toàn dân tộc quyết “đem sức ta mà tự giải ...",
                "publicationTitle": "Cổng Thông tin điện tử Đảng Cộng sản Việt Nam",
                "section": "Vấn đề quan tâm",
                "date": "2025-08-31",
                "url": "https://dangcongsan.vn/van-de-quan-tam/ra-mat-sach-cach-mang-thang-tam-nam-1945-o-viet-nam-khi-toan-dan-toc-quyet-dem-suc-ta-ma-tu-giai-phong-cho-ta-.html",
                "abstractNote": "(ĐCSVN) - Việc xuất bản cuốn sách Cách mạng Tháng Tám năm 1945 ở Việt Nam: Khi toàn dân tộc quyết “đem sức ta mà tự giải phóng cho ta” góp phần làm sáng tỏ hơn những giá trị trường tồn của sự kiện lịch sử trọng đại này, đồng thời giáo dục, bồi dưỡng lòng yêu nước, niềm tự hào dân tộc và trách nhiệm của các thế hệ người Việt Nam trong sự nghiệp xây dựng và bảo vệ Tổ quốc hôm nay.",
                "language": "vi",
                "libraryCatalog": "dangcongsan.vn",
                "shortTitle": "Ra mắt sách Cách mạng Tháng Tám năm 1945 ở Việt Nam"
            }
        ]
    }
]
/** END TEST CASES **/
