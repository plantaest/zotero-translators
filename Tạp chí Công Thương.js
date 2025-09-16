{
    "translatorID": "eafa8dc0-018a-4317-b997-74116c7d48f4",
    "label": "Tạp chí Công Thương",
    "creator": "",
    "target": "^https?://tapchicongthuong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 16:39:25"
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
        const rawAuthorsText = text(doc, '.meta-info') || text(doc, '.author');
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

        item.publicationTitle = 'Tạp chí Công Thương';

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
        "url": "https://tapchicongthuong.vn/bo-chinh-tri-lam-viec-voi-ban-thuong-vu-dang-uy-chinh-phu-220090.htm",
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
                        "tag": "Bộ Chính trị làm việc với Ban Thường vụ Đảng ủy Chính phủ",
                        "type": 1
                    }
                ],
                "title": "Bộ Chính trị làm việc với Ban Thường vụ Đảng ủy Chính phủ",
                "publicationTitle": "Tạp chí Công Thương",
                "date": "2025-09-10",
                "url": "https://tapchicongthuong.vn/bo-chinh-tri-lam-viec-voi-ban-thuong-vu-dang-uy-chinh-phu-220090.htm",
                "abstractNote": "Sáng 10/9, tại Trụ sở Trung ương Đảng, dưới sự chủ trì của Tổng Bí thư Tô Lâm, Bộ Chính trị đã làm việc với Ban Thường vụ Đảng ủy Chính phủ để cho ý kiến vào dự thảo các văn kiện, phương án nhân sự và công tác chuẩn bị Đại hội đại biểu Đảng bộ Chính phủ lần thứ I, nhiệm kỳ 2025-2030.",
                "language": "vi",
                "libraryCatalog": "tapchicongthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongthuong.vn/bo-truong-nguyen-hong-dien-chu-tri-hoi-nghi-thuc-day-san-xuat--xuat-khau-va-on-dinh-thi-truong-gao-219896.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huyền My",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thúc đẩy sản xuất",
                        "type": 1
                    },
                    {
                        "tag": "xuất khẩu gạo và ổn định thị trường gạo",
                        "type": 1
                    }
                ],
                "title": "Bộ trưởng Nguyễn Hồng Diên chủ trì Hội nghị thúc đẩy sản xuất, xuất khẩu và ổn định thị trường gạo",
                "publicationTitle": "Tạp chí Công Thương",
                "date": "2025-09-10",
                "url": "https://tapchicongthuong.vn/bo-truong-nguyen-hong-dien-chu-tri-hoi-nghi-thuc-day-san-xuat--xuat-khau-va-on-dinh-thi-truong-gao-219896.htm",
                "abstractNote": "Chiều 10/9/2025, tại trụ sở Bộ Công Thương, Bộ trưởng Nguyễn Hồng Diên chủ trì Hội nghị thúc đẩy sản xuất, xuất khẩu gạo và ổn định thị trường gạo.",
                "language": "vi",
                "libraryCatalog": "tapchicongthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongthuong.vn/khoi-goi-niem-tu-hao-truyen-thong-80-nam-cua-nhung-nguoi-con-cong-thuong-220366.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hồ Nga",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "ngành Công Thương",
                        "type": 1
                    }
                ],
                "title": "Khơi gợi niềm tự hào truyền thống 80 năm của những người con Công Thương",
                "publicationTitle": "Tạp chí Công Thương",
                "date": "2025-09-10",
                "url": "https://tapchicongthuong.vn/khoi-goi-niem-tu-hao-truyen-thong-80-nam-cua-nhung-nguoi-con-cong-thuong-220366.htm",
                "abstractNote": "Trong quá trình hướng dẫn, thuyết minh tại Gian triển lãm của Bộ Công Thương với chủ đề “80 năm ngành Công Thương lớn mạnh cùng đất nước”, chúng tôi có dịp được gặp các đoàn tham quan của các Đảng bộ, Chi bộ trực thuộc Đảng ủy Bộ Công Thương. Các đơn vị đã lựa chọn không gian triển lãm ngành Công Thương là địa chỉ để tổ chức sinh hoạt ngoại khóa, sinh hoạt chính trị cho các đảng viên.",
                "language": "vi",
                "libraryCatalog": "tapchicongthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongthuong.vn/giai-phap-khai-thac-nguon-nang-luong-tai-tao-tai-viet-nam-179055.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tạp chí Công Thương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Giải pháp khai thác nguồn năng lượng tái tạo tại Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Giải pháp khai thác nguồn năng lượng tái tạo tại Việt Nam",
                "publicationTitle": "Tạp chí Công Thương",
                "date": "2025-09-10",
                "url": "https://tapchicongthuong.vn/giai-phap-khai-thac-nguon-nang-luong-tai-tao-tai-viet-nam-179055.htm",
                "abstractNote": "Bài báo Giải pháp khai thác nguồn năng lượng tái tạo tại Việt Nam do Vũ Thành Long (Khoa Tài chính Ngân hàng và Bảo hiểm, Trường Đại học Kinh tế - Kỹ thuật công nghiệp) thực hiện.",
                "language": "vi",
                "libraryCatalog": "tapchicongthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tapchicongthuong.vn/photo/dau-an-doanh-nghiep--khoi-nghiep-kien-quoc--tai-trien-lam-thanh-tuu-dat-nuoc-205876.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nhóm PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Dấu ấn doanh nghiệp \"Khởi nghiệp kiến quốc\" tại Triển lãm đất nước",
                        "type": 1
                    }
                ],
                "title": "Dấu ấn doanh nghiệp \"Khởi nghiệp kiến quốc\" tại Triển lãm thành tựu đất nước",
                "publicationTitle": "Tạp chí Công Thương",
                "date": "2025-08-30",
                "url": "https://tapchicongthuong.vn/photo/dau-an-doanh-nghiep--khoi-nghiep-kien-quoc--tai-trien-lam-thanh-tuu-dat-nuoc-205876.htm",
                "abstractNote": "Bộ trưởng Nguyễn Hồng Diên đánh giá cao sự nỗ lực của Cục Xúc tiến thương mại và các doanh nghiệp trong công tác tổ chức triển khai khu triển lãm \"Khởi nghiệp kiến quốc\", qua đó góp phần tôn vinh vai trò của doanh nghiệp theo tinh thần Nghị quyết số 68 của Bộ Chính trị về phát triển kinh tế tư nhân, coi doanh nghiệp tư nhân là một trong những động lực quan trọng của nền kinh tế.",
                "language": "vi",
                "libraryCatalog": "tapchicongthuong.vn"
            }
        ]
    }
]
/** END TEST CASES **/
