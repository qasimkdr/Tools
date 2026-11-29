export const faq = [
  { q: "How do I add VAT to a price?", a: "Multiply the net price by 1 plus the VAT rate as a decimal. At 20%: £250 × 1.2 = £300, of which £50 is VAT. At 5%: £250 × 1.05 = £262.50." },
  { q: "How do I remove VAT from a price?", a: "Divide the gross price by 1 plus the rate. At 20%: £120 ÷ 1.2 = £100 net, and the VAT is £20. A quick way to find the VAT in a 20% price is to divide the gross by 6: £120 ÷ 6 = £20." },
  { q: "Why can't I just take 20% off to remove VAT?", a: "Because VAT is 20% of the net price, not of the gross. Taking 20% off £120 gives £96, but the real net price is £100. The VAT share of a gross price is rate ÷ (100 + rate): 20 ÷ 120 = 16.67% at the 20% rate." },
  { q: "What is the VAT rate in the UK?", a: "The standard rate is 20%, the reduced rate 5% (for example home energy and children's car seats) and the zero rate 0% (most food and children's clothes). Some goods and services are exempt or outside the scope of VAT." },
  { q: "What are VAT rates in Europe?", a: "Standard rates differ by country, for example Germany 19%, France 20%, Spain 21%, Italy 22%, the Netherlands 21% and Ireland 23%. Most countries also have one or more reduced rates for items such as food, books or hotels." },
  { q: "How do I find the VAT rate from two prices?", a: "Divide the gross price by the net price, subtract 1 and multiply by 100. A net price of £80 and gross of £96: (96 ÷ 80 − 1) × 100 = 20%." },
  { q: "Should VAT be rounded per line or on the total?", a: "Practice differs between countries and accounting systems, so check your tax authority's invoicing rules; differences are usually a penny or cent. This calculator works out VAT on the total of the lines and rounds the result to two decimals." },
];
