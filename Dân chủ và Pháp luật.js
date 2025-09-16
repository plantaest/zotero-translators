{
    "translatorID": "2b8721ee-da34-4226-860e-57766219f565",
    "label": "Tạp chí Dân chủ và Pháp luật",
    "creator": "",
    "target": "^https?://danchuphapluat\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 08:39:08"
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
        const rawAuthorsText = text(doc, '.detail-body p[align="right"] strong')
            || [...doc.querySelectorAll('.detail-body p[style*="text-align: right"] strong')]
                .map(node => node.textContent)
                .map(text => /^[\p{Lu} ]+$/u.test(text) ? '' : text)
                .join(';')
            || text(doc, '.auther-name');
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

        item.publicationTitle = 'Tạp chí Dân chủ và Pháp luật';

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
        "url": "https://danchuphapluat.vn/luon-luon-di-cung-dan-tu-khau-hieu-den-hanh-dong-cua-trung-tam-tro-giup-phap-ly-nha-nuoc-so-1-thanh-pho-ho-chi-minh-7232.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Huỳnh Tấn Đạt",
                        "creatorType": "author"
                    },
                    {
                        "name": "ThS. Nguyễn Thị Thu Hiền",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "\"Luôn luôn đi cùng dân\" từ khẩu hiệu đến hành động của Trung tâm Trợ giúp pháp lý nhà nước số 1 Thành phố Hồ Chí Minh",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-08-13",
                "url": "https://danchuphapluat.vn/luon-luon-di-cung-dan-tu-khau-hieu-den-hanh-dong-cua-trung-tam-tro-giup-phap-ly-nha-nuoc-so-1-thanh-pho-ho-chi-minh-7232.html",
                "abstractNote": "Ra đời từ năm 1998, trải qua 27 năm \"đi cùng dân\" Trung tâm Trợ giúp pháp lý nhà nước số 1 tự hào là chỗ dựa pháp lý tin cậy của người nghèo, gia đình chính sách, người yếu thế… trên địa bàn thành phố Hồ Chí Minh trong thời gian qua, được ghi nhận và đánh giá cao từ công tác chuyên môn đến hoạt động xã hội.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/viet-nam-an-gie-ri-tang-cuong-hop-tac-phap-luat-va-tu-phap-7459.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thùy Dung",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Việt Nam – An-giê-ri tăng cường hợp tác pháp luật và tư pháp",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-09-09",
                "url": "https://danchuphapluat.vn/viet-nam-an-gie-ri-tang-cuong-hop-tac-phap-luat-va-tu-phap-7459.html",
                "abstractNote": "Ngày 09/9/2025, tại trụ sở Bộ Tư pháp Việt Nam, Bộ trưởng Bộ Tư pháp Nguyễn Hải Ninh tiếp Đoàn công tác của Bộ Tư pháp An-giê-ri do ông Mohamed Regaz, Tổng Thư ký Bộ Tư pháp làm Trưởng Đoàn.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/quy-dinh-phap-luat-ve-quyen-tro-giup-phap-ly-cua-nguoi-khuyet-tat-va-kien-nghi-hoan-thien-7203-7203.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Uyên Nhi",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Quy định pháp luật về quyền trợ giúp pháp lý của người khuyết tật và kiến nghị hoàn thiện",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-08-15",
                "url": "https://danchuphapluat.vn/quy-dinh-phap-luat-ve-quyen-tro-giup-phap-ly-cua-nguoi-khuyet-tat-va-kien-nghi-hoan-thien-7203-7203.html",
                "abstractNote": "Trợ giúp pháp lý là việc cung cấp dịch vụ pháp lý miễn phí cho người được trợ giúp pháp lý trong vụ việc trợ giúp pháp lý, là chính sách nhân văn của Đảng và Nhà nước, giúp bảo vệ quyền và lợi ích hợp pháp của nhóm người yếu thế trong xã hội, trong đó có người khuyết tật.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/hoan-thien-quy-dinh-phap-luat-ve-thu-hoi-tai-san-trong-cac-vu-an-hinh-su-ve-tham-nhung-kinh-te-7443-7443.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bùi Ngọc Hiếu",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hoàn thiện quy định pháp luật về thu hồi tài sản trong các vụ án hình sự về tham nhũng, kinh tế",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-09-05",
                "url": "https://danchuphapluat.vn/hoan-thien-quy-dinh-phap-luat-ve-thu-hoi-tai-san-trong-cac-vu-an-hinh-su-ve-tham-nhung-kinh-te-7443-7443.html",
                "abstractNote": "Bài viết phân tích một số kết quả đạt được, những khó khăn, vướng mắc từ đó kiến nghị hoàn thiện quy định pháp luật về công tác thu hồi tài sản",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/hoan-thien-phap-luat-ve-co-so-tham-my-phi-y-te-de-bao-ve-quyen-loi-nguoi-tieu-dung-7461-7461.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Nguyễn Trường Ngọc",
                        "creatorType": "author"
                    },
                    {
                        "name": "ThS. Phan Thị Hương Giang",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hoàn thiện pháp luật về cơ sở thẩm mỹ phi y tế để bảo vệ quyền lợi người tiêu dùng",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-09-09",
                "url": "https://danchuphapluat.vn/hoan-thien-phap-luat-ve-co-so-tham-my-phi-y-te-de-bao-ve-quyen-loi-nguoi-tieu-dung-7461-7461.html",
                "abstractNote": "Tóm tắt: Bài viết nghiên cứu, phân tích các quy định pháp luật hiện hành về điều kiện và phạm vi hoạt động của cơ sở dịch vụ thẩm mỹ; nhận diện một số hạn chế, bất cập từ quy định pháp luật, cũng như thực tiễn áp dụng; từ đó, đề xuất một số giải pháp hoàn thiện pháp luật về quản lý các cơ sở dịch vụ thẩm mỹ, góp phần bảo vệ quyền lợi người tiêu dùng khi họ sử dụng dịch vụ được cung cấp bởi các cơ sở dịch vụ thẩm mỹ.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/thu-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-va-su-kien-lich-su-quan-trong-cua-dat-nuoc-sau-dai-le-a80-7437.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trần Cẩm Tú",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Thư cảm ơn của Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn và sự kiện lịch sử quan trọng của đất nước sau Đại lễ A80",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-09-03",
                "url": "https://danchuphapluat.vn/thu-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-va-su-kien-lich-su-quan-trong-cua-dat-nuoc-sau-dai-le-a80-7437.html",
                "abstractNote": "Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn và sự kiện lịch sử quan trọng của đất nước trong 03 năm (2023 - 2025) gửi Thư cảm ơn tới toàn thể các lực lượng, Nhân dân đã cùng góp sức cho thành công của các hoạt động kỷ niệm 80 năm Cách mạng Tháng Tám thành công (19/8/1945 - 19/8/2025) và Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam (2/9/1945 - 2/9/2025). Tạp chí Dân chủ và Pháp luật trân trọng đăng toàn văn.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/phong-chong-tham-nhung-lang-phi-tieu-cuc-truyen-thong-phap-luat-va-khat-vong-phung-su-nhan-dan-7075-7075.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoàng Lan",
                        "creatorType": "author"
                    },
                    {
                        "name": "Vũ Quỳnh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoàng Trung",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Phòng, chống tham nhũng, lãng phí, tiêu cực - Truyền thống, pháp luật và khát vọng phụng sự Nhân dân",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-07-14",
                "url": "https://danchuphapluat.vn/phong-chong-tham-nhung-lang-phi-tieu-cuc-truyen-thong-phap-luat-va-khat-vong-phung-su-nhan-dan-7075-7075.html",
                "abstractNote": ".",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/nang-cao-hieu-qua-cong-tac-tro-giup-phap-ly-cho-dong-bao-dan-toc-thieu-so-o-lao-cai-7163.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Thị Mai Hương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trợ giúp viên pháp lý",
                        "type": 1
                    },
                    {
                        "tag": "Tăng cường trợ giúp pháp lý",
                        "type": 1
                    },
                    {
                        "tag": "Trợ giúp pháp lý",
                        "type": 1
                    },
                    {
                        "tag": "Đồng bào thiểu số",
                        "type": 1
                    }
                ],
                "title": "Nâng cao hiệu quả công tác trợ giúp pháp lý cho đồng bào dân tộc thiểu số ở Lào Cai",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-08-09",
                "url": "https://danchuphapluat.vn/nang-cao-hieu-qua-cong-tac-tro-giup-phap-ly-cho-dong-bao-dan-toc-thieu-so-o-lao-cai-7163.html",
                "abstractNote": "Lào Cai là một tỉnh miền núi biên giới nằm giữa vùng Tây Bắc và Đông Bắc của Tổ quốc, có địa hình phức tạp, với 182,086 km đường biên tiếp giáp với nước bạn Trung Quốc. Đây là nơi cư trú của 27 đồng bào các dân tộc thiểu số chủ yếu là Mông, Tày, Giáy, Dao, Nùng, Phù Lá, Sán Chay, Hà Nhì… tỷ lệ hộ nghèo theo tiêu chí đa chiều còn cao, điều kiện về dân trí, sức khỏe còn hạn chế, nhiều người không biết chữ do không được đi học.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danchuphapluat.vn/hoi-thao-khoa-hoc-nhan-dien-cac-yeu-to-can-tro-va-kien-nghi-hoan-thien-the-che-phap-luat-de-thuc-day-kinh-te-tu-nhan-phat-trien-7466.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Hội thảo khoa học \"Nhận diện các yếu tố cản trở và kiến nghị hoàn thiện thể chế, pháp luật để thúc đẩy kinh tế tư nhân phát triển\"",
                "publicationTitle": "Tạp chí Dân chủ và Pháp luật",
                "date": "2025-09-10",
                "url": "https://danchuphapluat.vn/hoi-thao-khoa-hoc-nhan-dien-cac-yeu-to-can-tro-va-kien-nghi-hoan-thien-the-che-phap-luat-de-thuc-day-kinh-te-tu-nhan-phat-trien-7466.html",
                "abstractNote": "Hội thảo dự kiến được Tạp chí Dân chủ và Pháp luật tổ chức ngày 11/9/2025 bằng hình thức trực tiếp kết hợp trực tuyến nhằm góp phần hoàn thiện thể chế, chính sách, pháp luật thúc đẩy kinh tế tư nhân phát triển đáp ứng yêu cầu đất nước trong kỷ nguyên mới.",
                "language": "vi",
                "libraryCatalog": "danchuphapluat.vn"
            }
        ]
    }
]
/** END TEST CASES **/
