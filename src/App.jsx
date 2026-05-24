import { useState, useEffect } from 'react';
import {
    ConfigProvider,
    Layout,
    Menu,
    Button,
    Row,
    Col,
    Card,
    Form,
    Input,
    Select,
    DatePicker,
    Typography,
    Tag,
    Rate,
    Divider,
    Statistic,
    Badge,
    Drawer,
    Grid,
    Space,
    Affix,
    FloatButton,
} from 'antd';
import {
    MenuOutlined,
    CalendarOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    StarFilled,
    CheckCircleFilled,
    WhatsAppOutlined,
    ArrowRightOutlined,
    CloseOutlined,
    HeartOutlined,
    ExperimentOutlined,
    SafetyOutlined,
    MedicineBoxOutlined,
    SkinOutlined,
    SmileOutlined,
} from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { useBreakpoint } = Grid;

const THEME = {
    token: {
        colorPrimary: '#C4856A',
        colorPrimaryHover: '#A86B52',
        colorBgBase: '#FDF8F3',
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        borderRadius: 4,
        colorBorder: '#E8C4B8',
        colorText: '#3D1F10',
        colorTextSecondary: '#9B7B6B',
    },
    components: {
        Button: {
            primaryColor: '#FFFFFF',
            fontWeight: 600,
            paddingInline: 28,
        },
        Card: {
            boxShadow: '0 2px 16px rgba(196,133,106,0.08)',
        },
        Menu: {
            itemColor: '#9B7B6B',
            itemHoverColor: '#C4856A',
            itemSelectedColor: '#C4856A',
            horizontalItemSelectedColor: '#C4856A',
        },
        Input: { borderRadius: 4 },
        Select: { borderRadius: 4 },
    },
};

const C = {
    cream: '#FDF8F3',
    rose: '#E8C4B8',
    deepRose: '#C4856A',
    brown: '#6B3F2A',
    darkBrown: '#3D1F10',
    gold: '#C9A96E',
    white: '#FFFFFF',
    lightGray: '#F5F0EB',
    muted: '#9B7B6B',
};

const services = [
    {
        icon: <ExperimentOutlined />,
        name: 'Acne Treatment',
        desc: 'Advanced treatment for acne, pimples, and post-acne scars using latest technology.',
        price: 'From ₹1,500',
        color: '#FFF0EC',
    },
    {
        icon: <SafetyOutlined />,
        name: 'Laser Hair Removal',
        desc: 'Permanent hair reduction with latest diode laser. Safe for all skin types.',
        price: 'From ₹2,000',
        color: '#FFF8EC',
    },
    {
        icon: <SmileOutlined />,
        name: 'Anti-Aging Therapy',
        desc: 'Botox, fillers, and chemical peels to reduce fine lines and restore youth.',
        price: 'From ₹3,000',
        color: '#F0FFF4',
    },
    {
        icon: <HeartOutlined />,
        name: 'Skin Brightening',
        desc: 'Pigmentation treatment and tan removal for even skin tone.',
        price: 'From ₹1,200',
        color: '#EFF6FF',
    },
    {
        icon: <MedicineBoxOutlined />,
        name: 'HydraFacial',
        desc: 'Deep cleansing, exfoliation, and hydration in one powerful treatment.',
        price: 'From ₹2,500',
        color: '#FDF4FF',
    },
    {
        icon: <SkinOutlined />,
        name: 'Mole & Wart Removal',
        desc: 'Safe and quick removal using advanced RF technology.',
        price: 'From ₹800',
        color: '#FFFBEC',
    },
];

const gallery = [
    {
        title: 'Acne Scar Treatment',
        weeks: '8 week result',
        beforeBg: '#C4856A',
        afterBg: '#F5D5C8',
    },
    {
        title: 'Pigmentation Removal',
        weeks: '6 week result',
        beforeBg: '#8B6355',
        afterBg: '#F0C4B0',
    },
    {
        title: 'Skin Brightening',
        weeks: '4 week result',
        beforeBg: '#A0756A',
        afterBg: '#FAE8DC',
    },
    {
        title: 'Laser Hair Removal',
        weeks: '3 sessions',
        beforeBg: '#7A5C52',
        afterBg: '#F5E6DF',
    },
    {
        title: 'Anti-Aging Therapy',
        weeks: '12 week result',
        beforeBg: '#956A5A',
        afterBg: '#FDDDD0',
    },
    {
        title: 'HydraFacial Glow',
        weeks: 'Single session',
        beforeBg: '#B08070',
        afterBg: '#FFF0E8',
    },
];

const testimonials = [
    {
        name: 'Anjali S.',
        location: 'Patna',
        review: "Dr. Priya's acne treatment completely transformed my skin. After years of struggling with breakouts, I finally have clear, glowing skin.",
        rating: 5,
    },
    {
        name: 'Meena R.',
        location: 'Muzaffarpur',
        review: 'I was nervous about laser treatment but the team made me feel comfortable. Results are amazing — smooth skin in just 3 sessions!',
        rating: 5,
    },
    {
        name: 'Sunita K.',
        location: 'Bhagalpur',
        review: 'Best dermatologist in Bihar. My pigmentation issues are almost gone. The clinic is clean and hygienic. Worth every rupee!',
        rating: 5,
    },
    {
        name: 'Priya T.',
        location: 'Darbhanga',
        review: 'HydraFacial gave me the glow I always wanted. Staff is professional and the doctor explained everything patiently.',
        rating: 5,
    },
];

