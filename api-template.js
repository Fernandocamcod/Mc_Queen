// Template para la estructura de la API de repuestos automotrices
// Este archivo muestra cómo estructurar una API REST para el sistema de venta de repuestos

// Base de datos de ejemplo (en un caso real, esto estaría en una base de datos)
const productsDatabase = [
    {
        id: 1,
        name: "Filtro de Aceite Original",
        sku: "FIL-OIL-001",
        category: "motor",
        subcategory: "filtros",
        brand: "AutoPro",
        vehicle_compatibility: ["Toyota", "Honda", "Ford", "Chevrolet"],
        models: ["Corolla", "Civic", "Focus", "Cruze"],
        years: "2010-2023",
        description: "Filtro de aceite de alta eficiencia para motores de gasolina y diésel.",
        specifications: {
            material: "Celulosa sintética",
            thread_size: "3/4-16",
            height: "3.5 pulgadas",
            outer_diameter: "3.0 pulgadas"
        },
        price: 24.99,
        cost: 15.50,
        stock: 15,
        min_stock: 5,
        max_stock: 50,
        supplier: "ProveedorXYZ",
        supplier_code: "PXYZ-FO001",
        images: ["filtro-aceite-1.jpg", "filtro-aceite-2.jpg"],
        is_active: true,
        is_featured: false,
        created_at: "2023-10-15T10:30:00Z",
        updated_at: "2023-10-20T14:45:00Z"
    },
    {
        id: 2,
        name: "Pastillas de Freno Cerámicas",
        sku: "PAS-BRK-002",
        category: "frenos",
        subcategory: "pastillas",
        brand: "BrakeMaster",
        vehicle_compatibility: ["Toyota", "Honda", "Nissan"],
        models: ["Camry", "Accord", "Altima"],
        years: "2015-2023",
        description: "Pastillas de freno cerámicas de alto rendimiento y baja producción de polvo.",
        specifications: {
            material: "Cerámica",
            thickness: "12mm",
            wear_sensor: true,
            noise_level: "Bajo"
        },
        price: 89.99,
        cost: 65.00,
        stock: 8,
        min_stock: 4,
        max_stock: 30,
        supplier: "FrenosPro",
        supplier_code: "FP-PC002",
        images: ["pastillas-ceramicas-1.jpg", "pastillas-ceramicas-2.jpg"],
        is_active: true,
        is_featured: true,
        created_at: "2023-09-20T09:15:00Z",
        updated_at: "2023-10-25T11:20:00Z"
    }
];

const categoriesDatabase = [
    {
        id: 1,
        name: "Motor",
        slug: "motor",
        description: "Repuestos para el sistema motor y transmisión",
        parent_id: null,
        image: "motor.jpg",
        is_active: true
    },
    {
        id: 2,
        name: "Frenos",
        slug: "frenos",
        description: "Sistema de frenos y componentes relacionados",
        parent_id: null,
        image: "frenos.jpg",
        is_active: true
    },
    {
        id: 3,
        name: "Suspensión",
        slug: "suspension",
        description: "Sistema de suspensión y dirección",
        parent_id: null,
        image: "suspension.jpg",
        is_active: true
    }
];

const ordersDatabase = [
    {
        id: 1001,
        customer_id: 501,
        customer_name: "Juan Pérez",
        customer_email: "juan@example.com",
        customer_phone: "+1234567890",
        items: [
            { product_id: 1, name: "Filtro de Aceite Original", quantity: 2, price: 24.99 },
            { product_id: 2, name: "Pastillas de Freno Cerámicas", quantity: 1, price: 89.99 }
        ],
        subtotal: 139.97,
        tax: 13.00,
        shipping: 9.99,
        total: 162.96,
        status: "processing",
        payment_method: "credit_card",
        shipping_address: {
            street: "Av. Principal 123",
            city: "Ciudad",
            state: "Estado",
            zip_code: "12345",
            country: "México"
        },
        notes: "Por favor llamar antes de entregar",
        created_at: "2023-11-01T14:30:00Z",
        updated_at: "2023-11-01T14:30:00Z"
    }
];

