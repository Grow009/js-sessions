// let arr = [
//     {
//         uid: 101,
//         name: "abc",
//         title: "Engineer",
//         skills: {
//             stage: "learning stage",
//             isFresher: true
//         }
//     },
//     {
//         uid: 102,
//         name: "Rahul",
//         title: "Frontend Developer",
//         skills: {
//             stage: "intermediate",
//             isFresher: false
//         },
//         salary: 45000,
//         experience: "2 years",
//         location: "Delhi"
//     },
//     {
//         uid: 103,
//         name: "Priya",
//         title: "Backend Developer",
//         skills: {
//             stage: "advanced",
//             isFresher: false
//         },
//         salary: 65000,
//         experience: "4 years",
//         projects: ["E-commerce API", "Authentication System"]
//     },
//     {
//         uid: 104,
//         name: "Amit",
//         title: "Full Stack Developer",
//         skills: {
//             stage: "advanced",
//             isFresher: false
//         },
//         salary: 75000,
//         experience: "5 years",
//         location: "Mumbai",
//         email: "amit@example.com"
//     },
//     {
//         uid: 105,
//         name: "Sneha",
//         title: "UI/UX Designer",
//         skills: {
//             stage: "intermediate",
//             isFresher: false
//         },
//         salary: 50000,
//         experience: "3 years",
//         tools: ["Figma", "Adobe XD"]
//     },
//     {
//         uid: 106,
//         name: "Karan",
//         title: "DevOps Engineer",
//         skills: {
//             stage: "expert",
//             isFresher: false
//         },
//         salary: 90000,
//         experience: "6 years",
//         certifications: ["AWS Certified", "Docker Professional"]
//     }
// ];
// console.log(arr[4].tools[1])



// let arr = [
//   {
//     uid: 101,
//     personalInfo: {
//       firstName: "Rahul",
//       lastName: "Sharma",
//       age: 24,
//       contact: {
//         email: "rahul.sharma@example.com",
//         phone: "+91-9876543210",
//         address: {
//           city: "Delhi",
//           state: "Delhi",
//           country: "India",
//           pincode: 110001
//         }
//       }
//     },
//     jobDetails: {
//       title: "Software Engineer",
//       department: "Engineering",
//       joiningDate: new Date("2022-06-15"),
//       salary: {
//         base: 50000,
//         bonus: 10000,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       skills: [
//         {
//           name: "JavaScript",
//           level: 7,
//           projects: [
//             { name: "E-commerce App", duration: "3 months" },
//             { name: "Chat Application", duration: "2 months" }
//           ]
//         },
//         {
//           name: "React",
//           level: 8,
//           projects: [
//             { name: "Admin Dashboard", duration: "4 months" }
//           ]
//         }
//       ]
//     },
//     performance: {
//       ratings: [4, 5, 4, 5],
//       lastReview: {
//         reviewer: "Manager A",
//         comments: "Excellent problem solving skills",
//         date: new Date("2024-12-20")
//       }
//     },
//     access: {
//       role: "user",
//       permissions: ["read", "write"],
//       isActive: true
//     }
//   },

//   {
//     uid: 102,
//     personalInfo: {
//       firstName: "Priya",
//       lastName: "Verma",
//       age: 29,
//       contact: {
//         email: "priya.verma@example.com",
//         phone: "+91-9123456780",
//         address: {
//           city: "Mumbai",
//           state: "Maharashtra",
//           country: "India",
//           pincode: 400001
//         }
//       }
//     },
//     jobDetails: {
//       title: "Backend Developer",
//       department: "Engineering",
//       joiningDate: new Date("2020-01-10"),
//       salary: {
//         base: 80000,
//         bonus: 20000,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       skills: [
//         {
//           name: "Node.js",
//           level: 9,
//           certifications: [
//             { name: "AWS Certified Developer", year: 2023 }
//           ]
//         },
//         {
//           name: "MongoDB",
//           level: 8,
//           databasesManaged: 12
//         }
//       ]
//     },
//     performance: {
//       ratings: [5, 5, 4, 5],
//       promotionEligible: true
//     },
//     access: {
//       role: "admin",
//       permissions: ["read", "write", "delete"],
//       lastLogin: new Date()
//     }
//   },

