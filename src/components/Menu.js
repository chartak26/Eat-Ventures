 import React from 'react';

const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      description: "Fragrant basmati rice layered with tender chicken pieces, caramelized onions, and aromatic spices. Slow-cooked to perfection in the traditional dum style for an authentic flavor explosion",
      price: " ₹450"
    },
    {
      id: 2,
      name: "Mutton Biryani",
      description: "Premium goat meat marinated in yogurt and spices, layered with long-grain basmati rice. Slow-cooked for hours to create melt-in-your-mouth goodness with rich, complex flavors",
      price: " ₹550"
    },
    {
      id: 3,
      name: "Fried Momo",
      description: "Crispy Tibetan dumplings filled with seasoned minced chicken/vegetables, perfectly pan-fried to golden perfection. Served with our signature spicy sesame and tomato chutneys",
      price: " ₹290"
    },
    {
      id: 4,
      name: "South Indian Thali",
      description: "An authentic platter featuring sambar, rasam, three vegetable curries, crispy papad, fluffy steamed rice, ghee roast dosa, coconut chutney, and sweet payasam - a complete culinary journey",
      price: " ₹700"
    },
    {
      id: 5,
      name: "Chingri Malai Curry",
      description: "Succulent tiger prawns cooked in a rich coconut milk gravy with subtle spices, mustard paste, and fragrant coconut. A classic Bengali delicacy that's creamy, aromatic, and mildly sweet",
      price: " ₹350"
    },
    {
      id: 6,
      name: "Hakka Noodles",
      description: "Stir-fried noodles tossed with fresh vegetables, soy sauce, and aromatic spices. Customize with your choice of chicken, shrimp, or vegetables for a perfect Indo-Chinese experience",
      price: "  ₹420"
    }
  ];

  return (
    <section id="menu" className="menu">
      <h2 className="section-title">Our Specialties</h2>
      <div className="menu-items">
        {menuItems.map(item => (
          <div key={item.id} className="menu-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="price">{item.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;