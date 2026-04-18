import React from 'react';
import { 
  CheckCircleIcon, 
  UserGroupIcon, 
  ClockIcon, 
  DocumentTextIcon, 
  CogIcon, 
  RocketLaunchIcon,
  QuestionMarkCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const WorkWithMe = () => {
  const processSteps = [
    {
      number: "1",
      title: "Discovery call (20 min, free)",
      description: "We talk through your goals, timeline, and budget. No pitch, no pressure. I'll tell you honestly if I'm the right fit — or point you somewhere better if I'm not.",
      icon: UserGroupIcon
    },
    {
      number: "2", 
      title: "Proposal & scope",
      description: "Within 48 hours of our call, I send a clear, plain-English proposal — scope, timeline, deliverables, and price. No hidden fees.",
      icon: DocumentTextIcon
    },
    {
      number: "3",
      title: "Design & build", 
      description: "I work in focused sprints, sharing progress at each stage. You'll never be left in the dark. Revisions are built into the timeline, not billed separately.",
      icon: CogIcon
    },
    {
      number: "4",
      title: "Launch & handover",
      description: "I handle the launch, brief you on everything, and stay available for two weeks post-launch to squash any bugs or answer questions.",
      icon: RocketLaunchIcon
    },
    {
      number: "5",
      title: "Ongoing support (optional)",
      description: "Need a long-term partner? Ask about my monthly retainer for continued design, development, and strategy support.",
      icon: ClockIcon
    }
  ];

  const idealClient = [
    "Have a clear problem they need solved (even if the solution isn't defined yet)",
    "Value quality and long-term thinking over the cheapest option", 
    "Are ready to collaborate — not just hand off and disappear",
    "Want one person who owns the work, not a revolving team of freelancers"
  ];

  const faqs = [
    {
      question: "Do you work with clients outside India?",
      answer: "Yes. I work remotely with clients globally. Most collaboration happens async, with video calls when needed."
    },
    {
      question: "How do payments work?",
      answer: "I typically work on a 50% upfront / 50% on delivery model for fixed-price projects. Retainers are billed monthly."
    },
    {
      question: "What if I don't like the first design direction?",
      answer: "All projects include two rounds of revisions. Additional revisions are available at a flat fee, agreed upfront."
    },
    {
      question: "Can I see more work than what's on the site?",
      answer: "Absolutely. Some client work is under NDA, but I'm happy to share more during a call."
    }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
      
      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-6">
            Work with <span className="text-gradient font-medium">me</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            I take on a limited number of projects each month to make sure every client 
            gets my full attention. Here's how the process works and what you can expect 
            when we work together.
          </p>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-12 text-center">
            How it <span className="text-gradient font-medium">works</span>
          </h2>
          
          <div className="space-y-8 max-w-4xl mx-auto">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex gap-8 items-start group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {step.number}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <Icon className="w-6 h-6 text-accent-500" />
                      <h3 className="text-2xl font-semibold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Who I Work Best With */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12">
            <h2 className="text-4xl font-light text-gray-900 mb-8 text-center">
              Who I work <span className="text-gradient font-medium">best with</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 text-center max-w-3xl mx-auto">
              I do my best work with founders, product teams, and small businesses who:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {idealClient.map((trait, index) => (
                <div key={index} className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm">
                  <CheckCircleIcon className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 leading-relaxed">{trait}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-12 text-center">
            Frequently asked <span className="text-gradient font-medium">questions</span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <QuestionMarkCircleIcon className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-12 text-white">
            <h2 className="text-4xl font-light mb-6">
              Ready to get <span className="font-medium">started</span>?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Drop me a message with a bit about your project and I'll get back to you within 24 hours.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3 group">
                <span>Start a project</span>
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <div className="flex items-center gap-2 text-primary-100">
                <span>or email directly:</span>
                <a href="mailto:abishekedu123@gmail.com" className="text-white hover:text-primary-100 transition-colors duration-300 font-medium">
                  abishekedu123@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkWithMe;