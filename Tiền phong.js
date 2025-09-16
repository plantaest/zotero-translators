{
    "translatorID": "f173dfde-9ac5-4783-95c9-d7e505aa003e",
    "label": "Tiền phong",
    "creator": "",
    "target": "^https?://tienphong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 14:24:20"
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
            .replace(/\(.*?\)|theo|ảnh|\./gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Tiền phong';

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
        "url": "https://tienphong.vn/cho-phep-trong-giu-xe-tai-gam-cau-ha-noi-co-xe-rao-post1775181.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nhóm phóng viên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "bãi xe gầm cầu",
                        "type": 1
                    },
                    {
                        "tag": "gầm cầu vĩnh tuy",
                        "type": 1
                    },
                    {
                        "tag": "cháy bãi xe gầm cầu",
                        "type": 1
                    },
                    {
                        "tag": "ubnd thành phố hà nội",
                        "type": 1
                    },
                    {
                        "tag": "công ty khai thác điểm đỗ xe",
                        "type": 1
                    }
                ],
                "title": "Cho phép trông giữ xe tại gầm cầu - Hà Nội có 'xé rào'?",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội,Nhịp sống Thủ đô,Bạn đọc",
                "date": "2025-09-03",
                "url": "https://tienphong.vn/cho-phep-trong-giu-xe-tai-gam-cau-ha-noi-co-xe-rao-post1775181.tpo",
                "abstractNote": "Mặc dù quy định pháp luật và Bộ Xây dựng đều không cho phép trông giữ xe dưới gầm cầu, tuy nhiên hơn 10 năm qua UBND thành phố Hà Nội vẫn cho phép việc này tại nhiều khu vực. Vụ cháy bãi xe, gây thiệt hại tài sản và hư hỏng hạ tầng giao thông tại gầm cầu Vĩnh Tuy vừa qua là lời cảnh tỉnh nghiêm khắc.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tienphong.vn/a80-nhung-chuyen-tinh-duoc-xe-duyen-tu-tinh-yeu-to-quoc-post1775116.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phùng Linh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Đức Nguyễn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "A80",
                        "type": 1
                    },
                    {
                        "tag": "tình yêu chiến sĩ",
                        "type": 1
                    },
                    {
                        "tag": "lễ diễu binh",
                        "type": 1
                    },
                    {
                        "tag": "tình yêu nhiệm vụ",
                        "type": 1
                    },
                    {
                        "tag": "quân đội Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "diễu hành",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Khối tác chiến không gian mạng",
                        "type": 1
                    }
                ],
                "title": "A80: Những chuyện tình được xe duyên từ tình yêu Tổ quốc",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội,Cộng đồng mạng,Giới trẻ",
                "date": "2025-09-03",
                "url": "https://tienphong.vn/a80-nhung-chuyen-tinh-duoc-xe-duyen-tu-tinh-yeu-to-quoc-post1775116.tpo",
                "abstractNote": "Không chỉ mang ý nghĩa trọng đại, Lễ kỷ niệm 80 năm Quốc khánh 2/9 còn để lại những kỷ niệm khó quên với nhiều chiến sĩ trẻ tham gia nhiệm vụ A80. Trong những tháng ngày tập luyện gian khổ để chuẩn bị cho lễ diễu binh, bên cạnh tinh thần trách nhiệm, không ít người đã tìm thấy một “nửa yêu thương” của mình.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn",
                "shortTitle": "A80"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tienphong.vn/thu-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-va-su-kien-lich-su-quan-trong-cua-dat-nuoc-post1775254.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thông tấn xã Việt Nam",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "lễ diễu binh",
                        "type": 1
                    },
                    {
                        "tag": "Quảng trường Ba Đình",
                        "type": 1
                    },
                    {
                        "tag": "Cách mạng Tháng Tám",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh nước Cộng hoà xã hội chủ nghĩa Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Thư cảm ơn của Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn và sự kiện lịch sử quan trọng của đất nước",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội",
                "date": "2025-09-03",
                "url": "https://tienphong.vn/thu-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-va-su-kien-lich-su-quan-trong-cua-dat-nuoc-post1775254.tpo",
                "abstractNote": "Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn và sự kiện lịch sử trong ba năm gửi thư cảm ơn sau khi kết thúc các hoạt động kỷ niệm 80 năm Cách mạng Tháng Tám thành công (19/8/1945 - 19/8/2025) và Quốc khánh nước Cộng hoà xã hội chủ nghĩa Việt Nam (2/9/1945 - 2/9/2025), đặc biệt là Lễ kỷ niệm, diễu binh, diễu hành.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tienphong.vn/chu-tich-nuoc-gap-lanh-dao-cac-nuoc-tai-le-ky-niem-chien-thang-phatxit-post1775214.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Chủ tịch nước Lương Cường",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch nước Cuba Miguel Diaz-Canel Bermudez",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch Triều Tiên Kim Jong Un",
                        "type": 1
                    }
                ],
                "title": "Chủ tịch nước gặp lãnh đạo các nước tại Lễ kỷ niệm chiến thắng phátxít",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội,Chính trị",
                "date": "2025-09-03",
                "url": "https://tienphong.vn/chu-tich-nuoc-gap-lanh-dao-cac-nuoc-tai-le-ky-niem-chien-thang-phatxit-post1775214.tpo",
                "abstractNote": "Các cuộc gặp thể hiện quan hệ tốt đẹp, ngày càng đi vào chiều sâu giữa Việt Nam với các nước, nhất là bạn bè truyền thống ở nhiều khu vực trên thế giới từ Trung Á đến châu Âu, châu Phi.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tienphong.vn/nu-tiktoker-nhay-lau-tu-tu-hanh-dong-gay-bang-hoang-o-tphcm-post1775107.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "tự tử",
                        "type": 1
                    },
                    {
                        "tag": "nhảy lầu tự tử",
                        "type": 1
                    },
                    {
                        "tag": "Livestream tự tử",
                        "type": 1
                    },
                    {
                        "tag": "tiktoker tự tử",
                        "type": 1
                    }
                ],
                "title": "Nữ Tiktoker nhảy lầu tự tử, hành động gây bàng hoàng ở TPHCM",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội,Tin tức,Nhịp sống phương Nam,Chuyển động 24h",
                "date": "2025-09-03",
                "url": "https://tienphong.vn/nu-tiktoker-nhay-lau-tu-tu-hanh-dong-gay-bang-hoang-o-tphcm-post1775107.tpo",
                "abstractNote": "Một nữ Tiktoker nhiều người theo dõi đã livestream nhảy lầu tự tử, clip lan mạnh trên mạng khiến người dùng mạng xã hội bàng hoàng.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tienphong.vn/80-nam-doc-lap-go-nut-that-mo-canh-cua-hoi-nhap-post1770005.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TPO",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Việt Nam hội nhập ASEAN",
                        "type": 1
                    },
                    {
                        "tag": "Quan hệ Việt Nam - Mỹ",
                        "type": 1
                    },
                    {
                        "tag": "Chính sách đối ngoại Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Biển Đông và hợp tác ASEAN",
                        "type": 1
                    },
                    {
                        "tag": "Chương trình hợp tác kinh tế ASEAN",
                        "type": 1
                    },
                    {
                        "tag": "Tham gia Hiệp định thương mại tự do",
                        "type": 1
                    },
                    {
                        "tag": "Vai trò của Việt Nam trong ASEAN",
                        "type": 1
                    },
                    {
                        "tag": "Phát triển kinh tế Việt Nam sau đổi mới",
                        "type": 1
                    }
                ],
                "title": "80 năm Độc lập: Gỡ nút thắt, mở cánh cửa hội nhập",
                "publicationTitle": "Tiền phong",
                "section": "Xã hội,Multimedia,Longform",
                "date": "2025-08-19",
                "url": "https://tienphong.vn/80-nam-doc-lap-go-nut-that-mo-canh-cua-hoi-nhap-post1770005.tpo",
                "abstractNote": "Đầu thập niên 1990, Việt Nam đứng trước bước ngoặt lịch sử của công cuộc Đổi Mới, vừa nỗ lực vượt qua khủng hoảng kinh tế - xã hội, vừa từng bước phá vỡ vòng vây cô lập và cấm vận kéo dài nhiều năm.",
                "language": "vi",
                "libraryCatalog": "tienphong.vn",
                "shortTitle": "80 năm Độc lập"
            }
        ]
    }
]
/** END TEST CASES **/
