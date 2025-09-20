"use client"

import { motion } from "framer-motion"

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "#" },
      { name: "Specifications", href: "#" },
      { name: "Accessories", href: "#" },
      { name: "Support", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Warranty", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-gray-800/50">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900/50 to-black" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-light text-white tracking-tight">Nova X Pro</h3>
              <p className="text-gray-400 mt-6 leading-relaxed max-w-md font-light">
                Experience the future of mobile technology with unparalleled innovation and design.
              </p>
            </motion.div>
          </div>

          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 * (index + 1) }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-medium">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 font-light"
                      whileHover={{ x: 2 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent mb-12" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <motion.p
            className="text-gray-500 text-sm font-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            © 2025 Nova Technologies. All rights reserved.
          </motion.p>

          <motion.div
            className="flex gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {["Twitter", "Instagram", "YouTube"].map((social, index) => (
              <motion.a
                key={social}
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300 font-light text-sm"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                {social}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