const credentials = [
    'MD Dermatology — AIIMS, New Delhi',
    'Fellowship in Cosmetic Dermatology',
    'Certified Laser Specialist',
    'Member — Indian Association of Dermatologists',
    '5000+ successful treatments',
];

const navItems = [
    { key: 'services', label: 'Services' },
    { key: 'gallery', label: 'Results' },
    { key: 'doctor', label: 'Doctor' },
    { key: 'appointment', label: 'Appointment' },
];

export default function SkinClinicV2() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [form] = Form.useForm();
    const [submitted, setSubmitted] = useState(false);
    const screens = useBreakpoint();
    const isMobile = !screens.md;
    const isTablet = screens.md && !screens.lg;

    useEffect(() => {
        const link = document.createElement('link');
        link.href =
            'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Lato:wght@300;400;600&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setDrawerOpen(false);
    };

    const handleSubmit = (values) => {
        setSubmitted(true);
        form.resetFields();
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <ConfigProvider theme={THEME}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Lato:wght@300;400;600&display=swap');

        * { box-sizing: border-box; }

        body { background: #FDF8F3 !important; }

        .skin-nav .ant-menu-horizontal { border-bottom: none !important; background: transparent !important; }
        .skin-nav .ant-menu-item { font-family: 'Lato', sans-serif; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; }

        .service-card { transition: all 0.3s ease !important; cursor: default; border: 1px solid #E8C4B820 !important; }
        .service-card:hover { transform: translateY(-6px) !important; box-shadow: 0 12px 40px rgba(196,133,106,0.18) !important; border-color: #C4856A50 !important; }

        .gallery-card { overflow: hidden; border: 1px solid #E8C4B830 !important; transition: all 0.3s; }
        .gallery-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(196,133,106,0.15) !important; }

        .testi-card { border-left: 3px solid #C9A96E !important; transition: all 0.3s; background: #FDF8F3 !important; }
        .testi-card:hover { box-shadow: 0 8px 24px rgba(196,133,106,0.15) !important; }

        .cred-item { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #E8C4B840; font-family: 'Lato', sans-serif; font-size: 14px; color: #6B3F2A; }
        .cred-dot { width: 6px; height: 6px; border-radius: 50%; background: #C9A96E; flex-shrink: 0; }

        .hero-tag { font-family: 'Lato', sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #C4856A; display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
        .hero-tag-line { width: 40px; height: 1px; background: #C4856A; }

        .stat-card { text-align: center; padding: 20px 12px; background: rgba(253,248,243,0.9); border-top: 2px solid #C9A96E; }

        .section-tag { font-family: 'Lato', sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #C4856A; margin-bottom: 8px; }

        .before-after { display: flex; height: 200px; border-radius: 0; overflow: hidden; }
        .before-half, .after-half { flex: 1; display: flex; align-items: center; justify-content: center; font-family: 'Lato', sans-serif; font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; font-weight: 600; }
        .ba-divider { width: 2px; background: white; display: flex; align-items: center; justify-content: center; position: relative; }
        .ba-btn { position: absolute; width: 26px; height: 26px; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center; font-size: 11px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 2; }

        .form-section { background: white; border-radius: 2px; padding: 32px; box-shadow: 0 4px 24px rgba(196,133,106,0.1); border-top: 3px solid #C4856A; }

        .contact-info-block { display: flex; gap: 12px; align-items: flex-start; padding: 16px 0; border-bottom: 1px solid #E8C4B840; }
        .contact-info-icon { font-size: 20px; flex-shrink: 0; margin-top: 2px; }

        .doctor-img { width: 100%; aspect-ratio: 3/4; background: linear-gradient(145deg, #E8C4B860, #C4856A30); border-radius: 2px; display: flex; align-items: center; justify-content: center; font-size: 8rem; position: relative; }
        .doctor-badge { position: absolute; bottom: 24px; right: -20px; background: white; padding: 16px 20px; border-left: 3px solid #C9A96E; box-shadow: 0 8px 24px rgba(0,0,0,0.1); }

        .wa-float { position: fixed; bottom: 24px; right: 24px; z-index: 999; width: 56px; height: 56px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; font-size: 24px; color: white; box-shadow: 0 4px 20px rgba(37,211,102,0.4); cursor: pointer; transition: transform 0.2s; text-decoration: none; }
        .wa-float:hover { transform: scale(1.1); }

        .hero-section { min-height: 100vh; padding-top: 70px; }
        .hero-left { padding: 60px 48px 40px; display: flex; flex-direction: column; justify-content: center; }
        .hero-right { background: linear-gradient(135deg, #E8C4B840, #C4856A20); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; position: relative; min-height: 500px; }

        @media (max-width: 768px) {
          .hero-left { padding: 32px 20px 24px; }
          .hero-right { min-height: 300px; padding: 24px 20px; }
          .doctor-badge { right: 0; bottom: -16px; }
          .form-section { padding: 20px 16px; }
        }

        @media (max-width: 992px) {
          .hero-left { padding: 40px 32px 32px; }
        }

        .ant-menu-horizontal > .ant-menu-item::after { display: none !important; }
        .ant-btn-primary { letter-spacing: 0.1em; text-transform: uppercase; font-family: 'Lato', sans-serif !important; font-size: 12px !important; }
        .ant-form-item-label > label { font-family: 'Lato', sans-serif; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #9B7B6B; }
        .ant-input, .ant-select-selector, .ant-picker { font-family: 'Cormorant Garamond', serif !important; font-size: 16px !important; }
        .ant-input-textarea textarea { font-family: 'Cormorant Garamond', serif !important; font-size: 16px !important; }
      `}</style>

            <Layout style={{ background: C.cream, minHeight: '100vh' }}>
                {/* ═══ NAVBAR ═══ */}
                <Affix offsetTop={0}>
                    <Header
                        style={{
                            background: 'rgba(253,248,243,0.97)',
                            backdropFilter: 'blur(12px)',
                            borderBottom: `1px solid ${C.rose}60`,
                            padding: '0 32px',
                            height: 70,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            position: 'relative',
                            zIndex: 50,
                        }}
                    >
                        <div
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: isMobile ? 18 : 22,
                                fontWeight: 600,
                                color: C.brown,
                                letterSpacing: '0.04em',
                            }}
                        >
                            Skin & Glow Clinic
                        </div>

                        {isMobile ? (
                            <Button
                                type="text"
                                icon={
                                    <MenuOutlined style={{ color: C.brown }} />
                                }
                                onClick={() => setDrawerOpen(true)}
                            />
                        ) : (
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 32,
                                }}
                            >
                                <Menu
                                    className="skin-nav"
                                    mode="horizontal"
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        fontFamily: "'Lato', sans-serif",
                                    }}
                                    items={navItems.map((item) => ({
                                        key: item.key,
                                        label: (
                                            <span
                                                onClick={() =>
                                                    scrollTo(item.key)
                                                }
                                            >
                                                {item.label}
                                            </span>
                                        ),
                                    }))}
                                />
                                <Button
                                    type="primary"
                                    style={{
                                        background: C.brown,
                                        borderColor: C.brown,
                                        borderRadius: 2,
                                    }}
                                    onClick={() => scrollTo('appointment')}
                                >
                                    Book Now
                                </Button>
                            </div>
                        )}
                    </Header>
                </Affix>

                {/* Mobile Drawer */}
                <Drawer
                    title={
                        <span
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                color: C.brown,
                            }}
                        >
                            Skin & Glow Clinic
                        </span>
                    }
                    placement="right"
                    onClose={() => setDrawerOpen(false)}
                    open={drawerOpen}
                    width={280}
                    styles={{ body: { padding: 0 } }}
                    extra={
                        <Button
                            type="text"
                            icon={<CloseOutlined />}
                            onClick={() => setDrawerOpen(false)}
                        />
                    }
                >
                    {navItems.map((item) => (
                        <div
                            key={item.key}
                            onClick={() => scrollTo(item.key)}
                            style={{
                                padding: '16px 24px',
                                fontFamily: "'Lato', sans-serif",
                                fontSize: 13,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                color: C.muted,
                                borderBottom: `1px solid ${C.rose}40`,
                                cursor: 'pointer',
                            }}
                        >
                            {item.label}
                        </div>
                    ))}
                    <div style={{ padding: 24 }}>
                        <Button
                            type="primary"
                            block
                            style={{
                                background: C.brown,
                                borderColor: C.brown,
                                borderRadius: 2,
                                height: 44,
                            }}
                            onClick={() => scrollTo('appointment')}
                        >
                            Book Appointment
                        </Button>
                    </div>
                </Drawer>

                <Content>
                    {/* ═══ HERO ═══ */}
                    <section style={{ background: C.cream, paddingTop: 0 }}>
                        <Row style={{ minHeight: 'calc(100vh - 70px)' }}>
                            <Col xs={24} md={12} lg={12}>
                                <div className="hero-left">
                                    <div className="hero-tag">
                                        <div className="hero-tag-line" />
                                        Premium Dermatology · Patna
                                    </div>

                                    <Title
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                            fontSize: isMobile
                                                ? 36
                                                : isTablet
                                                  ? 44
                                                  : 56,
                                            fontWeight: 300,
                                            lineHeight: 1.15,
                                            color: C.darkBrown,
                                            marginBottom: 16,
                                            letterSpacing: '-0.02em',
                                        }}
                                    >
                                        Reveal Your
                                        <br />
                                        <span
                                            style={{
                                                fontStyle: 'italic',
                                                color: C.deepRose,
                                            }}
                                        >
                                            Most Beautiful
                                        </span>
                                        <br />
                                        Skin
                                    </Title>

                                    <Paragraph
                                        style={{
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: 15,
                                            color: C.muted,
                                            lineHeight: 1.8,
                                            maxWidth: 380,
                                            marginBottom: 32,
                                            fontWeight: 300,
                                        }}
                                    >
                                        Expert skin care by Dr. Priya Sharma, MD
                                        Dermatology. Advanced treatments for
                                        acne, pigmentation, anti-aging and more.
                                    </Paragraph>

                                    <Space
                                        wrap
                                        size={12}
                                        style={{ marginBottom: 40 }}
                                    >
                                        <Button
                                            type="primary"
                                            size="large"
                                            icon={<CalendarOutlined />}
                                            style={{
                                                background: C.brown,
                                                borderColor: C.brown,
                                                borderRadius: 2,
                                                height: 48,
                                                paddingInline: 28,
                                            }}
                                            onClick={() =>
                                                scrollTo('appointment')
                                            }
                                        >
                                            Book Appointment
                                        </Button>
                                        <Button
                                            size="large"
                                            icon={<ArrowRightOutlined />}
                                            style={{
                                                borderColor: C.brown,
                                                color: C.brown,
                                                borderRadius: 2,
                                                height: 48,
                                                background: 'transparent',
                                                fontFamily:
                                                    "'Lato', sans-serif",
                                                fontSize: 12,
                                                letterSpacing: '0.1em',
                                                textTransform: 'uppercase',
                                            }}
                                            onClick={() => scrollTo('services')}
                                        >
                                            View Services
                                        </Button>
                                    </Space>

                                    <Row gutter={[24, 16]}>
                                        {[
                                            ['5000+', 'Patients'],
                                            ['8+', 'Years Exp.'],
                                            ['15+', 'Treatments'],
                                            ['4.9★', 'Rating'],
                                        ].map(([num, label]) => (
                                            <Col key={label} xs={6} sm={6}>
                                                <Statistic
                                                    value={num}
                                                    title={label}
                                                    valueStyle={{
                                                        fontFamily:
                                                            "'Cormorant Garamond', serif",
                                                        fontSize: isMobile
                                                            ? 20
                                                            : 26,
                                                        fontWeight: 600,
                                                        color: C.brown,
                                                    }}
                                                    titleStyle={{
                                                        fontFamily:
                                                            "'Lato', sans-serif",
                                                        fontSize: 10,
                                                        letterSpacing: '0.1em',
                                                        textTransform:
                                                            'uppercase',
                                                        color: C.muted,
                                                    }}
                                                />
                                            </Col>
                                        ))}
                                    </Row>
                                </div>
                            </Col>

                            <Col xs={24} md={12} lg={12}>
                                <div
                                    className="hero-right"
                                    style={{
                                        minHeight: isMobile
                                            ? 350
                                            : 'calc(100vh - 70px)',
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: isMobile
                                                ? '6rem'
                                                : '10rem',
                                            marginBottom: 24,
                                        }}
                                    >
                                        👩‍⚕️
                                    </div>
                                    <Row
                                        gutter={[12, 12]}
                                        style={{ width: '100%', maxWidth: 400 }}
                                    >
                                        {[
                                            ['5000+', 'Patients Treated'],
                                            ['8+', 'Years Exp.'],
                                            ['4.9★', 'Rating'],
                                            ['15+', 'Treatments'],
                                        ].map(([num, label]) => (
                                            <Col key={label} span={12}>
                                                <div className="stat-card">
                                                    <div
                                                        style={{
                                                            fontFamily:
                                                                "'Cormorant Garamond', serif",
                                                            fontSize: isMobile
                                                                ? 22
                                                                : 28,
                                                            fontWeight: 600,
                                                            color: C.brown,
                                                        }}
                                                    >
                                                        {num}
                                                    </div>
                                                    <div
                                                        style={{
                                                            fontFamily:
                                                                "'Lato', sans-serif",
                                                            fontSize: 10,
                                                            letterSpacing:
                                                                '0.1em',
                                                            textTransform:
                                                                'uppercase',
                                                            color: C.muted,
                                                            marginTop: 4,
                                                        }}
                                                    >
                                                        {label}
                                                    </div>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                </div>
                            </Col>
                        </Row>
                    </section>

                    {/* ═══ SERVICES ═══ */}
                    <section
                        id="services"
                        style={{
                            padding: isMobile ? '48px 20px' : '80px 48px',
                            background: C.cream,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <div className="section-tag">Our Treatments</div>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 300,
                                    color: C.darkBrown,
                                    letterSpacing: '-0.02em',
                                    fontSize: isMobile ? 28 : 40,
                                    margin: 0,
                                }}
                            >
                                Advanced{' '}
                                <span
                                    style={{
                                        fontStyle: 'italic',
                                        color: C.deepRose,
                                    }}
                                >
                                    Skin Care
                                </span>{' '}
                                Solutions
                            </Title>
                        </div>

                        <Row gutter={[20, 20]}>
                            {services.map((svc, i) => (
                                <Col key={i} xs={24} sm={12} lg={8}>
                                    <Card
                                        className="service-card"
                                        style={{
                                            background: C.white,
                                            borderRadius: 2,
                                            height: '100%',
                                        }}
                                        styles={{ body: { padding: 28 } }}
                                    >
                                        <div
                                            style={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 12,
                                                background: svc.color,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: 22,
                                                color: C.deepRose,
                                                marginBottom: 16,
                                            }}
                                        >
                                            {svc.icon}
                                        </div>
                                        <Title
                                            level={4}
                                            style={{
                                                fontFamily:
                                                    "'Cormorant Garamond', serif",
                                                color: C.darkBrown,
                                                marginBottom: 8,
                                            }}
                                        >
                                            {svc.name}
                                        </Title>
                                        <Paragraph
                                            style={{
                                                fontFamily:
                                                    "'Lato', sans-serif",
                                                fontSize: 13,
                                                color: C.muted,
                                                lineHeight: 1.7,
                                                marginBottom: 16,
                                            }}
                                        >
                                            {svc.desc}
                                        </Paragraph>
                                        <Tag
                                            style={{
                                                background: C.rose + '40',
                                                color: C.brown,
                                                border: 'none',
                                                fontFamily:
                                                    "'Lato', sans-serif",
                                                fontSize: 11,
                                                letterSpacing: '0.06em',
                                            }}
                                        >
                                            {svc.price}
                                        </Tag>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>

                    {/* ═══ BEFORE / AFTER GALLERY ═══ */}
                    <section
                        id="gallery"
                        style={{
                            padding: isMobile ? '48px 20px' : '80px 48px',
                            background: C.lightGray,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <div className="section-tag">
                                Transformation Stories
                            </div>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 300,
                                    color: C.darkBrown,
                                    fontSize: isMobile ? 28 : 40,
                                    margin: 0,
                                }}
                            >
                                Before &{' '}
                                <span
                                    style={{
                                        fontStyle: 'italic',
                                        color: C.deepRose,
                                    }}
                                >
                                    After
                                </span>{' '}
                                Results
                            </Title>
                        </div>

                        <Row gutter={[16, 16]}>
                            {gallery.map((g, i) => (
                                <Col key={i} xs={24} sm={12} lg={8}>
                                    <Card
                                        className="gallery-card"
                                        styles={{ body: { padding: 0 } }}
                                        style={{ borderRadius: 2 }}
                                    >
                                        <div className="before-after">
                                            <div
                                                className="before-half"
                                                style={{
                                                    background: g.beforeBg,
                                                    color: 'rgba(255,255,255,0.7)',
                                                }}
                                            >
                                                Before
                                            </div>
                                            <div className="ba-divider">
                                                <div className="ba-btn">↔</div>
                                            </div>
                                            <div
                                                className="after-half"
                                                style={{
                                                    background: g.afterBg,
                                                    color: C.brown,
                                                }}
                                            >
                                                After
                                            </div>
                                        </div>
                                        <div
                                            style={{
                                                padding: '12px 16px',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                borderTop: `1px solid ${C.rose}50`,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    fontFamily:
                                                        "'Cormorant Garamond', serif",
                                                    fontSize: 15,
                                                    color: C.darkBrown,
                                                    fontWeight: 500,
                                                }}
                                            >
                                                {g.title}
                                            </Text>
                                            <Tag
                                                style={{
                                                    background:
                                                        C.deepRose + '15',
                                                    color: C.deepRose,
                                                    border: 'none',
                                                    fontFamily:
                                                        "'Lato', sans-serif",
                                                    fontSize: 10,
                                                }}
                                            >
                                                {g.weeks}
                                            </Tag>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        <div style={{ textAlign: 'center', marginTop: 32 }}>
                            <Text
                                style={{
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: 12,
                                    color: C.muted,
                                    fontStyle: 'italic',
                                }}
                            >
                                * Individual results may vary. All treatments
                                performed by qualified dermatologist.
                            </Text>
                        </div>
                    </section>

                    {/* ═══ DOCTOR ═══ */}
                    <section
                        id="doctor"
                        style={{
                            padding: isMobile ? '48px 20px' : '80px 48px',
                            background: C.white,
                        }}
                    >
                        <Row gutter={[48, 40]} align="middle">
                            <Col xs={24} md={10}>
                                <div style={{ position: 'relative' }}>
                                    <div className="doctor-img">👩‍⚕️</div>
                                    <div className="doctor-badge">
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'Cormorant Garamond', serif",
                                                fontSize: 32,
                                                fontWeight: 600,
                                                color: C.brown,
                                            }}
                                        >
                                            8+
                                        </div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'Lato', sans-serif",
                                                fontSize: 10,
                                                color: C.muted,
                                                letterSpacing: '0.1em',
                                                textTransform: 'uppercase',
                                            }}
                                        >
                                            Years Experience
                                        </div>
                                    </div>
                                </div>
                            </Col>

                            <Col xs={24} md={14}>
                                <div className="section-tag">
                                    Meet Your Doctor
                                </div>
                                <Title
                                    level={2}
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                        fontWeight: 300,
                                        color: C.darkBrown,
                                        marginBottom: 4,
                                        fontSize: isMobile ? 28 : 38,
                                    }}
                                >
                                    Dr. Priya Sharma
                                </Title>
                                <Text
                                    style={{
                                        fontFamily: "'Lato', sans-serif",
                                        fontSize: 12,
                                        color: C.deepRose,
                                        letterSpacing: '0.12em',
                                        textTransform: 'uppercase',
                                        display: 'block',
                                        marginBottom: 20,
                                    }}
                                >
                                    MD Dermatology · AIIMS Delhi
                                </Text>

                                <Paragraph
                                    style={{
                                        fontFamily: "'Lato', sans-serif",
                                        fontSize: 14,
                                        color: C.muted,
                                        lineHeight: 1.9,
                                        marginBottom: 24,
                                        fontWeight: 300,
                                    }}
                                >
                                    With over 8 years of specialized experience
                                    in dermatology, Dr. Priya Sharma brings
                                    world-class skin care to Bihar. Trained at
                                    AIIMS Delhi, she specializes in advanced
                                    cosmetic procedures, laser treatments, and
                                    medical dermatology.
                                </Paragraph>

                                <div style={{ marginBottom: 32 }}>
                                    {credentials.map((c, i) => (
                                        <div
                                            key={i}
                                            className="cred-item"
                                            style={{
                                                borderBottom:
                                                    i < credentials.length - 1
                                                        ? `1px solid ${C.rose}40`
                                                        : 'none',
                                            }}
                                        >
                                            <div className="cred-dot" />
                                            {c}
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    type="primary"
                                    size="large"
                                    icon={<CalendarOutlined />}
                                    style={{
                                        background: C.brown,
                                        borderColor: C.brown,
                                        borderRadius: 2,
                                        height: 48,
                                    }}
                                    onClick={() => scrollTo('appointment')}
                                >
                                    Consult Dr. Priya
                                </Button>
                            </Col>
                        </Row>
                    </section>

                    {/* ═══ TESTIMONIALS ═══ */}
                    <section
                        style={{
                            padding: isMobile ? '48px 20px' : '80px 48px',
                            background: C.darkBrown,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <div
                                style={{
                                    ...{
                                        fontFamily: "'Lato', sans-serif",
                                        fontSize: 11,
                                        letterSpacing: '0.2em',
                                        textTransform: 'uppercase',
                                        marginBottom: 8,
                                    },
                                    color: C.gold,
                                }}
                            >
                                Patient Stories
                            </div>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 300,
                                    color: C.white,
                                    fontSize: isMobile ? 28 : 40,
                                    margin: 0,
                                }}
                            >
                                What Our{' '}
                                <span
                                    style={{
                                        fontStyle: 'italic',
                                        color: C.gold,
                                    }}
                                >
                                    Patients
                                </span>{' '}
                                Say
                            </Title>
                        </div>

                        <Row gutter={[20, 20]}>
                            {testimonials.map((t, i) => (
                                <Col key={i} xs={24} sm={12} xl={6}>
                                    <Card
                                        className="testi-card"
                                        style={{
                                            borderRadius: 2,
                                            height: '100%',
                                        }}
                                        styles={{ body: { padding: 24 } }}
                                    >
                                        <Rate
                                            disabled
                                            defaultValue={t.rating}
                                            style={{
                                                fontSize: 14,
                                                color: C.gold,
                                                marginBottom: 12,
                                            }}
                                        />
                                        <Paragraph
                                            style={{
                                                fontFamily:
                                                    "'Cormorant Garamond', serif",
                                                fontSize: 15,
                                                color: C.darkBrown,
                                                lineHeight: 1.8,
                                                fontStyle: 'italic',
                                                marginBottom: 16,
                                            }}
                                        >
                                            "{t.review}"
                                        </Paragraph>
                                        <Divider
                                            style={{
                                                margin: '12px 0',
                                                borderColor: C.rose + '60',
                                            }}
                                        />
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: 36,
                                                    height: 36,
                                                    borderRadius: '50%',
                                                    background: C.deepRose,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: C.white,
                                                    fontFamily:
                                                        "'Cormorant Garamond', serif",
                                                    fontWeight: 600,
                                                    fontSize: 16,
                                                }}
                                            >
                                                {t.name[0]}
                                            </div>
                                            <div>
                                                <Text
                                                    strong
                                                    style={{
                                                        fontFamily:
                                                            "'Lato', sans-serif",
                                                        fontSize: 13,
                                                        color: C.darkBrown,
                                                        display: 'block',
                                                    }}
                                                >
                                                    {t.name}
                                                </Text>
                                                <Text
                                                    style={{
                                                        fontFamily:
                                                            "'Lato', sans-serif",
                                                        fontSize: 11,
                                                        color: C.muted,
                                                    }}
                                                >
                                                    {t.location}
                                                </Text>
                                            </div>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>

                    {/* ═══ APPOINTMENT ═══ */}
                    <section
                        id="appointment"
                        style={{
                            padding: isMobile ? '48px 20px' : '80px 48px',
                            background: C.white,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <div className="section-tag">Book a Visit</div>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 300,
                                    color: C.darkBrown,
                                    fontSize: isMobile ? 28 : 40,
                                    margin: 0,
                                }}
                            >
                                Schedule Your{' '}
                                <span
                                    style={{
                                        fontStyle: 'italic',
                                        color: C.deepRose,
                                    }}
                                >
                                    Consultation
                                </span>
                            </Title>
                        </div>

                        <Row gutter={[48, 40]}>
                            {/* Contact Info */}
                            <Col xs={24} md={10}>
                                <Title
                                    level={4}
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                        color: C.darkBrown,
                                        marginBottom: 24,
                                    }}
                                >
                                    Visit Us Today
                                </Title>

                                {[
                                    {
                                        icon: '📍',
                                        label: 'Location',
                                        val: '123, Medical Colony, Near Patna Junction\nPatna — 800001, Bihar',
                                    },
                                    {
                                        icon: '⏰',
                                        label: 'OPD Timings',
                                        val: 'Monday — Saturday: 10:00 AM — 7:00 PM\nSunday: Closed',
                                    },
                                    {
                                        icon: '📞',
                                        label: 'Phone',
                                        val: '+91 98765 43210\n+91 98765 43211',
                                    },
                                    {
                                        icon: '💬',
                                        label: 'WhatsApp',
                                        val: 'Chat with us for quick appointments',
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="contact-info-block"
                                        style={{
                                            borderBottom:
                                                i < 3
                                                    ? `1px solid ${C.rose}40`
                                                    : 'none',
                                        }}
                                    >
                                        <span className="contact-info-icon">
                                            {item.icon}
                                        </span>
                                        <div>
                                            <Text
                                                style={{
                                                    fontFamily:
                                                        "'Lato', sans-serif",
                                                    fontSize: 10,
                                                    letterSpacing: '0.12em',
                                                    textTransform: 'uppercase',
                                                    color: C.deepRose,
                                                    display: 'block',
                                                    marginBottom: 4,
                                                }}
                                            >
                                                {item.label}
                                            </Text>
                                            <Text
                                                style={{
                                                    fontFamily:
                                                        "'Lato', sans-serif",
                                                    fontSize: 14,
                                                    color: C.darkBrown,
                                                    whiteSpace: 'pre-line',
                                                    lineHeight: 1.7,
                                                }}
                                            >
                                                {item.val}
                                            </Text>
                                        </div>
                                    </div>
                                ))}

                                {/* Map placeholder */}
                                <div
                                    style={{
                                        marginTop: 24,
                                        background: C.lightGray,
                                        borderRadius: 2,
                                        height: 180,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: `1px dashed ${C.rose}`,
                                    }}
                                >
                                    <div style={{ textAlign: 'center' }}>
                                        <div
                                            style={{
                                                fontSize: 32,
                                                marginBottom: 8,
                                            }}
                                        >
                                            🗺️
                                        </div>
                                        <Text
                                            style={{
                                                fontFamily:
                                                    "'Lato', sans-serif",
                                                fontSize: 12,
                                                color: C.muted,
                                            }}
                                        >
                                            Google Maps will appear here
                                        </Text>
                                    </div>
                                </div>
                            </Col>

                            {/* Form */}
                            <Col xs={24} md={14}>
                                <div className="form-section">
                                    <Title
                                        level={4}
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                            color: C.darkBrown,
                                            marginBottom: 24,
                                        }}
                                    >
                                        Book Your Appointment
                                    </Title>

                                    {submitted ? (
                                        <div
                                            style={{
                                                background: C.rose + '30',
                                                border: `1px solid ${C.deepRose}`,
                                                borderRadius: 2,
                                                padding: 20,
                                                textAlign: 'center',
                                            }}
                                        >
                                            <CheckCircleFilled
                                                style={{
                                                    fontSize: 32,
                                                    color: C.deepRose,
                                                    marginBottom: 8,
                                                }}
                                            />
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "'Cormorant Garamond', serif",
                                                    fontSize: 18,
                                                    color: C.brown,
                                                }}
                                            >
                                                Appointment Request Sent!
                                            </div>
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "'Lato', sans-serif",
                                                    fontSize: 13,
                                                    color: C.muted,
                                                    marginTop: 4,
                                                }}
                                            >
                                                We will call you within 2 hours
                                                to confirm your slot.
                                            </div>
                                        </div>
                                    ) : (
                                        <Form
                                            form={form}
                                            layout="vertical"
                                            onFinish={handleSubmit}
                                            size="large"
                                        >
                                            <Row gutter={16}>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="name"
                                                        label="Full Name"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Please enter your name',
                                                            },
                                                        ]}
                                                    >
                                                        <Input
                                                            placeholder="Aapka naam"
                                                            style={{
                                                                borderRadius: 2,
                                                            }}
                                                        />
                                                    </Form.Item>
                                                </Col>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="phone"
                                                        label="Phone Number"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Please enter your phone',
                                                            },
                                                        ]}
                                                    >
                                                        <Input
                                                            placeholder="+91 XXXXX XXXXX"
                                                            style={{
                                                                borderRadius: 2,
                                                            }}
                                                        />
                                                    </Form.Item>
                                                </Col>
                                            </Row>

                                            <Row gutter={16}>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="service"
                                                        label="Treatment"
                                                        rules={[
                                                            { required: true },
                                                        ]}
                                                    >
                                                        <Select
                                                            placeholder="Select treatment"
                                                            style={{
                                                                borderRadius: 2,
                                                            }}
                                                        >
                                                            {services.map(
                                                                (s) => (
                                                                    <Option
                                                                        key={
                                                                            s.name
                                                                        }
                                                                        value={
                                                                            s.name
                                                                        }
                                                                    >
                                                                        {s.name}
                                                                    </Option>
                                                                )
                                                            )}
                                                            <Option value="General Consultation">
                                                                General
                                                                Consultation
                                                            </Option>
                                                        </Select>
                                                    </Form.Item>
                                                </Col>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="date"
                                                        label="Preferred Date"
                                                        rules={[
                                                            { required: true },
                                                        ]}
                                                    >
                                                        <DatePicker
                                                            style={{
                                                                width: '100%',
                                                                borderRadius: 2,
                                                            }}
                                                            placeholder="Select date"
                                                        />
                                                    </Form.Item>
                                                </Col>
                                            </Row>

                                            <Form.Item
                                                name="message"
                                                label="Message (Optional)"
                                            >
                                                <Input.TextArea
                                                    rows={3}
                                                    placeholder="Koi specific concern ya question ho toh yahan likhein..."
                                                    style={{ borderRadius: 2 }}
                                                />
                                            </Form.Item>

                                            <Form.Item
                                                style={{ marginBottom: 0 }}
                                            >
                                                <Button
                                                    type="primary"
                                                    htmlType="submit"
                                                    block
                                                    size="large"
                                                    icon={<CalendarOutlined />}
                                                    style={{
                                                        background: C.brown,
                                                        borderColor: C.brown,
                                                        borderRadius: 2,
                                                        height: 52,
                                                        fontFamily:
                                                            "'Lato', sans-serif",
                                                        fontSize: 13,
                                                        letterSpacing: '0.15em',
                                                    }}
                                                >
                                                    Confirm Appointment
                                                </Button>
                                            </Form.Item>
                                        </Form>
                                    )}
                                </div>
                            </Col>
                        </Row>
                    </section>
                </Content>

                {/* ═══ FOOTER ═══ */}
                <Footer
                    style={{
                        background: C.darkBrown,
                        padding: isMobile ? '32px 20px' : '40px 48px',
                    }}
                >
                    <Row gutter={[32, 24]} align="middle">
                        <Col xs={24} md={12}>
                            <div
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: 20,
                                    fontWeight: 600,
                                    color: C.white,
                                    marginBottom: 8,
                                }}
                            >
                                Skin & Glow Clinic
                            </div>
                            <div
                                style={{
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: 13,
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8,
                                }}
                            >
                                Premium Dermatology · Patna, Bihar
                                <br />
                                Designed by Sonu Kumar · Web Developer
                            </div>
                        </Col>
                        <Col
                            xs={24}
                            md={12}
                            style={{ textAlign: isMobile ? 'left' : 'right' }}
                        >
                            <Space direction="vertical" size={4}>
                                <Text
                                    style={{
                                        fontFamily: "'Lato', sans-serif",
                                        fontSize: 13,
                                        color: 'rgba(255,255,255,0.6)',
                                    }}
                                >
                                    © 2024 Skin & Glow Clinic. All rights
                                    reserved.
                                </Text>
                                <Space size={16}>
                                    <Button
                                        type="link"
                                        style={{
                                            color: C.gold,
                                            padding: 0,
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: 12,
                                        }}
                                        onClick={() => scrollTo('services')}
                                    >
                                        Services
                                    </Button>
                                    <Button
                                        type="link"
                                        style={{
                                            color: C.gold,
                                            padding: 0,
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: 12,
                                        }}
                                        onClick={() => scrollTo('appointment')}
                                    >
                                        Appointment
                                    </Button>
                                    <Button
                                        type="link"
                                        style={{
                                            color: C.gold,
                                            padding: 0,
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: 12,
                                        }}
                                        onClick={() => scrollTo('doctor')}
                                    >
                                        Doctor
                                    </Button>
                                </Space>
                            </Space>
                        </Col>
                    </Row>
                </Footer>
            </Layout>

            {/* WhatsApp Float */}
            <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="wa-float"
            >
                <WhatsAppOutlined />
            </a>
        </ConfigProvider>
    );
}
