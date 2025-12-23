import {
  FlatList,
  ActivityIndicator,
  RefreshControl,
  View
} from "react-native";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/users";
import UserItem from "../components/UserItem";
import SkeletonItem from "../components/SkeletonItem";
import PageHeader from "../components/PageHeader";
import { User, UsersResponse } from "../types/user";
import { useState } from "react";

const ITEM_HEIGHT = 64;
const SKELETON_COUNT = 6;

const UsersScreen = () => {

  const [page, setPage] = useState<number>(1);
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isFetching,
    isLoading
  } = useInfiniteQuery<UsersResponse, Error>({
    queryKey: ["users"],
    queryFn: () => fetchUsers(page),
    getNextPageParam: (lastPage, allPages) => {
      return page < 1000 ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });

  const users: User[] =
    data?.pages.flatMap((page) => page.results) ?? [];

  if (isLoading) {
    return (
      <View>
        <PageHeader />
        {[...Array(SKELETON_COUNT)].map((_, i) => (
          <SkeletonItem key={i} />
        ))}
      </View>
    );
  }

  return (
    <FlatList
      data={users}
      renderItem={({ item }) => <UserItem user={item} />}
      keyExtractor={(item) => item.id.toString()}
      onEndReached={() => {
        if (hasNextPage) fetchNextPage();
      }}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={<PageHeader />}
      ListFooterComponent={
        isFetchingNextPage ? (
          <ActivityIndicator style={{ margin: 16 }} />
        ) : null
      }
      refreshControl={
        <RefreshControl
          refreshing={isFetching && !isFetchingNextPage}
          onRefresh={refetch}
        />
      }
      getItemLayout={(_, index) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index
      })}
    />
  );
};

export default UsersScreen;
