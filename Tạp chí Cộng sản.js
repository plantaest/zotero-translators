{
    "translatorID": "6172aa43-3122-4506-9811-79eced895c6f",
    "label": "Tạp chí Cộng sản",
    "creator": "",
    "target": "^https?://tapchicongsan\\.org\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-05 04:27:27"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.titleItemNews')
        || doc.querySelector('.head-title');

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
        const rawAuthorsText = text(doc, '.author')
            || text(doc, '.detailContent p[style*="text-align:right"]');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|((gs|pgs), )?ts/gi, '')
            .split(/-/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = {
                lastName: ZU.capitalizeTitle(rawAuthor, true),
                creatorType: 'author'
            };
            item.creators.push(creator);
        }

        const datePattern = /(\d{2})-(\d{2})-(\d{4})/;
        const match = text(doc, '.publishdate').match(datePattern);
        if (match) {
            item.date = `${match[3]}-${match[2]}-${match[1]}`;
        }

        item.title = text(doc, '.titleItemNews') || text(doc, '.head-title');

        item.url = url;

        item.abstractNote = text(doc, '.sumary');

        item.language = 'vi';

        item.publicationTitle = 'Tạp chí Cộng sản';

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
        "url": "https://tapchicongsan.org.vn/web/guest/chinh-tri-xay-dung-dang/-/2018/1125902/chi-dan-cua-chu-tich-ho-chi-minh-ve-phat-huy-tri-tue-cua-nhan-dan-va-viec-van-dung-trong-boi-canh-dat-nuoc-buoc-vao-ky-nguyen-moi.aspx#",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Thị Thu Hòa",
                        "creatorType": "author"
                    },
                    {
                        "name": "Nguyễn Thị Hải Yến",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Chỉ dẫn của Chủ tịch Hồ Chí Minh về phát huy trí tuệ của nhân dân và việc vận dụng trong bối cảnh đất nước bước vào kỷ nguyên mới",
                "publicationTitle": "Tạp chí Cộng sản",
                "url": "https://tapchicongsan.org.vn/web/guest/chinh-tri-xay-dung-dang/-/2018/1125902/chi-dan-cua-chu-tich-ho-chi-minh-ve-phat-huy-tri-tue-cua-nhan-dan-va-viec-van-dung-trong-boi-canh-dat-nuoc-buoc-vao-ky-nguyen-moi.aspx",
                "abstractNote": "TCCS - Sinh thời, Chủ tịch Hồ Chí Minh luôn coi trọng việc phát huy trí tuệ của nhân dân và luôn đề ra chỉ dẫn, căn dặn, định hướng để các thế hệ cán bộ, đảng viên khơi nguồn, bồi đắp, nuôi dưỡng và phát huy trí tuệ của nhân dân. Trong bối cảnh mới, việc vận dụng quan điểm, chỉ dẫn của Chủ tịch Hồ Chí Minh về phát huy trí tuệ của nhân dân có ý nghĩa thực tiễn sâu sắc, là nền tảng vững chắc để đưa đất nước phát triển bền vững trong kỷ nguyên vươn mình của dân tộc.",
                "language": "vi",
                "libraryCatalog": "tapchicongsan.org.vn",
                "date": "2025-09-03"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongsan.org.vn/web/guest/quoc-phong-an-ninh-oi-ngoai1/-/2018/1125002/dua-quan-he-cua-viet-nam-voi-cac-doi-tac-chu-chot-o-khu-vuc-dong-bac-a-di-vao-chieu-sau.aspx",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Vũ Tùng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trần Ngọc Long",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Đưa quan hệ của Việt Nam với các đối tác chủ chốt ở khu vực Đông Bắc Á đi vào chiều sâu",
                "publicationTitle": "Tạp chí Cộng sản",
                "url": "https://tapchicongsan.org.vn/web/guest/quoc-phong-an-ninh-oi-ngoai1/-/2018/1125002/dua-quan-he-cua-viet-nam-voi-cac-doi-tac-chu-chot-o-khu-vuc-dong-bac-a-di-vao-chieu-sau.aspx",
                "abstractNote": "TCCS -Trong bối cảnh tình hình quốc tế và khu vực diễn biến nhanh chóng, phức tạp, khó lường, việc đưa quan hệ của Việt Nam với các đối tác chủ chốt ở khu vực Đông Bắc Á, như Trung Quốc, Nhật Bản, Hàn Quốc đi vào chiều sâu là việc cần thiết, là nền tảng quan trọng để Việt Nam vững bước trong giai đoạn phát triển mới với tiến trình hội nhập quốc tế toàn diện, sâu rộng, hiệu quả.",
                "language": "vi",
                "libraryCatalog": "tapchicongsan.org.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongsan.org.vn/web/guest/chinh-tri-xay-dung-dang/-/2018/1115603/view_content?_contentpublisher_WAR_viettelcmsportlet_urlTitle=quan-diem-%E2%80%9Ctha-it-ma-tot%E2%80%9D-cua-v.i.-le-nin-voi-viec-doi-moi%2C-sap-xep-to-chuc-bo-may-cua-he-thong-chinh-tri-theo-huong-tinh-gon%2C-hieu-qua-trong-ky-nguyen-phat-trien-moi",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Văn Phục",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trần Thị Minh Trâm",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Quan điểm “thà ít mà tốt” của V.I. Lê-nin với việc đổi mới, sắp xếp tổ chức bộ máy của hệ thống chính trị theo hướng tinh gọn, hiệu quả trong kỷ nguyên phát triển mới",
                "publicationTitle": "Tạp chí Cộng sản",
                "url": "https://tapchicongsan.org.vn/web/guest/chinh-tri-xay-dung-dang/-/2018/1115603/view_content?_contentpublisher_WAR_viettelcmsportlet_urlTitle=quan-diem-%E2%80%9Ctha-it-ma-tot%E2%80%9D-cua-v.i.-le-nin-voi-viec-doi-moi%2C-sap-xep-to-chuc-bo-may-cua-he-thong-chinh-tri-theo-huong-tinh-gon%2C-hieu-qua-trong-ky-nguyen-phat-trien-moi",
                "abstractNote": "TCCS - Trong quá trình xây dựng hệ thống chính quyền Xô-viết, V.I. Lê-nin - nhà tư tưởng vĩ đại, lãnh tụ lỗi lạc của giai cấp công nhân và nhân dân lao động toàn thế giới, đã lãnh đạo nhân dân Nga tiến hành thành công Cách mạng Tháng Mười Nga năm 1917, thành lập Nhà nước công nông đầu tiên trên thế giới do Đảng của giai cấp vô sản lãnh đạo. Sinh thời, V.I. Lê-nin đã nhấn mạnh tinh thần cải cách, tinh gọn tổ chức bộ máy với phương châm “thà ít mà tốt”. Chỉ dẫn của V.I. Lê-nin vẫn vẹn nguyên giá trị và có tính thời đại sâu sắc sau hơn một thế kỷ; tiếp tục soi đường cho công cuộc giải phóng dân tộc, xây dựng chủ nghĩa xã hội trên toàn thế giới.",
                "language": "vi",
                "libraryCatalog": "tapchicongsan.org.vn",
                "date": "2025-08-13"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongsan.org.vn/web/guest/hoat-ong-cua-lanh-ao-ang-nha-nuoc/-/2018/1125702/lanh-dao-dang-va-nha-nuoc-hoi-kien-voi-bi-thu-thu-nhat%2C-chu-tich-nuoc-cuba-miguel-diaz-canel-bermudez.aspx",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trung Duy",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Lãnh đạo Đảng và Nhà nước hội kiến với Bí thư thứ Nhất, Chủ tịch nước Cuba Miguel Diaz-Canel Bermudez",
                "publicationTitle": "Tạp chí Cộng sản",
                "url": "https://tapchicongsan.org.vn/web/guest/hoat-ong-cua-lanh-ao-ang-nha-nuoc/-/2018/1125702/lanh-dao-dang-va-nha-nuoc-hoi-kien-voi-bi-thu-thu-nhat%2C-chu-tich-nuoc-cuba-miguel-diaz-canel-bermudez.aspx",
                "abstractNote": "TCCS - Trong 2 ngày (ngày 1-9 đến 2-9-2025), các đồng chí Ủy viên Bộ Chính trị: Chủ tịch nước Lương Cường, Thủ tướng Chính phủ Phạm Minh Chinh, Chủ tịch Quốc hội Trần Thanh Mẫn đã hội kiến Bí thư thứ Nhất, Chủ tịch nước Cuba Miguel Diaz-Canel Bermudez thăm cấp nhà nước tới Việt Nam và dự Lễ kỷ niệm 80 năm Cách mạng Tháng Tám thành công và Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam từ ngày 31-8 đến 2-9-2025 theo lời mời của Tổng Bí thư Tô Lâm.",
                "language": "vi",
                "libraryCatalog": "tapchicongsan.org.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongsan.org.vn/web/guest/media-story/-/asset_publisher/V8hhp4dK31Gf/content/khoi-mach-nguon-noi-sinh-van-hoa-de-thuc-hien-hieu-qua-bo-tu-tru-cot-dua-dat-nuoc-vung-buoc-vao-ky-nguyen-moi",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Võ Văn Dũng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kỷ nguyên mới",
                        "type": 1
                    },
                    {
                        "tag": "bộ tứ trụ cột",
                        "type": 1
                    },
                    {
                        "tag": "nội sinh văn hóa",
                        "type": 1
                    },
                    {
                        "tag": "mega story",
                        "type": 1
                    }
                ],
                "title": "Khơi mạch nguồn nội sinh văn hóa để thực hiện hiệu quả “Bộ tứ trụ cột” đưa đất nước vững bước vào kỷ nguyên mới",
                "publicationTitle": "Tạp chí Cộng sản",
                "url": "https://tapchicongsan.org.vn/web/guest/media-story/-/asset_publisher/V8hhp4dK31Gf/content/khoi-mach-nguon-noi-sinh-van-hoa-de-thuc-hien-hieu-qua-bo-tu-tru-cot-dua-dat-nuoc-vung-buoc-vao-ky-nguyen-moi",
                "language": "vi",
                "libraryCatalog": "tapchicongsan.org.vn",
                "date": "2025-08-29"
            }
        ]
    }
]
/** END TEST CASES **/
