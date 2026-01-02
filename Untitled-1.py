n=(int(input("le nombre de chiffre  pour la liste:")))
lst=[]
for i in range(1,n+1):
    v=int(input(f"tape element {i} :"))
    lst.append(v)      
def  afficher(lst) : 
    for i in range(len(lst)):
       print(lst[i])              
def somme(lst):
     som=0    
     for i in range(len(lst)):
       if lst[i]%2==0:
          som+=lst[i]
     return som;
afficher(lst);
print("la valeure retpuner ",somme(lst))    
def mot_le_plus_long(chaine):
    mots = chaine.split() 
    return max(mots, key=len)
s=input(" tapez chaine:")
print(mot_le_plus_long(s))
def celsius_vers_fahrenheit(temp):
    F=temp * 9/5 + 32 
    return F
n=float(input("ecrire votre temperature en celcius :"))
print("la temperature en fahrenheit ",celsius_vers_fahrenheit(n)) 
def compter_voyelles(chaine):
    voyelles = "aeiouAEIOU"
    cpt=0
    for c in chaine : 
     if c in voyelles:
        cpt+=1               
    return cpt          
from datetime import date
def prochain_lundi(annee) :
def age_en_jours(annee, mois, jour) :
    an,m,j=(annee,mois,jour)
    
    
    return (date.today()-date(an,m,j)).days

    
    
     
     
       