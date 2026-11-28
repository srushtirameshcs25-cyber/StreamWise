import networkx as nx
G=nx.Graph([(1,2),(2,3),(3,4),(4,1),(1,3)])
ok, _=nx.check_planarity(G)
print("Planar" if ok else "Non-planar")




      
