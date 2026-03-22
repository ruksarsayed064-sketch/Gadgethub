export const registerFormControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Gadget",
    name: "gadget",
    componentType: "select",
    options: [
      { id: "mobilephone", label: "Mobile phone" },
      { id: "laptop", label: "Laptop" },
      { id: "refrigerator", label: "Refrigerator" },
      { id: "television", label: "Television" },
      { id: "ac", label: "AC" },
    ],
  },
  {
    label: "Company",
    name: "company",
    componentType: "select",
    options: [
      { id: "iphone", label: "Iphone" },
      { id: "samsung", label: "Samsung" },
      { id: "godrej", label: "Godrej" },
      { id: "sony", label: "Sony" },
      { id: "oppo", label: "Oppo" },
      { id: "voltas", label: "Voltas" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

export const shoppingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Home",
    path: "/shop/home",
  },
  {
    id: "products",
    label: "Products",
    path: "/shop/listing",
  },
  {
    id: "mobilephone",
    label: "Mobile phone",
    path: "/shop/listing",
  },
  {
    id: "laptop",
    label: "Laptop",
    path: "/shop/listing",
  },
  {
    id: "refrigerator", 
    label: "Refrigerator",
    path: "/shop/listing",
  },
  {
    id: "television",
    label: "Television" ,
    path: "/shop/listing",
  },
  {
    id: "ac",
    label: "AC",
    path: "/shop/listing",
  },
  {
    id: "search",
    label: "Search",
    path: "/shop/search",
  },
];

export const categoryOptionsMap = {
  mobilephone: "Mobile phone",
  laptop : "Laptop" ,
  refrigerator: "Refrigerator" ,
  television : "Television" ,
  ac : "AC" ,
};

export const brandOptionsMap = {
  iphone: "Iphone",
  samsung : "Samsung" ,
  godrej : "Godrej" ,
  sony : "Sony" ,
  oppo : "Oppo" ,
  voltas : "Voltas"
};

export const filterOptions = {
  category: [
    { id: "mobilephone", label: "Mobile phone" },
    { id: "laptop", label: "Laptop" },
    { id: "refrigerator", label: "Refrigerator" },
    { id: "television", label: "Television" },
    { id: "ac", label:"AC" },
  ],
  brand: [
  { id: "iphone" , label: "Iphone"  } ,
  { id: "samsung" , label: "Samsung" },
  { id: "godrej" , label: "Godrej"} ,
  { id: "sony ", label: "Sony"} ,
  { id: "oppo" , label: "Oppo"}  ,
  { id: "voltas" , label : "Voltas"}
  ],
};

export const sortOptions = [
  { id: "price-lowtohigh", label: "Price: Low to High" },
  { id: "price-hightolow", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Pincode",
    name: "pincode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your pincode",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Notes",
    name: "notes",
    componentType: "textarea",
    placeholder: "Enter any additional notes",
  },
];