//   {
//     uid: 103,
//     personalInfo: {
//       firstName: "Amit",
//       lastName: "Kumar",
//       age: 32,
//       maritalStatus: "Married"
//     },
//     jobDetails: {
//       title: "DevOps Engineer",
//       department: "Infrastructure",
//       salary: {
//         base: 90000,
//         bonus: 30000,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       tools: ["Docker", "Kubernetes", "CI/CD"],
//       serversManaged: [
//         {
//           region: "Asia",
//           count: 25,
//           uptime: "99.98%"
//         }
//       ]
//     },
//     performance: {
//       ratings: [4, 4, 5],
//       warnings: 0
//     },
//     access: {
//       role: "super-admin",
//       permissions: ["*"],
//       isActive: true
//     }
//   },

//   {
//     uid: 104,
//     personalInfo: {
//       firstName: "Sneha",
//       lastName: "Singh",
//       age: 26
//     },
//     jobDetails: {
//       title: "UI/UX Designer",
//       department: "Design",
//       salary: {
//         base: 60000,
//         bonus: 5000,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       tools: ["Figma", "Adobe XD", "Photoshop"],
//       portfolio: {
//         website: "https://portfolio-sneha.com",
//         dribbble: "dribbble.com/sneha"
//       }
//     },
//     performance: {
//       ratings: [5, 4, 5],
//       awards: ["Best Designer 2023"]
//     },
//     access: {
//       role: "designer",
//       permissions: ["read", "design"]
//     }
//   },

//   {
//     uid: 105,
//     personalInfo: {
//       firstName: "Karan",
//       lastName: "Malhotra",
//       age: 30
//     },
//     jobDetails: {
//       title: "Data Scientist",
//       department: "Analytics",
//       salary: {
//         base: 100000,
//         bonus: 50000,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       modelsBuilt: [
//         {
//           name: "Fraud Detection",
//           accuracy: 96.7,
//           techStack: ["Python", "TensorFlow"]
//         }
//       ]
//     },
//     performance: {
//       ratings: [5, 5, 5],
//       researchPapers: 3
//     },
//     access: {
//       role: "analyst",
//       permissions: ["read", "analyze"]
//     }
//   },

//   {
//     uid: 106,
//     personalInfo: {
//       firstName: "Rohit",
//       lastName: "Mehta",
//       age: 22
//     },
//     jobDetails: {
//       title: "Intern",
//       department: "Engineering",
//       salary: {
//         base: 20000,
//         bonus: 0,
//         currency: "INR",
//         calculateAnnual() {
//           return (this.base + this.bonus) * 12;
//         }
//       },
//       mentor: {
//         uid: 101,
//         name: "Rahul Sharma"
//       }
//     },
//     performance: {
//       ratings: [3, 4],
//       improvementPlan: true
//     },
//     access: {
//       role: "intern",
//       permissions: ["read"],
//       isFresher: true
//     }
//   }
// ];

// let op=arr[3].jobDetails.salary.calculateAnnual()
// console.log(op)


