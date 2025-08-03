import Footer from "@/components/Footer";
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const sliderData = [
  {
    id: "1",
    image:
      "https://images.unsplash.com/photo-1562158070-57d1be24c4aa?auto=format&fit=crop&w=800&q=80",
    title: "Big Summer Sale!",
  },
  {
    id: "2",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    title: "New Arrivals",
  },
  {
    id: "3",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    title: "Upgrade Your Style",
  },
];

const featuredProducts = [
  {
    id: "1",
    name: "Stylish Shirt",
    image:
      "https://images.unsplash.com/photo-1520975698519-59af40b16dae?auto=format&fit=crop&w=300&q=80",
    price: "Rs. 999",
  },
  {
    id: "2",
    name: "Running Shoes",
    image:
      "https://images.unsplash.com/photo-1589187156395-0bbed34b1a9c?auto=format&fit=crop&w=300&q=80",
    price: "Rs. 2499",
  },
  {
    id: "3",
    name: "Leather Bag",
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1a5?auto=format&fit=crop&w=300&q=80",
    price: "Rs. 1799",
  },
];

const categories = [
  {
    id: "1",
    title: "Clothing",
    image:
      "https://images.unsplash.com/photo-1618354691310-e75a50d36d5c?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "2",
    title: "Shoes",
    image:
      "https://images.unsplash.com/photo-1618353749514-b9f9f6f88e9e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "3",
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "4",
    title: "Electronics",
    image:
      "https://images.unsplash.com/photo-1581291519195-ef11498d1cf5?auto=format&fit=crop&w=200&q=80",
  },
];

export default function HomeScreen() {
  const renderProductItem = ({ item }: any) => (
    <TouchableOpacity style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price}</Text>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }: any) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={{ height: 220, marginTop: 10 }}>
        <Carousel
          width={width}
          height={220}
          autoPlay
          loop
          data={sliderData}
          scrollAnimationDuration={1000}
          renderItem={({ item }) => (
            <View style={styles.carouselSlide}>
              <Image source={{ uri: item.image }} style={styles.sliderImage} />
              <View style={styles.overlay}>
                <Text style={styles.overlayText}>{item.title}</Text>
              </View>
            </View>
          )}
        />
      </View>

      <Text style={styles.sectionTitle}>Featured Products</Text>
      <FlatList
        data={featuredProducts}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={renderProductItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />

      <Text style={styles.sectionTitle}>Shop by Categories</Text>
      <View style={styles.categoriesContainer}>
        {categories.map((item) => (
          <View key={item.id} style={styles.categoryWrapper}>
            {renderCategoryItem({ item })}
          </View>
        ))}
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  carouselSlide: {
    borderRadius: 15,
    overflow: "hidden",
    marginHorizontal: 10,
  },
  sliderImage: {
    width: "100%",
    height: 220,
    resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    bottom: 10,
    left: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  overlayText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 20,
    marginLeft: 16,
    color: "#333",
    textTransform: "uppercase",
  },
  horizontalList: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  productCard: {
    width: 160,
    marginRight: 16,
    backgroundColor: "#fdfdfd",
    padding: 12,
    shadowOpacity: 0.4,
    elevation: 2,
    marginBottom: 4,
    borderRadius: 4,
  },
  productImage: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },
  productName: {
    marginTop: 8,
    fontWeight: "600",
    fontSize: 14,
  },
  productPrice: {
    marginTop: 4,
    color: "#27ae60",
    fontWeight: "700",
  },
  categoriesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginTop: 10,
  },
  categoryWrapper: {
    width: "48%",
    marginBottom: 16,
  },
  categoryCard: {
    alignItems: "center",
    backgroundColor: "#f3f3f3",
    borderRadius: 12,
    padding: 12,
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
    resizeMode: "cover",
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
