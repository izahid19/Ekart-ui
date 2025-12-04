import { Headphones, Shield, Truck, Clock, Award, RefreshCw, CreditCard, Lock } from 'lucide-react';
import React from 'react';
import { motion } from 'framer-motion';

const FeaturesSection = () => {
  const mainFeatures = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free delivery on all orders over ₹50',
      detail: 'Get your products delivered to your doorstep without any extra charges. Fast and reliable shipping across India.'
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% secure transactions',
      detail: 'Your payment information is encrypted and secure. We support multiple payment methods for your convenience.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Always here to help you',
      detail: 'Our customer support team is available round the clock to assist you with any queries or concerns.'
    },
    {
      icon: RefreshCw,
      title: 'Easy Returns',
      description: '30-day hassle-free returns',
      detail: 'Not satisfied with your purchase? Return it within 30 days with no questions asked for a full refund.'
    }
  ];

  const additionalFeatures = [
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: 'Premium products from trusted brands'
    },
    {
      icon: CreditCard,
      title: 'Multiple Payment Options',
      description: 'Credit, Debit, UPI, and more'
    },
    {
      icon: Lock,
      title: 'Privacy Protected',
      description: 'Your data is safe with us'
    },
    {
      icon: Headphones,
      title: 'Expert Assistance',
      description: 'Get help from our product experts'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 gradient-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Why Shop With Us
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience the best online shopping with premium features designed for your convenience
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="card-elevated p-6 transition-smooth group cursor-pointer"
            >
              <div className="flex flex-col h-full">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-3 bg-accent/10 rounded-lg w-fit mb-4 group-hover:bg-accent/20 transition-smooth"
                >
                  <feature.icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                </motion.div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium mb-3">
                  {feature.description}
                </p>
                <p className="text-xs text-muted-foreground/80 leading-relaxed mt-auto">
                  {feature.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="card-flat p-4 transition-smooth hover:bg-muted/50"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-accent/5 rounded">
                  <feature.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <h4 className="font-medium text-sm">{feature.title}</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