let arr = [
  {
    uid: 101,
    personalInfo: {
      name: {
        first: "Rahul",
        middle: "Kumar",
        last: "Sharma"
      },
      demographics: {
        age: 24,
        gender: "Male",
        nationality: "Indian"
      },
      contact: {
        primary: {
          email: "rahul.sharma@example.com",
          phone: "+91-9876543210"
        },
        secondary: {
          email: "rahul.alt@example.com",
          phone: null
        },
        address: {
          current: {
            city: "Delhi",
            state: "Delhi",
            country: "India",
            geo: {
              lat: 28.6139,
              lng: 77.2090
            }
          },
          permanent: {
            city: "Lucknow",
            state: "UP",
            country: "India"
          }
        }
      }
    },

    jobDetails: {
      employment: {
        title: "Software Engineer",
        department: {
          name: "Engineering",
          division: {
            name: "Product Development",
            budget: {
              annual: 5000000,
              approvedBy: "Board"
            }
          }
        },
        joining: {
          date: new Date("2022-06-15"),
          probation: {
            durationMonths: 6,
            completed: true,
            reviews: [
              { month: 3, rating: 4 },
              { month: 6, rating: 5 }
            ]
          }
        }
      },

      payroll: {
        salary: {
          structure: {
            base: 50000,
            hra: 15000,
            allowances: {
              travel: 5000,
              food: 3000
            }
          },
          deductions: {
            tax: 8000,
            pf: 2000
          }
        },
        bankDetails: {
          account: {
            number: "XXXX1234",
            ifsc: "SBIN0001234"
          }
        }
      },

      projects: [
        {
          name: "E-commerce Platform",
          deployment: {
            regions: [
              {
                name: "Asia",
                servers: [
                  { id: "AS-1", uptime: "99.9%" },
                  { id: "AS-2", uptime: "99.8%" }
                ]
              }
            ]
          }
        }
      ]
    },

    performance: {
      yearly: {
        "2023": {
          ratings: [4, 5],
          kpi: {
            tasksCompleted: 120,
            bugsResolved: 45
          }
        }
      },
      auditTrail: [
        {
          action: "Salary Updated",
          metadata: {
            changedBy: "HR",
            timestamp: new Date()
          }
        }
      ]
    },

    accessControl: {
      roles: [
        {
          name: "user",
          permissions: {
            modules: {
              dashboard: ["read"],
              reports: ["read", "export"]
            }
          }
        }
      ]
    }
  },

  // ------------------------------------------------------

  {
    uid: 102,
    personalInfo: {
      name: { first: "Priya", last: "Verma" },
      contact: {
        emailHistory: [
          { email: "priya.old@example.com", active: false },
          { email: "priya.verma@example.com", active: true }
        ]
      }
    },

    jobDetails: {
      employment: {
        title: "Backend Architect",
        hierarchy: {
          reportsTo: {
            uid: 201,
            role: "CTO"
          },
          manages: [
            {
              team: "API Team",
              members: [
                { uid: 301, role: "Developer" },
                { uid: 302, role: "Developer" }
              ]
            }
          ]
        }
      },

      systems: {
        databases: [
          {
            name: "UserDB",
            replicas: [
              { region: "Asia", status: "Healthy" },
              { region: "EU", status: "Healthy" }
            ]
          }
        ]
      }
    },

    compliance: {
      certifications: {
        technical: [
          { name: "AWS Architect", level: "Professional" }
        ],
        security: {
          iso27001: {
            validTill: "2026-12-31",
            auditHistory: [
              { year: 2023, status: "Passed" },
              { year: 2024, status: "Passed" }
            ]
          }
        }
      }
    }
  },

  // ------------------------------------------------------

  {
    uid: 103,
    personalInfo: {
      name: { first: "Amit", last: "Kumar" },
      emergencyContacts: [
        {
          relation: "Brother",
          contact: {
            phone: "8888888888",
            address: {
              city: "Mumbai",
              zone: {
                region: "West",
                riskCategory: "Low"
              }
            }
          }
        }
      ]
    },

    jobDetails: {
      infrastructure: {
        cloud: {
          provider: "AWS",
          accounts: [
            {
              id: "ACC-01",
              environments: {
                production: {
                  clusters: [
                    {
                      name: "Cluster-A",
                      nodes: [
                        {
                          nodeId: "N1",
                          specs: {
                            cpu: "8 Core",
                            memory: "32GB",
                            storage: {
                              type: "SSD",
                              volumes: [
                                { id: "V1", size: "500GB" }
                              ]
                            }
                          }
                        }
                      ]
                    }
                  ]
                }
              }
            }
          ]
        }
      }
    },

    incidentManagement: {
      incidents: [
        {
          id: "INC001",
          severity: {
            level: 1,
            description: "Critical outage"
          },
          timeline: {
            detected: new Date(),
            resolved: null
          }
        }
      ]
    }
  }
];
console.log(arr[0].personalInfo.contact.address.current.geo.lng)

console.log(arr[1].jobDetails.systems.databases[0]. replicas[1].region)