// Estructura de la API REST
const API_STRUCTURE = {
    base_url: "https://api.autopartesexpress.com/v1",
    endpoints: {
        // Productos
        products: {
            GET: {
                description: "Obtener lista de productos",
                url: "/products",
                query_params: {
                    category: "Filtrar por categoría",
                    brand: "Filtrar por marca",
                    min_price: "Precio mínimo",
                    max_price: "Precio máximo",
                    search: "Texto de búsqueda",
                    page: "Número de página",
                    limit: "Elementos por página"
                },
                response: {
                    success: true,
                    data: productsDatabase,
                    pagination: {
                        page: 1,
                        limit: 20,
                        total: 150,
                        pages: 8
                    }
                }
            },
            POST: {
                description: "Crear un nuevo producto",
                url: "/products",
                authentication: "Bearer token",
                body: {
                    name: "string",
                    category: "string",
                    price: "number",
                    stock: "number"
                },
                response: {
                    success: true,
                    data: { id: 3, ...productData }
                }
            }
        },
        
        // Categorías
        categories: {
            GET: {
                description: "Obtener lista de categorías",
                url: "/categories",
                response: {
                    success: true,
                    data: categoriesDatabase
                }
            }
        },
        
        // Órdenes
        orders: {
            POST: {
                description: "Crear una nueva orden",
                url: "/orders",
                body: {
                    customer: {
                        name: "string",
                        email: "string",
                        phone: "string"
                    },
                    items: [
                        { product_id: 1, quantity: 2 }
                    ],
                    shipping_address: {
                        street: "string",
                        city: "string",
                        state: "string",
                        zip_code: "string"
                    }
                },
                response: {
                    success: true,
                    data: { order_id: 1002, ...orderData }
                }
            }
        },
        
        // Consultas de clientes (integrado con EmailJS)
        inquiries: {
            POST: {
                description: "Enviar una consulta de cliente",
                url: "/inquiries",
                body: {
                    name: "string",
                    email: "string",
                    phone: "string",
                    vehicle: "string",
                    part: "string",
                    message: "string"
                },
                integration: {
                    service: "EmailJS",
                    service_id: "service_ks8nlmk",
                    template_id: "template_ined4je",
                    public_key: "WhopLhA_8OuxX93d5"
                },
                response: {
                    success: true,
                    message: "Consulta enviada exitosamente",
                    emailjs_response: {
                        status: 200,
                        text: "OK"
                    }
                }
            }
        }
    },
    
    // Configuración de EmailJS para el formulario de contacto
    emailjs_config: {
        service_id: "service_ks8nlmk",
        template_id: "template_ined4je",
        public_key: "WhopLhA_8OuxX93d5",
        template_structure: {
            to_email: "ventas@autopartesexpress.com",
            from_name: "{{name}}",
            from_email: "{{email}}",
            subject: "Consulta de repuesto: {{part}}",
            message: `
Nombre: {{name}}
Email: {{email}}
Teléfono: {{phone}}
Vehículo: {{vehicle}}
Repuesto solicitado: {{part}}
Mensaje: {{message}}
Fecha: {{date}}
            `
        }
    },
    
    // Autenticación
    authentication: {
        type: "JWT",
        endpoints: {
            login: "/auth/login",
            register: "/auth/register",
            refresh: "/auth/refresh"
        }
    }
};

// Ejemplo de implementación del endpoint de consultas
const inquiryEndpoint = async (req, res) => {
    try {
        const { name, email, phone, vehicle, part, message } = req.body;
        
        // Validación de datos
        if (!name || !email || !part) {
            return res.status(400).json({
                success: false,
                error: "Faltan campos requeridos: nombre, email y repuesto son obligatorios"
            });
        }
        
        // Enviar correo a través de EmailJS
        const emailjsResponse = await emailjs.send(
            API_STRUCTURE.emailjs_config.service_id,
            API_STRUCTURE.emailjs_config.template_id,
            {
                name,
                email,
                phone: phone || "No proporcionado",
                vehicle: vehicle || "No especificado",
                part,
                message: message || "Sin mensaje adicional",
                date: new Date().toLocaleDateString('es-ES')
            },
            API_STRUCTURE.emailjs_config.public_key
        );
        
        // Guardar en base de datos (opcional)
        const inquiryRecord = {
            id: Date.now(),
            name,
            email,
            phone,
            vehicle,
            part,
            message,
            date: new Date().toISOString(),
            status: "nuevo"
        };
        
        // Aquí se guardaría en la base de datos
        
        return res.status(200).json({
            success: true,
            message: "Consulta enviada exitosamente",
            data: {
                inquiry_id: inquiryRecord.id,
                email_status: emailjsResponse.status
            }
        });
        
    } catch (error) {
        console.error("Error en endpoint de consultas:", error);
        return res.status(500).json({
            success: false,
            error: "Error al procesar la consulta"
        });
    }
};

// Exportar para uso
module.exports = {
    API_STRUCTURE,
    inquiryEndpoint,
    productsDatabase,
    categoriesDatabase
};